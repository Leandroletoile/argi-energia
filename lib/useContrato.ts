"use client";
import { useMemo, useSyncExternalStore } from "react";
import { CONTRATO_INICIAL, Resultado, Contrato, contratoEn, creadasHasta, crearSolicitud, finPermanencia, historialContrato, leerSolicitudes, solicitudPendiente } from "./contrato.ts";
import { tarifas } from "./data";
import { fechaSimulada } from "./simulacion.ts";
import { useSimulacion } from "./useSimulacion";

const CLAVE = "argi-solicitudes";
const EVENTO = "argi-contrato-cambio";
const nombres = tarifas.map((t) => t.nombre);
let memoria = "[]"; // respaldo si no hay almacenamiento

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

/** El contrato vigente en la fecha simulada, con sus solicitudes de cambio. */
export function useContrato() {
  const { dias } = useSimulacion();
  const hoy = fechaSimulada(dias);
  const crudo = useSyncExternalStore(suscribir, leer, () => "[]");
  const todas = useMemo(() => leerSolicitudes(crudo, nombres), [crudo]);
  const contrato: Contrato = useMemo(() => contratoEn(todas, hoy), [todas, hoy]);
  const tarifa = tarifas.find((t) => t.nombre === contrato.tarifa) ?? tarifas[0];
  return {
    hoy,
    contrato,
    tarifa,
    todas,
    solicitudes: useMemo(() => creadasHasta(todas, hoy).reverse(), [todas, hoy]),
    pendiente: solicitudPendiente(todas, hoy),
    historial: useMemo(() => historialContrato(todas, hoy), [todas, hoy]),
    permanenciaHasta: finPermanencia(todas, hoy, tarifas),
    solicitar: (destino: Contrato): Resultado => {
      const r = crearSolicitud({ solicitudes: todas, hoy, destino, condiciones: tarifas });
      if (r.ok) escribir(JSON.stringify([...todas, r.solicitud]));
      return r;
    },
    restablecer: () => escribir("[]"),
  };
}

export { CONTRATO_INICIAL };
