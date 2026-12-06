import type { Factura } from "./facturacion.ts";

export const totalPorPagar = (lista: Pick<Factura, "importe" | "estado">[]) =>
  Math.round(lista.filter((f) => f.estado !== "Pagada").reduce((s, f) => s + f.importe, 0) * 100) / 100;

/** Lee la lista guardada; si está dañada, se ignora. */
export function leerPagos(texto: string): string[] {
  try {
    const valor: unknown = JSON.parse(texto);
    return Array.isArray(valor) ? valor.filter((v): v is string => typeof v === "string") : [];
  } catch {
    return [];
  }
}
