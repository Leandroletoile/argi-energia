"use client";
import { useMemo, useState } from "react";
import { Activity, ArrowUpToLine, Sigma } from "lucide-react";
import ConsumoChart from "@/components/ConsumoChart";
import Esqueleto from "@/components/Esqueleto";
import EstadoError from "@/components/EstadoError";
import StatCard from "@/components/StatCard";
import { Card } from "@/components/ui/Card";
import { media, variacion } from "@/lib/calculos";
import { acumuladoMes, comparativaAnual, comparativaMensual, serieMensual } from "@/lib/consumo";
import { nombreDelMes } from "@/lib/fechas";
import type { MesConsumo } from "@/lib/historico";
import { diasDelMesEnCurso, nombreMes } from "@/lib/resumen";
import { resumenFranjas } from "@/lib/simulacion";
import { useApi } from "@/lib/useApi";
import { useEscenario } from "@/lib/useEscenario";

const periodos = ["Diario", "Mensual", "Anual"] as const;
type Periodo = (typeof periodos)[number];
const COLOR_FRANJA = { Punta: "#0b1417", Llano: "#5b7b80", Valle: "#1fcbb8" } as const;

type Datos = {
  historico: MesConsumo[];
  diario: { dia: string; kwh: number }[];
  franjas: { nombre: string; porcentaje: number; color: string }[];
};

export default function Consumo() {
  const { datos, cargando, error, reintentar } = useApi<Datos>("/api/consumo");
  return (
    <>
      <h1 className="text-3xl font-bold">Mi consumo</h1>
      <p className="text-sm text-slate-600">Cuánta energía (kWh) has gastado, por día, mes o año. Los meses cerrados son datos de ejemplo; desde el 1 de diciembre salen de tu contador simulado.</p>
      {cargando && <Esqueleto filas={5} />}
      {error && <EstadoError mensaje={error} onReintentar={reintentar} />}
      {datos && <Vista datos={datos} />}
    </>
  );
}

function Vista({ datos: { historico, diario, franjas } }: { datos: Datos }) {
  const [periodo, setPeriodo] = useState<Periodo>("Mensual");
  const { dias: sim } = useEscenario();
  const serie = useMemo(() => serieMensual(historico, sim), [historico, sim]);
  const mensual = useMemo(() => comparativaMensual(serie, 12), [serie]);
  const anual = useMemo(() => comparativaAnual(serie), [serie]);
  const acumulado = useMemo(() => acumuladoMes(sim, diario.map((d) => d.kwh)), [sim, diario]);
  const mesDias = diasDelMesEnCurso(sim);
  const parcial = serie[serie.length - 1];
  const ultimos30 = [
    ...diario.map((d) => ({ dia: `${d.dia}/11`, kwh: d.kwh })),
    ...sim.map((d) => ({ dia: `${Number(d.fecha.slice(8))}/${d.fecha.slice(5, 7)}`, kwh: d.kwh })),
  ].slice(-30);

  const vistas = {
    Diario: { data: ultimos30, x: "dia", valores: ultimos30.map((d) => d.kwh), tipo: "barras" as const, titulo: "Consumo diario, últimos 30 días", series: [{ key: "kwh", nombre: "kWh por día", color: "#0f766e" }] },
    Mensual: { data: mensual, x: "mes", valores: mensual.map((m) => m.actual), tipo: "barras" as const, titulo: "Consumo mensual, últimos 12 meses", series: [{ key: "anterior", nombre: "Un año antes", color: "#9fb3b6" }, { key: "actual", nombre: "Último año", color: "#0f766e" }] },
    Anual: { data: [{ anio: String(anual.anio - 1), kwh: anual.anterior }, { anio: String(anual.anio), kwh: anual.actual }], x: "anio", valores: [anual.anterior, anual.actual], tipo: "barras" as const, titulo: `Consumo anual, enero a ${nombreDelMes(anual.hastaMes)}`, series: [{ key: "kwh", nombre: `Enero a ${nombreDelMes(anual.hastaMes)}`, color: "#0f766e" }] },
  };
  const v = vistas[periodo];

  return (
    <>
      <div className="flex gap-2" role="group" aria-label="Período">
        {periodos.map((p) => (
          <button key={p} onClick={() => setPeriodo(p)} aria-pressed={periodo === p}
            className={`rounded-full border border-bosque px-4 py-2 text-sm ${periodo === p ? "bg-bosque text-white" : ""}`}>{p}</button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Consumo medio" valor={`${Math.round(media(v.valores))} kWh`} detalle={periodo === "Diario" ? "Por día" : periodo === "Mensual" ? "Por mes" : "Por año"} Icon={Activity} />
        <StatCard label="Máximo" valor={`${Math.max(...v.valores)} kWh`} Icon={ArrowUpToLine} />
        <StatCard label={`${anual.anio} frente a ${anual.anio - 1}`} valor={anual.anterior ? `${variacion(anual.actual, anual.anterior)} %` : "–"} detalle={`Enero a ${nombreDelMes(anual.hastaMes)}, meses completos`} Icon={Sigma} />
      </div>
      <Card>
        <ConsumoChart data={v.data} x={v.x} series={v.series} tipo={v.tipo} titulo={v.titulo} />
        {periodo === "Diario" && <p className="mt-2 text-xs">Noviembre son datos cerrados; desde el 1 de diciembre, lecturas de tu contador simulado.</p>}
        {periodo === "Mensual" && !parcial.completo && <p className="mt-2 text-xs">* Mes en curso: {parcial.dias} {parcial.dias === 1 ? "día simulado" : "días simulados"}.</p>}
      </Card>
      <Card>
        <h2 className="mb-1 font-semibold">Acumulado del mes frente al mes anterior</h2>
        <p className="mb-3 text-sm">Cuántos kWh llevas día a día en {nombreMes(sim[sim.length - 1].fecha)} y cuántos llevabas en el mes anterior.</p>
        <ConsumoChart data={acumulado} x="dia" tipo="linea" titulo="Consumo acumulado del mes"
          series={[{ key: "anterior", nombre: "Mes anterior", color: "#9fb3b6" }, { key: "actual", nombre: "Mes en curso", color: "#0f766e" }]} />
      </Card>
      <Card>
        <h2 className="mb-3 font-semibold">Franjas horarias ({nombreMes(sim[sim.length - 1].fecha)}, hasta hoy)</h2>
        {resumenFranjas(mesDias).map((f) => {
          const nov = franjas.find((x) => x.nombre === f.nombre);
          return (
            <div key={f.nombre} className="mb-3">
              <div className="flex justify-between text-sm"><span>{f.nombre}</span><span>{f.porcentaje} %{nov ? ` · noviembre ${nov.porcentaje} %` : ""}</span></div>
              <div className="h-3 rounded-full bg-slate-100"><div className="h-3 rounded-full" style={{ width: `${f.porcentaje}%`, background: COLOR_FRANJA[f.nombre] }} /></div>
            </div>
          );
        })}
      </Card>
    </>
  );
}
