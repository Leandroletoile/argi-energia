// Motor de simulación del contador inteligente: determinista, sin datos reales.
export type DiaSim = { fecha: string; kwh: number; horas: number[] };
export type Franja = "Punta" | "Llano" | "Valle";
export type Consejo = { nivel: "alerta" | "aviso" | "ok"; texto: string };

export const INICIO = Date.UTC(2026, 11, 1); // 1 de diciembre de 2026
export const DIAS_INICIALES = 6;
export const MAX_DIAS = 120;
const DIA_MS = 86_400_000;
const CONSUMO_BASE = 9.7; // kWh al día, coherente con los 290 kWh de noviembre

// Peso relativo de cada hora del día (0 h a 23 h)
const PERFIL = [
  0.020, 0.018, 0.017, 0.017, 0.018, 0.022, 0.035, 0.060,
  0.070, 0.050, 0.040, 0.040, 0.045, 0.050, 0.045, 0.040,
  0.040, 0.045, 0.065, 0.080, 0.085, 0.075, 0.050, 0.030,
];

/** Generador pseudoaleatorio con semilla: mismo número de día, mismo consumo. */
export function mulberry32(semilla: number) {
  let a = semilla >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const redondear = (n: number, d = 2) => Math.round(n * 10 ** d) / 10 ** d;
const media = (v: number[]) => (v.length ? v.reduce((s, x) => s + x, 0) / v.length : 0);

export function generarDia(indice: number): DiaSim {
  const azar = mulberry32(1000 + indice * 7919);
  const fecha = new Date(INICIO + indice * DIA_MS);
  const dia = fecha.getUTCDay();
  const finde = dia === 0 || dia === 6;
  const objetivo = CONSUMO_BASE * (finde ? 1.12 : 1) * (0.8 + azar() * 0.4);
  const pesos = PERFIL.map((p) => p * (0.85 + azar() * 0.3));
  const total = pesos.reduce((s, p) => s + p, 0);
  const horas = pesos.map((p) => redondear((p / total) * objetivo, 3));
  return { fecha: fecha.toISOString().slice(0, 10), kwh: redondear(horas.reduce((s, h) => s + h, 0)), horas };
}

export const generarDias = (n: number): DiaSim[] => Array.from({ length: n }, (_, i) => generarDia(i));

/** Lecturas acumuladas del contador al final de cada día. */
export function lecturasAcumuladas(dias: DiaSim[], inicial: number) {
  let acumulado = inicial;
  return dias.map((d) => {
    acumulado += d.kwh;
    return { fecha: d.fecha, valor: redondear(acumulado) };
  });
}

/** Periodos 2.0TD: en fin de semana todo es valle (se ignoran los festivos). */
export function franjaDe(hora: number, fechaIso: string): Franja {
  const dia = new Date(`${fechaIso}T00:00:00Z`).getUTCDay();
  if (dia === 0 || dia === 6 || hora < 8) return "Valle";
  if ((hora >= 10 && hora < 14) || (hora >= 18 && hora < 22)) return "Punta";
  return "Llano";
}

export function resumenFranjas(dias: DiaSim[]): { nombre: Franja; kwh: number; porcentaje: number }[] {
  const suma: Record<Franja, number> = { Punta: 0, Llano: 0, Valle: 0 };
  for (const d of dias) d.horas.forEach((kwh, h) => { suma[franjaDe(h, d.fecha)] += kwh; });
  const total = suma.Punta + suma.Llano + suma.Valle;
  return (["Punta", "Llano", "Valle"] as Franja[]).map((nombre) => ({
    nombre, kwh: redondear(suma[nombre]), porcentaje: total ? Math.round((suma[nombre] / total) * 100) : 0,
  }));
}

export const mediaDiaria = (dias: DiaSim[], ultimos = 7) => redondear(media(dias.slice(-ultimos).map((d) => d.kwh)));

export function horaPunta(dias: DiaSim[]): number {
  const porHora = Array.from({ length: 24 }, (_, h) => media(dias.map((d) => d.horas[h] ?? 0)));
  return porHora.indexOf(Math.max(...porHora));
}

export const costeEnergia = (dias: DiaSim[], precioKwh: number) => redondear(dias.reduce((s, d) => s + d.kwh, 0) * precioKwh);

export function consejos(dias: DiaSim[]): Consejo[] {
  const lista: Consejo[] = [];
  if (dias.length === 0) return lista;
  const ultimo = dias[dias.length - 1];
  const previos = dias.slice(-8, -1).map((d) => d.kwh);
  if (previos.length >= 3) {
    const m = media(previos);
    const cambio = Math.round(((ultimo.kwh - m) / m) * 100);
    if (cambio >= 25) lista.push({ nivel: "alerta", texto: `Tu último día consumió un ${cambio} % más que tu media de los días anteriores (${redondear(m, 1)} kWh).` });
    else if (cambio <= -15) lista.push({ nivel: "ok", texto: `Tu último día consumió un ${Math.abs(cambio)} % menos que tu media reciente. Buen trabajo.` });
  }
  const f = resumenFranjas(dias);
  const punta = f[0].porcentaje;
  const valle = f[2].porcentaje;
  if (punta > 35) lista.push({ nivel: "aviso", texto: `El ${punta} % de tu consumo es en horas punta (10 a 14 h y 18 a 22 h). Traslada lavadora y lavavajillas a la franja valle.` });
  if (valle < 25) lista.push({ nivel: "aviso", texto: `Solo el ${valle} % de tu consumo es en valle (de 0 a 8 h y fines de semana).` });
  const h = horaPunta(dias);
  lista.push({ nivel: "aviso", texto: `Tu hora de mayor consumo es a las ${String(h).padStart(2, "0")}:00.` });
  if (!lista.some((c) => c.nivel !== "aviso")) lista.unshift({ nivel: "ok", texto: "Tu consumo es estable en los últimos días." });
  return lista;
}

/** Lee los días simulados guardados; valores raros vuelven al valor inicial. */
export function leerSimulacion(texto: string): number {
  try {
    const v: unknown = JSON.parse(texto);
    const n = v && typeof v === "object" ? (v as { dias?: unknown }).dias : undefined;
    return typeof n === "number" && Number.isInteger(n) ? Math.min(MAX_DIAS, Math.max(1, n)) : DIAS_INICIALES;
  } catch { return DIAS_INICIALES; }
}

export const fechaCorta = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("es-ES", { day: "numeric", month: "long", timeZone: "UTC" });

/** Fecha (AAAA-MM-DD) del último día simulado: con 6 días simulados, el 6 de diciembre. */
export const fechaSimulada = (dias: number) => new Date(INICIO + (dias - 1) * DIA_MS).toISOString().slice(0, 10);
