import { potenciasDisponibles } from "./lecturas.ts";
import { diasEntre, sumarDias } from "./fechas.ts";

// El contrato vigente se calcula a partir de la fecha simulada y de las solicitudes de cambio.
export type Contrato = { potencia: number; tarifa: string };
export const ALTA = "2025-01-01";
export const CONTRATO_INICIAL: Contrato = { potencia: 4.6, tarifa: "Fija estable" };

export const COSTE_POR_KW = 46; // € orientativos por kW al subir la potencia (cifra de una comercializadora real, sin verificar)
export const DIAS_CAMBIO_TARIFA = 2;
export const DIAS_CAMBIO_POTENCIA = 7;
export const DIAS_ENTRE_BAJADAS = 365;

export type Solicitud = {
  id: string;
  creada: string;
  efectiva: string;
  tarifa: string;
  potencia: number;
  desdeTarifa: string;
  desdePotencia: number;
  costePotencia: number;
  penalizacion: number;
};
export type EstadoSolicitud = "Recibida" | "En tramitación" | "Aplicada";
export type CondicionTarifa = { nombre: string; permanenciaMeses: number; penalizacion: number };

const redondear = (n: number) => Math.round(n * 100) / 100;
const ISO = /^\d{4}-\d{2}-\d{2}$/;

export const costeTotal = (s: Solicitud) => redondear(s.costePotencia + s.penalizacion);

export function estadoSolicitud(s: Solicitud, hoy: string): EstadoSolicitud {
  if (hoy >= s.efectiva) return "Aplicada";
  return hoy >= sumarDias(s.creada, 2) ? "En tramitación" : "Recibida";
}

/** Solicitudes ya creadas en la fecha indicada, de la más antigua a la más reciente. */
export const creadasHasta = (solicitudes: Solicitud[], hoy: string) =>
  solicitudes.filter((s) => s.creada <= hoy).sort((a, b) => (a.creada === b.creada ? a.id.localeCompare(b.id) : a.creada.localeCompare(b.creada)));

/** Contrato en vigor en una fecha: el inicial más las solicitudes ya aplicadas. */
export function contratoEn(solicitudes: Solicitud[], fecha: string): Contrato {
  let c = { ...CONTRATO_INICIAL };
  const aplicadas = creadasHasta(solicitudes, fecha).filter((s) => s.efectiva <= fecha).sort((a, b) => a.efectiva.localeCompare(b.efectiva));
  for (const s of aplicadas) c = { potencia: s.potencia, tarifa: s.tarifa };
  return c;
}

export const solicitudPendiente = (solicitudes: Solicitud[], hoy: string) => creadasHasta(solicitudes, hoy).find((s) => s.efectiva > hoy);

export type Cambio = { fecha: string; potencia: number; tarifa: string; motivo: string };

/** Historial del contrato: el alta y cada solicitud ya aplicada. */
export function historialContrato(solicitudes: Solicitud[], hoy: string): Cambio[] {
  const alta: Cambio = { fecha: ALTA, ...CONTRATO_INICIAL, motivo: "Alta del contrato" };
  const cambios = creadasHasta(solicitudes, hoy).filter((s) => s.efectiva <= hoy).sort((a, b) => a.efectiva.localeCompare(b.efectiva)).map((s) => {
    const partes = [s.tarifa !== s.desdeTarifa ? `tarifa ${s.desdeTarifa} a ${s.tarifa}` : "", s.potencia !== s.desdePotencia ? `potencia de ${s.desdePotencia} a ${s.potencia} kW` : ""].filter(Boolean);
    return { fecha: s.efectiva, potencia: s.potencia, tarifa: s.tarifa, motivo: `Cambio de ${partes.join(" y ")}` };
  });
  return [alta, ...cambios].reverse();
}

/** Desde cuándo está en vigor la tarifa actual (para la permanencia). */
export function tarifaDesde(solicitudes: Solicitud[], hoy: string): string {
  let desde = ALTA;
  for (const s of creadasHasta(solicitudes, hoy).filter((x) => x.efectiva <= hoy).sort((a, b) => a.efectiva.localeCompare(b.efectiva))) {
    if (s.tarifa !== s.desdeTarifa) desde = s.efectiva;
  }
  return desde;
}

/** Fin de la permanencia de la tarifa actual, o null si no tiene o ya terminó. */
export function finPermanencia(solicitudes: Solicitud[], hoy: string, condiciones: CondicionTarifa[]): string | null {
  const vigente = contratoEn(solicitudes, hoy);
  const t = condiciones.find((c) => c.nombre === vigente.tarifa);
  if (!t || t.permanenciaMeses <= 0) return null;
  const desde = tarifaDesde(solicitudes, hoy);
  const fin = sumarDias(desde, Math.round(t.permanenciaMeses * 30.4375));
  return fin > hoy ? fin : null;
}

export type Resultado = { ok: true; solicitud: Solicitud } | { ok: false; error: string };

export function crearSolicitud(args: { solicitudes: Solicitud[]; hoy: string; destino: Contrato; condiciones: CondicionTarifa[] }): Resultado {
  const { solicitudes, hoy, destino, condiciones } = args;
  if (!potenciasDisponibles.includes(destino.potencia)) return { ok: false, error: "Esa potencia no está disponible." };
  if (!condiciones.some((c) => c.nombre === destino.tarifa)) return { ok: false, error: "Esa tarifa no existe." };
  if (solicitudPendiente(solicitudes, hoy)) return { ok: false, error: "Ya tienes un cambio en curso. Espera a que se aplique para pedir otro." };
  const vigente = contratoEn(solicitudes, hoy);
  const cambiaPotencia = destino.potencia !== vigente.potencia;
  const cambiaTarifa = destino.tarifa !== vigente.tarifa;
  if (!cambiaPotencia && !cambiaTarifa) return { ok: false, error: "No hay nada que cambiar: ya tienes esa tarifa y esa potencia." };

  if (destino.potencia < vigente.potencia) {
    const bajadas = creadasHasta(solicitudes, hoy).filter((s) => s.potencia < s.desdePotencia).map((s) => s.efectiva).sort();
    const ultima = bajadas[bajadas.length - 1];
    if (ultima && diasEntre(ultima, hoy) < DIAS_ENTRE_BAJADAS) {
      return { ok: false, error: `Solo puedes bajar la potencia una vez cada 12 meses; la última bajada se aplicó el ${ultima}.` };
    }
  }

  const actual = condiciones.find((c) => c.nombre === vigente.tarifa);
  const enPermanencia = cambiaTarifa && finPermanencia(solicitudes, hoy, condiciones) !== null;
  const solicitud: Solicitud = {
    id: `SOL-${hoy.replaceAll("-", "")}-${solicitudes.length + 1}`,
    creada: hoy,
    efectiva: sumarDias(hoy, cambiaPotencia ? DIAS_CAMBIO_POTENCIA : DIAS_CAMBIO_TARIFA),
    tarifa: destino.tarifa,
    potencia: destino.potencia,
    desdeTarifa: vigente.tarifa,
    desdePotencia: vigente.potencia,
    costePotencia: destino.potencia > vigente.potencia ? redondear((destino.potencia - vigente.potencia) * COSTE_POR_KW) : 0,
    penalizacion: enPermanencia && actual ? actual.penalizacion : 0,
  };
  return { ok: true, solicitud };
}

/** Lee las solicitudes guardadas; descarta lo que no tenga la forma esperada. */
export function leerSolicitudes(texto: string, tarifasValidas: string[]): Solicitud[] {
  try {
    const v: unknown = JSON.parse(texto);
    if (!Array.isArray(v)) return [];
    return v.filter((s): s is Solicitud =>
      !!s && typeof s === "object" && typeof s.id === "string" && s.id.length <= 40 &&
      ISO.test(s.creada ?? "") && ISO.test(s.efectiva ?? "") && s.efectiva >= s.creada &&
      tarifasValidas.includes(s.tarifa) && tarifasValidas.includes(s.desdeTarifa) &&
      potenciasDisponibles.includes(s.potencia) && potenciasDisponibles.includes(s.desdePotencia) &&
      typeof s.costePotencia === "number" && s.costePotencia >= 0 && s.costePotencia < 1000 &&
      typeof s.penalizacion === "number" && s.penalizacion >= 0 && s.penalizacion < 1000).slice(0, 20);
  } catch { return []; }
}
