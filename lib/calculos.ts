import type { Tarifa } from "./data";
import { REPARTO_NOVIEMBRE, precioMedio } from "./tarifas.ts";
import type { Reparto } from "./tarifas.ts";

export const euros = (n: number) => new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(n);

export const numero = (n: number) => new Intl.NumberFormat("es-ES").format(n);

export const variacion = (actual: number, anterior: number) => Math.round(((actual - anterior) / anterior) * 100);

export const media = (valores: number[]) => valores.reduce((s, v) => s + v, 0) / valores.length;

/** Estimación de un mes (30 días si no se indica otra cosa), sin impuestos. El reparto solo afecta a las tarifas por franjas. */
export function costeMensual(t: Tarifa, kwh: number, potencia: number, reparto: Reparto = REPARTO_NOVIEMBRE, dias = 30) {
  const energia = kwh * precioMedio(t, reparto);
  const termino = potencia * t.precioKwDia * dias;
  return { energia, potencia: termino, total: energia + termino };
}

/** Un día es inusual si supera la media en más de un 25 %. */
export function diasInusuales(dias: { dia: string; kwh: number }[]) {
  const limite = media(dias.map((d) => d.kwh)) * 1.25;
  return dias.filter((d) => d.kwh > limite);
}

// Valores de ejemplo para la demostración, no son los tipos ni precios vigentes
export const IMPUESTO_ELECTRICO = 0.0511;
export const IVA = 0.21;
export const ALQUILER_CONTADOR = 0.8;

const redondear = (n: number) => Math.round(n * 100) / 100;

/** Factura de un período de `dias` días. Cada línea se redondea a céntimos y el total es su suma. */
export function calcularFactura(t: Tarifa, kwh: number, potencia: number, reparto: Reparto = REPARTO_NOVIEMBRE, dias = 30) {
  const coste = costeMensual(t, kwh, potencia, reparto, dias);
  const energia = redondear(coste.energia);
  const terminoPotencia = redondear(coste.potencia);
  const impuesto = redondear((energia + terminoPotencia) * IMPUESTO_ELECTRICO);
  const contador = ALQUILER_CONTADOR;
  const iva = redondear((energia + terminoPotencia + impuesto + contador) * IVA);
  const total = redondear(energia + terminoPotencia + impuesto + contador + iva);
  return { energia, potencia: terminoPotencia, impuesto, contador, iva, total };
}
