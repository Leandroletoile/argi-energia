"use client";
import { useMemo } from "react";
import Link from "next/link";
import { Euro, PiggyBank, PlugZap, TriangleAlert, Zap } from "lucide-react";
import ConsumoChart from "@/components/ConsumoChart";
import StatCard from "@/components/StatCard";
import { Card } from "@/components/ui/Card";
import { consumo, tarifas } from "@/lib/data";
import { euros, numero } from "@/lib/calculos";
import { consejosPotencia, potenciaMaxima } from "@/lib/potencia";
import { diasDelMesEnCurso, estimacion, nombreMes, proyeccionMes, repartoDelMes, variacionVsNoviembre } from "@/lib/resumen";
import { consejos, generarDias } from "@/lib/simulacion";
import { useContrato } from "@/lib/useContrato";
import { useSimulacion } from "@/lib/useSimulacion";

function useDias() {
  const { dias: n } = useSimulacion();
  return useMemo(() => generarDias(n), [n]);
}

export function TarjetasSimuladas() {
  const dias = useDias();
  const p = proyeccionMes(dias);
  const mes = nombreMes(dias[dias.length - 1].fecha);
  const v = variacionVsNoviembre(p.mediaDiaria);
  const { contrato } = useContrato();
  const e = estimacion(p.kwhProyectado, tarifas, contrato.potencia, contrato.tarifa, repartoDelMes(dias));
  return (
    <>
      <StatCard label={`Consumo en ${mes}`} valor={`${numero(p.kwhAcumulado)} kWh`}
        detalle={`${p.diasTranscurridos} ${p.diasTranscurridos === 1 ? "día" : "días"} · ${v >= 0 ? "▲" : "▼"} ${Math.abs(v)} % frente a la media de noviembre`} Icon={Zap} />
      <StatCard label="Próxima factura estimada" valor={euros(e.estimado)}
        detalle={`${contrato.tarifa} · ${numero(contrato.potencia)} kW · ${numero(p.kwhProyectado)} kWh proyectados, con impuestos de ejemplo`} Icon={Euro} />
      <StatCard label="Ahorro posible al mes" valor={euros(e.ahorro)} detalle="Cambiando de tarifa (simulado)" Icon={PiggyBank} />
    </>
  );
}

export function PotenciaInicio() {
  const dias = useDias();
  const { contrato } = useContrato();
  const maximo = potenciaMaxima(diasDelMesEnCurso(dias));
  return (
    <StatCard label="Potencia contratada" valor={`${numero(contrato.potencia)} kW`}
      detalle={maximo ? `Tu mayor uso a la vez en ${nombreMes(maximo.fecha)}: ${numero(maximo.kw)} kW` : undefined} Icon={PlugZap} />
  );
}

export function EvolucionInicio() {
  const dias = useDias();
  const p = proyeccionMes(dias);
  const mes = nombreMes(dias[dias.length - 1].fecha);
  const datos = useMemo(() => [...consumo, { mes: `${mes.slice(0, 3)} (proy.)`, kwh: p.kwhProyectado }], [mes, p.kwhProyectado]);
  return (
    <Card>
      <h2 className="mb-4 font-semibold">Evolución del consumo</h2>
      <ConsumoChart data={datos} x="mes" series={[{ key: "kwh", nombre: "Consumo", color: "#1fcbb8" }]} />
      <p className="mt-2 text-xs">El último mes es una proyección con {p.diasTranscurridos} {p.diasTranscurridos === 1 ? "día simulado" : "días simulados"}.</p>
    </Card>
  );
}

export function AlertasInicio() {
  const dias = useDias();
  const { contrato, tarifa } = useContrato();
  const alertas = [...consejos(dias), ...consejosPotencia(dias, contrato.potencia, tarifa.precioKwDia)].filter((c) => c.nivel === "alerta");
  return (
    <Card>
      <h2 className="flex items-center gap-2 font-semibold"><TriangleAlert size={18} aria-hidden /> Alertas</h2>
      {alertas.length
        ? <ul className="mt-2 space-y-2">{alertas.map((a) => <li key={a.texto}>{a.texto}</li>)}</ul>
        : <p className="mt-2">Sin consumos inusuales en los últimos días.</p>}
      <Link href="/lecturas" className="mt-2 inline-block underline">Ver mi contador</Link>
    </Card>
  );
}
