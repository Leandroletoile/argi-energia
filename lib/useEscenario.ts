"use client";
import { useMemo } from "react";
import { historico, tarifas } from "./data";
import { serieMensual } from "./consumo.ts";
import { recomendaciones } from "./recomendaciones.ts";
import { generarDias } from "./simulacion.ts";
import { useContrato } from "./useContrato";
import { useSimulacion } from "./useSimulacion";

/** Todo lo que sale del contador simulado y del contrato vigente, calculado una sola vez por pantalla. */
export function useEscenario() {
  const { dias: n } = useSimulacion();
  const c = useContrato();
  const dias = useMemo(() => generarDias(n), [n]);
  const serie = useMemo(() => serieMensual(historico, dias), [dias]);
  const recs = useMemo(
    () => recomendaciones({ dias, serie, tarifas, contrato: c.contrato, cambioEnCurso: !!c.pendiente }),
    [dias, serie, c.contrato, c.pendiente],
  );
  return { n, dias, serie, recs, ...c };
}
