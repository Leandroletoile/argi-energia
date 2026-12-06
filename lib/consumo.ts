import { diasDelMes, mesAnterior, mesDe, nombreDelMes } from "./fechas.ts";
import type { MesConsumo } from "./historico.ts";
import type { DiaSim } from "./simulacion.ts";

const redondear = (n: number, d = 2) => Math.round(n * 10 ** d) / 10 ** d;

export type MesSerie = { anio: number; mes: number; kwh: number; dias: number; completo: boolean; fuente: "cerrado" | "contador" };

/** Una sola serie mensual: los meses cerrados y, a continuación, los que genera el contador simulado. */
export function serieMensual(historico: MesConsumo[], dias: DiaSim[]): MesSerie[] {
  const serie: MesSerie[] = historico.map((m) => ({ ...m, dias: diasDelMes(m.anio, m.mes), completo: true, fuente: "cerrado" }));
  const porMes = new Map<string, { anio: number; mes: number; kwh: number; n: number }>();
  for (const d of dias) {
    const { anio, mes } = mesDe(d.fecha);
    const k = `${anio}-${mes}`;
    const acc = porMes.get(k) ?? { anio, mes, kwh: 0, n: 0 };
    acc.kwh += d.kwh;
    acc.n += 1;
    porMes.set(k, acc);
  }
  for (const a of porMes.values()) {
    serie.push({ anio: a.anio, mes: a.mes, kwh: redondear(a.kwh), dias: a.n, completo: a.n >= diasDelMes(a.anio, a.mes), fuente: "contador" });
  }
  return serie;
}

export const kwhDelMes = (serie: MesSerie[], anio: number, mes: number) => serie.find((m) => m.anio === anio && m.mes === mes);
export const mediaDiariaDelMes = (m: MesSerie | undefined) => (m && m.dias ? m.kwh / m.dias : 0);

export const etiquetaMes = (m: { anio: number; mes: number }) => `${nombreDelMes(m.mes).slice(0, 3)} ${String(m.anio).slice(2)}`;

/** Los últimos `n` meses de la serie, cada uno junto al mismo mes del año anterior. */
export function comparativaMensual(serie: MesSerie[], n = 12) {
  return serie.slice(-n).map((m) => {
    const antes = kwhDelMes(serie, m.anio - 1, m.mes);
    return { mes: etiquetaMes(m) + (m.completo ? "" : "*"), actual: Math.round(m.kwh), anterior: antes ? Math.round(antes.kwh) : undefined };
  });
}

/** Total del año en curso frente al anterior, solo con los meses completos del primero. */
export function comparativaAnual(serie: MesSerie[]) {
  let anio = serie[serie.length - 1].anio;
  let completos = serie.filter((m) => m.anio === anio && m.completo);
  if (!completos.length) { anio -= 1; completos = serie.filter((m) => m.anio === anio && m.completo); }
  const actual = completos.reduce((s, m) => s + m.kwh, 0);
  const anterior = completos.reduce((s, m) => s + (kwhDelMes(serie, anio - 1, m.mes)?.kwh ?? 0), 0);
  const ultimo = completos[completos.length - 1];
  return { anio, hastaMes: ultimo ? ultimo.mes : 0, actual: Math.round(actual), anterior: Math.round(anterior), meses: completos.length };
}

/** Consumo por día de un mes: Noviembre de 2026 viene del histórico y los demás meses, del contador. */
export function diariosDelMes(anio: number, mes: number, dias: DiaSim[], diarioNoviembre: number[]): number[] {
  if (anio === 2026 && mes === 11) return diarioNoviembre;
  return dias.filter((d) => { const f = mesDe(d.fecha); return f.anio === anio && f.mes === mes; }).map((d) => d.kwh);
}

/** Consumo acumulado del mes en curso frente al del mes anterior, día a día. */
export function acumuladoMes(dias: DiaSim[], diarioNoviembre: number[]) {
  const ultimo = mesDe(dias[dias.length - 1].fecha);
  const prev = mesAnterior(ultimo.anio, ultimo.mes);
  const actual = diariosDelMes(ultimo.anio, ultimo.mes, dias, diarioNoviembre);
  const anterior = diariosDelMes(prev.anio, prev.mes, dias, diarioNoviembre);
  const total = Math.max(diasDelMes(ultimo.anio, ultimo.mes), anterior.length);
  let a = 0;
  let b = 0;
  return Array.from({ length: total }, (_, i) => {
    if (i < actual.length) a += actual[i];
    if (i < anterior.length) b += anterior[i];
    return { dia: String(i + 1), actual: i < actual.length ? redondear(a, 1) : undefined, anterior: i < anterior.length ? redondear(b, 1) : undefined };
  });
}

/** Lecturas del contador al inicio y al final de cada mes cerrado, hacia atrás desde la última. */
export function lecturasMensuales(historico: MesConsumo[], lecturaFinal: number) {
  const filas: { anio: number; mes: number; inicial: number; final: number }[] = [];
  let final = lecturaFinal;
  for (let i = historico.length - 1; i >= 0; i--) {
    const inicial = redondear(final - historico[i].kwh);
    filas.unshift({ anio: historico[i].anio, mes: historico[i].mes, inicial, final: redondear(final) });
    final = inicial;
  }
  return filas;
}
