"use client";
import { Bar, BarChart, CartesianGrid, Legend, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

type Serie = { key: string; nombre: string; color: string };

export default function ConsumoChart({ data, x, series, unidad = "kWh", referencia }: { data: object[]; x: string; series: Serie[]; unidad?: string; referencia?: { y: number; nombre: string } }) {
  return (
    <div className="h-72" role="img" aria-label={`Gráfico de barras: ${series.map((s) => s.nombre).join(", ")} (${unidad})`}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid vertical={false} strokeOpacity={0.3} />
          <XAxis dataKey={x} tickLine={false} />
          <YAxis width={45} tickLine={false} axisLine={false} />
          <Tooltip />
          {referencia && <ReferenceLine y={referencia.y} stroke="#b45309" strokeDasharray="6 4" ifOverflow="extendDomain" label={{ value: referencia.nombre, position: "insideTopRight", fontSize: 12 }} />}
          {series.length > 1 && <Legend />}
          {series.map((s) => <Bar key={s.key} dataKey={s.key} name={s.nombre} fill={s.color} radius={[4, 4, 0, 0]} />)}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
