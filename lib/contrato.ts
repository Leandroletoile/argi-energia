import { potenciasDisponibles } from "./lecturas.ts";

// El contrato vigente de la demostración: lo comparten todas las pantallas.
export type Contrato = { potencia: number; tarifa: string };
export const CONTRATO_INICIAL: Contrato = { potencia: 4.6, tarifa: "Fija estable" };

/** Lee el contrato guardado; cualquier campo raro vuelve al valor inicial. */
export function leerContrato(texto: string, tarifasValidas: string[]): Contrato {
  try {
    const v: unknown = JSON.parse(texto);
    const o = v && typeof v === "object" ? (v as { potencia?: unknown; tarifa?: unknown }) : {};
    return {
      potencia: typeof o.potencia === "number" && potenciasDisponibles.includes(o.potencia) ? o.potencia : CONTRATO_INICIAL.potencia,
      tarifa: typeof o.tarifa === "string" && tarifasValidas.includes(o.tarifa) ? o.tarifa : CONTRATO_INICIAL.tarifa,
    };
  } catch { return { ...CONTRATO_INICIAL }; }
}
