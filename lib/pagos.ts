import type { Factura } from "./data";

export const aplicarPagos = (lista: Factura[], pagadas: string[]): Factura[] =>
  lista.map((f) => (pagadas.includes(f.id) ? { ...f, estado: "Pagada" } : f));

export const totalPorPagar = (lista: Factura[]) =>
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
