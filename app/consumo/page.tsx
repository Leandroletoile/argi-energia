"use client";
import { useState } from "react";
import { Activity, ArrowUpToLine, Sigma } from "lucide-react";
import ConsumoChart from "@/components/ConsumoChart";
import Esqueleto from "@/components/Esqueleto";
import EstadoError from "@/components/EstadoError";
import StatCard from "@/components/StatCard";
import { Card } from "@/components/ui/Card";
import { media, variacion } from "@/lib/calculos";
import { useApi } from "@/lib/useApi";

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
      {cargando && <Esqueleto filas={5} />}
      {error && <EstadoError mensaje={error} onReintentar={reintentar} />}
      {datos && <Vista datos={datos} />}
    </>
  );
}

function Vista({ datos: { anual, diario, franjas } }: { datos: Datos }) {
  const [periodo, setPeriodo] = useState<Periodo>("Mensual");

  // El total anual compara solo los meses que existen en ambos años
  const comunes = anual.filter((m) => m.actual !== undefined);
  const total2025 = comunes.reduce((s, m) => s + m.anterior, 0);
  const total2026 = comunes.reduce((s, m) => s + (m.actual ?? 0), 0);

  const vistas = {
    Diario: { data: diario, x: "dia", valores: diario.map((d) => d.kwh), series: [{ key: "kwh", nombre: "Noviembre 2026", color: "#1fcbb8" }] },
    Mensual: { data: anual, x: "mes", valores: comunes.map((m) => m.actual ?? 0), series: [{ key: "anterior", nombre: "2025", color: "#9fb3b6" }, { key: "actual", nombre: "2026", color: "#1fcbb8" }] },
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
      <Card><ConsumoChart data={v.data} x={v.x} series={v.series} /></Card>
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
