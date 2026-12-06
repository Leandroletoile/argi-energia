"use client";
import { useMemo, useSyncExternalStore } from "react";
import { CONTRATO_INICIAL, Contrato, leerContrato } from "./contrato.ts";
import { tarifas } from "./data";

const CLAVE = "argi-contrato";
const EVENTO = "argi-contrato-cambio";
const nombres = tarifas.map((t) => t.nombre);
const inicial = JSON.stringify(CONTRATO_INICIAL);
let memoria = inicial; // respaldo si no hay almacenamiento

function leer() {
  try { return localStorage.getItem(CLAVE) ?? memoria; } catch { return memoria; }
}

function escribir(c: Contrato) {
  memoria = JSON.stringify(c);
  try { localStorage.setItem(CLAVE, memoria); } catch { /* queda en memoria */ }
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

export function useContrato() {
  const crudo = useSyncExternalStore(suscribir, leer, () => inicial);
  const contrato = useMemo(() => leerContrato(crudo, nombres), [crudo]);
  const tarifa = tarifas.find((t) => t.nombre === contrato.tarifa) ?? tarifas[0];
  return {
    contrato,
    tarifa,
    cambiar: (parcial: Partial<Contrato>) => escribir(leerContrato(JSON.stringify({ ...contrato, ...parcial }), nombres)),
    restablecer: () => escribir(CONTRATO_INICIAL),
  };
}
