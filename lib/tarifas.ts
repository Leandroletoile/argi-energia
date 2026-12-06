import type { Tarifa } from "./data";
import { franjaDe } from "./simulacion.ts";
import type { DiaSim, Franja } from "./simulacion.ts";

/** Reparto del consumo entre franjas, en fracciones que suman 1. */
export type Reparto = { punta: number; llano: number; valle: number };

// Reparto de noviembre (31 %, 27 % y 42 %): el que se usa cuando no hay datos del contador
export const REPARTO_NOVIEMBRE: Reparto = { punta: 0.31, llano: 0.27, valle: 0.42 };

const clave: Record<Franja, keyof Reparto> = { Punta: "punta", Llano: "llano", Valle: "valle" };
const redondear = (n: number) => Math.round(n * 100) / 100;

/** Reparto a partir de los kWh por franja (el de resumenFranjas); sin consumo, el de noviembre. */
export function repartoDesdeFranjas(franjas: { nombre: Franja; kwh: number }[]): Reparto {
  const total = franjas.reduce((s, f) => s + f.kwh, 0);
  if (total <= 0) return REPARTO_NOVIEMBRE;
  const r: Reparto = { punta: 0, llano: 0, valle: 0 };
  for (const f of franjas) r[clave[f.nombre]] = f.kwh / total;
  return r;
}

/** Precio medio del kWh: el fijo, o el de las franjas ponderado por tu reparto. */
export function precioMedio(t: Tarifa, reparto: Reparto = REPARTO_NOVIEMBRE): number {
  const f = t.franjas;
  return f ? f.punta * reparto.punta + f.llano * reparto.llano + f.valle * reparto.valle : t.precioKwh;
}

/** Coste de la energía de unos días del contador, hora a hora según la franja. */
export function costeEnergiaDias(dias: DiaSim[], t: Tarifa): number {
  let total = 0;
  for (const d of dias) {
    d.horas.forEach((kwh, h) => {
      const f = t.franjas;
      total += kwh * (f ? f[clave[franjaDe(h, d.fecha)]] : t.precioKwh);
    });
  }
  return redondear(total);
}

/** Lo que ahorras por cada kWh que pasas de punta a valle (0 si la tarifa no distingue franjas). */
export const ahorroPorKwhMovido = (t: Tarifa) => (t.franjas ? redondear((t.franjas.punta - t.franjas.valle) * 100) / 100 : 0);
