"use client";
import { useSyncExternalStore } from "react";
import { DIAS_INICIALES, MAX_DIAS, leerSimulacion } from "./simulacion.ts";

const CLAVE = "argi-simulacion";
const EVENTO = "argi-simulacion-cambio";
let memoria = JSON.stringify({ dias: DIAS_INICIALES }); // respaldo si no hay almacenamiento

function leer() {
  try { return localStorage.getItem(CLAVE) ?? memoria; } catch { return memoria; }
}

function escribir(dias: number) {
  memoria = JSON.stringify({ dias });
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

export function useSimulacion() {
  const dias = leerSimulacion(useSyncExternalStore(suscribir, leer, () => JSON.stringify({ dias: DIAS_INICIALES })));
  return {
    dias,
    llegoAlMaximo: dias >= MAX_DIAS,
    avanzar: (n: number) => escribir(Math.min(MAX_DIAS, dias + n)),
    reiniciar: () => escribir(DIAS_INICIALES),
  };
}
