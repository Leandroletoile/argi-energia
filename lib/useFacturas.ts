"use client";
import { useSyncExternalStore } from "react";
import type { Factura } from "./data";
import { aplicarPagos, leerPagos } from "./pagos";
import { useApi } from "./useApi";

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

export function useFacturas() {
  const { datos, cargando, error, reintentar } = useApi<Factura[]>("/api/facturas");
  const pagadas = leerPagos(useSyncExternalStore(suscribir, leer, () => "[]"));
  return {
    lista: aplicarPagos(datos ?? [], pagadas),
    cargando, error, reintentar,
    hayPagos: pagadas.length > 0,
    pagar: (id: string) => escribir(JSON.stringify([...new Set([...pagadas, id])])),
    restablecer: () => escribir("[]"),
  };
}
