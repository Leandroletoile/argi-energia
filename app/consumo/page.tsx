"use client";
import { useMemo, useState } from "react";
import { Activity, ArrowUpToLine, Sigma } from "lucide-react";
import ConsumoChart from "@/components/ConsumoChart";
import Esqueleto from "@/components/Esqueleto";
import EstadoError from "@/components/EstadoError";
import StatCard from "@/components/StatCard";
import { Card } from "@/components/ui/Card";
import { media, variacion } from "@/lib/calculos";
import { useApi } from "@/lib/useApi";
import { generarDias } from "@/lib/simulacion";
import { useSimulacion } from "@/lib/useSimulacion";

const periodos = ["Diario", "Mensual", "Anual"] as const;
type Periodo = (typeof periodos)[number];

type Datos = {
  anual: { mes: string; anterior: number; actual?: number }[];
  diario: { dia: string; kwh: number }[];
  franjas: { nombre: string; porcentaje: number; color: string }[];
};

export default function Consumo() {
  const { datos, cargando, error, reintentar } = useApi<Datos>("/api/consumo");
  return (
    <>
      <h1 className="text-3xl font-bold">Mi consumo</h1>
      <p className="text-sm text-slate-600">Cuánta energía (kWh) has gastado, por día, mes o año. Los días de diciembre salen de tu contador simulado.</p>
      {cargando && <Esqueleto filas={5} />}
      {error && <EstadoError mensaje={error} onReintentar={reintentar} />}
      {datos && <Vista datos={datos} />}
    </>
  );
}

function Vista({ datos: { anual, diario, franjas } }: { datos: Datos }) {
  const [periodo, setPeriodo] = useState<Periodo>("Mensual");
  const { dias: n } = useSimulacion();
  const sim = useMemo(() => generarDias(n), [n]);

  // El total anual compara solo los meses que existen en ambos años
  const comunes = anual.filter((m) => m.actual !== undefined);
  const total2025 = comunes.reduce((s, m) => s + m.anterior, 0);
  const total2026 = comunes.reduce((s, m) => s + (m.actual ?? 0), 0);

  // Diciembre sale de la simulación del contador; los totales anuales siguen siendo de datos cerrados
  const dic = sim.filter((d) => d.fecha.startsWith("2026-12"));
  const dicCompleto = dic.length >= 31;
  const dicKwh = Math.round(dic.reduce((s, d) => s + d.kwh, 0));
  const mensual = anual.map((m) => (m.mes === "Dic" && dic.length ? { ...m, mes: dicCompleto ? "Dic" : "Dic*", actual: dicKwh } : m));
  const ultimos30 = [
    ...diario.map((d) => ({ dia: `${d.dia}/11`, kwh: d.kwh })),
    ...sim.map((d) => ({ dia: `${Number(d.fecha.slice(8))}/${d.fecha.slice(5, 7)}`, kwh: d.kwh })),
  ].slice(-30);

  const vistas = {
    Diario: { data: ultimos30, x: "dia", valores: ultimos30.map((d) => d.kwh), series: [{ key: "kwh", nombre: "Últimos 30 días", color: "#1fcbb8" }] },
    Mensual: { data: mensual, x: "mes", valores: comunes.map((m) => m.actual ?? 0), series: [{ key: "anterior", nombre: "2025", color: "#9fb3b6" }, { key: "actual", nombre: "2026", color: "#1fcbb8" }] },
    Anual: { data: [{ anio: "2025", kwh: total2025 }, { anio: "2026", kwh: total2026 }], x: "anio", valores: [total2025, total2026], series: [{ key: "kwh", nombre: "Enero a noviembre", color: "#1fcbb8" }] },
  };
  const v = vistas[periodo];

  return (
    <>
      <div className="flex gap-2">
        {periodos.map((p) => (
          <button key={p} onClick={() => setPeriodo(p)} aria-pressed={periodo === p}
            className={`rounded-full border border-bosque px-4 py-2 text-sm ${periodo === p ? "bg-bosque text-white" : ""}`}>{p}</button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Consumo medio" valor={`${Math.round(media(v.valores))} kWh`} Icon={Activity} />
        <StatCard label="Máximo" valor={`${Math.max(...v.valores)} kWh`} Icon={ArrowUpToLine} />
        <StatCard label="2026 frente a 2025" valor={`${variacion(total2026, total2025)} %`} detalle="Enero a noviembre" Icon={Sigma} />
      </div>
      <Card>
        <ConsumoChart data={v.data} x={v.x} series={v.series} />
        {periodo === "Diario" && <p className="mt-2 text-xs">Noviembre son datos cerrados; desde el 1 de diciembre, lecturas de tu contador simulado.</p>}
        {periodo === "Mensual" && dic.length > 0 && !dicCompleto && <p className="mt-2 text-xs">* Diciembre en curso: {dic.length} {dic.length === 1 ? "día simulado" : "días simulados"}.</p>}
      </Card>
      <Card>
        <h2 className="mb-3 font-semibold">Franjas horarias (noviembre)</h2>
        {franjas.map((f) => (
          <div key={f.nombre} className="mb-3">
            <div className="flex justify-between text-sm"><span>{f.nombre}</span><span>{f.porcentaje} %</span></div>
            <div className="h-3 rounded-full bg-slate-100"><div className="h-3 rounded-full" style={{ width: `${f.porcentaje}%`, background: f.color }} /></div>
          </div>
        ))}
      </Card>
    </>
  );
}
