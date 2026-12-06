import { mulberry32, fechaCorta } from "./simulacion.ts";
import type { Consejo, DiaSim } from "./simulacion.ts";
import { recomendarPotencia } from "./lecturas.ts";

// Potencia demandada simulada. El contador mide energía por hora; el pico real
// de un cuarto de hora es mayor que esa media, por eso se aplica un factor.
export type PicoDia = { fecha: string; kw: number; hora: number };

const redondear = (n: number, d = 2) => Math.round(n * 10 ** d) / 10 ** d;
const FACTOR_MIN = 1.8;
const FACTOR_RANGO = 2.2;
const PROBABILIDAD_PUNTA = 0.1;
export const DIAS_FIABLES = 14;

/** Pico de potencia del día: la hora de más consumo por un factor fijo para esa fecha. */
export function picoDia(dia: DiaSim): PicoDia {
  const max = Math.max(...dia.horas);
  const azar = mulberry32(Number(dia.fecha.replaceAll("-", "")) * 31 + 7);
  const factor = FACTOR_MIN + azar() * FACTOR_RANGO;
  const extra = azar() < PROBABILIDAD_PUNTA ? 0.8 + azar() * 1.2 : 0; // horno, lavadora y termo a la vez
  return { fecha: dia.fecha, kw: redondear(max * (factor + extra)), hora: dia.horas.indexOf(max) };
}

export const picos = (dias: DiaSim[]): PicoDia[] => dias.map(picoDia);

/** Día con el pico más alto (el maxímetro del contador). */
export function potenciaMaxima(dias: DiaSim[]): PicoDia | null {
  return picos(dias).reduce<PicoDia | null>((m, p) => (!m || p.kw > m.kw ? p : m), null);
}

export const diasSobrePotencia = (dias: DiaSim[], potencia: number): PicoDia[] => picos(dias).filter((p) => p.kw > potencia);

export function recomendacionPotencia(dias: DiaSim[]) {
  const maximo = potenciaMaxima(dias);
  const picoKw = maximo?.kw ?? 0;
  return { picoKw, recomendada: recomendarPotencia(picoKw), dias: dias.length, fiable: dias.length >= DIAS_FIABLES };
}

/** Ahorro mensual del término de potencia (sin impuestos) al pasar de una potencia a otra. */
export const ahorroTerminoPotencia = (actual: number, nueva: number, precioKwDia: number) => redondear((actual - nueva) * precioKwDia * 30);

const kw = (n: number) => n.toLocaleString("es-ES");

export function consejosPotencia(dias: DiaSim[], potencia: number, precioKwDia: number): Consejo[] {
  if (!dias.length) return [];
  const sobre = diasSobrePotencia(dias, potencia);
  if (sobre.length) {
    const ultimo = sobre[sobre.length - 1];
    return [{ nivel: "alerta", texto: `Superaste tu potencia contratada (${kw(potencia)} kW) ${sobre.length} ${sobre.length === 1 ? "día" : "días"}; el último, el ${fechaCorta(ultimo.fecha)}, llegaste a ${kw(ultimo.kw)} kW. En un contador real el limitador (ICP) podría haber cortado la luz.` }];
  }
  const r = recomendacionPotencia(dias);
  if (r.recomendada < potencia) {
    const ahorro = ahorroTerminoPotencia(potencia, r.recomendada, precioKwDia);
    return [{ nivel: "aviso", texto: `Tu pico más alto es de ${kw(r.picoKw)} kW: podrías bajar a ${kw(r.recomendada)} kW y ahorrar unos ${ahorro.toLocaleString("es-ES", { style: "currency", currency: "EUR" })} al mes en el término de potencia.${r.fiable ? "" : " Con pocos días de datos es una estimación provisional."}` }];
  }
  if (r.recomendada > potencia) {
    return [{ nivel: "aviso", texto: `Tu pico más alto (${kw(r.picoKw)} kW) roza tu potencia contratada (${kw(potencia)} kW): conviene subir a ${kw(r.recomendada)} kW para no quedarte corto.` }];
  }
  return [{ nivel: "ok", texto: `Tu potencia contratada (${kw(potencia)} kW) cubre tu pico más alto (${kw(r.picoKw)} kW).` }];
}
