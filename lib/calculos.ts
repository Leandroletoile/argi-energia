import type { Tarifa } from "./data";

export const euros = (n: number) => new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(n);

export const numero = (n: number) => new Intl.NumberFormat("es-ES").format(n);

export const variacion = (actual: number, anterior: number) => Math.round(((actual - anterior) / anterior) * 100);

export const media = (valores: number[]) => valores.reduce((s, v) => s + v, 0) / valores.length;

/** Estimación simplificada de un mes de 30 días, sin impuestos. */
export function costeMensual(t: Tarifa, kwh: number, potencia: number) {
  const energia = kwh * t.precioKwh;
  const termino = potencia * t.precioKwDia * 30;
  return { energia, potencia: termino, total: energia + termino };
}

/** Un día es inusual si supera la media en más de un 25 %. */
export function diasInusuales(dias: { dia: string; kwh: number }[]) {
  const limite = media(dias.map((d) => d.kwh)) * 1.25;
  return dias.filter((d) => d.kwh > limite);
}
