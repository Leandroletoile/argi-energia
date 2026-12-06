"use client";
import { useMemo, useSyncExternalStore } from "react";
import { facturasEmitidas, facturasSimuladas } from "./facturacion.ts";
import type { FacturaCerrada } from "./facturacion.ts";
import { tarifas } from "./data";
import { LECTURA_INICIAL } from "./lecturas.ts";
import { leerPagos } from "./pagos.ts";
import { generarDias } from "./simulacion.ts";
import { useApi } from "./useApi";
import { useContrato } from "./useContrato";
import { useSimulacion } from "./useSimulacion";

const CLAVE = "argi-pagos";
const EVENTO = "argi-pagos-cambio";
let memoria = "[]"; // respaldo si el navegador no permite guardar

function leer() {
  try { return localStorage.getItem(CLAVE) ?? memoria; } catch { return memoria; }
}

function escribir(valor: string) {
  memoria = valor;
  try { localStorage.setItem(CLAVE, valor); } catch { /* queda en memoria */ }
  window.dispatchEvent(new Event(EVENTO));
}

function suscribir(avisar: () => void) {
  window.addEventListener(EVENTO, avisar);
  window.addEventListener("storage", avisar);
  return () => {
    window.removeEventListener(EVENTO, avisar);
    window.removeEventListener("storage", avisar);
  };
}

/** Facturas emitidas hasta la fecha simulada: las históricas de la API y las que genera el contador. */
export function useFacturas() {
  const { datos, cargando, error, reintentar } = useApi<FacturaCerrada[]>("/api/facturas");
  const { dias: n } = useSimulacion();
  const { hoy, todas } = useContrato();
  const crudo = useSyncExternalStore(suscribir, leer, () => "[]");
  const pagadas = useMemo(() => leerPagos(crudo), [crudo]);
  const simuladas = useMemo(() => facturasSimuladas(generarDias(n), tarifas, todas, LECTURA_INICIAL.valor), [n, todas]);
  const lista = useMemo(() => facturasEmitidas([...(datos ?? []), ...simuladas], hoy, pagadas), [datos, simuladas, hoy, pagadas]);
  return {
    lista,
    cargando, error, reintentar,
    hayPagos: pagadas.length > 0,
    pagar: (id: string) => escribir(JSON.stringify([...new Set([...pagadas, id])])),
    restablecer: () => escribir("[]"),
  };
}
