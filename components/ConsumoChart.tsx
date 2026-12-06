"use client";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

type Serie = { key: string; nombre: string; color: string };
type Tipo = "barras" | "linea" | "area";
const NOMBRES: Record<Tipo, string> = { barras: "barras", linea: "líneas", area: "área" };

type Props = {
  data: Record<string, string | number | undefined>[];
  x: string;
  series: Serie[];
  unidad?: string;
  tipo?: Tipo;
  referencia?: { y: number; nombre: string };
  titulo?: string;
};

export default function ConsumoChart({ data, x, series, unidad = "kWh", tipo = "barras", referencia, titulo }: Props) {
  if (!data.length) return <p className="py-8 text-center text-sm">Todavía no hay datos para mostrar.</p>;
  const formato = (v: unknown) => `${Number(v).toLocaleString("es-ES")} ${unidad}`;
  const comunes = (
    <>
      <CartesianGrid vertical={false} strokeOpacity={0.3} />
      <XAxis dataKey={x} tickLine={false} minTickGap={12} />
      <YAxis width={45} tickLine={false} axisLine={false} unit={tipo === "barras" ? undefined : ""} />
      <Tooltip formatter={formato} />
      {referencia && <ReferenceLine y={referencia.y} stroke="#b45309" strokeDasharray="6 4" ifOverflow="extendDomain" label={{ value: referencia.nombre, position: "insideTopRight", fontSize: 12 }} />}
      {series.length > 1 && <Legend />}
    </>
  );
  return (
    <figure>
      <div className="h-72" role="img" aria-label={`${titulo ?? "Gráfico"} (${NOMBRES[tipo]}, ${unidad}): ${series.map((s) => s.nombre).join(", ")}`}>
        <ResponsiveContainer width="100%" height="100%">
          {tipo === "linea" ? (
            <LineChart data={data}>{comunes}
              {series.map((s) => <Line key={s.key} dataKey={s.key} name={s.nombre} stroke={s.color} strokeWidth={2.5} dot={false} connectNulls />)}
            </LineChart>
          ) : tipo === "area" ? (
            <AreaChart data={data}>{comunes}
              {series.map((s) => <Area key={s.key} dataKey={s.key} name={s.nombre} stroke={s.color} fill={s.color} fillOpacity={0.25} strokeWidth={2} connectNulls />)}
            </AreaChart>
          ) : (
            <BarChart data={data}>{comunes}
              {series.map((s) => <Bar key={s.key} dataKey={s.key} name={s.nombre} fill={s.color} radius={[4, 4, 0, 0]} />)}
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
      <details className="mt-2 text-sm">
        <summary className="inline-block underline">Ver los datos en una tabla</summary>
        <div className="mt-2 max-h-64 overflow-auto">
          <table className="w-full text-left">
            <caption className="sr-only">{titulo ?? "Datos del gráfico"}</caption>
            <thead><tr><th scope="col" className="p-1">{x === "dia" ? "Día" : x === "mes" ? "Mes" : "Período"}</th>{series.map((s) => <th scope="col" key={s.key} className="p-1 text-right">{s.nombre} ({unidad})</th>)}</tr></thead>
            <tbody>{data.map((d) => (
              <tr key={String(d[x])} className="border-t">
                <th scope="row" className="p-1 font-normal">{d[x]}</th>
                {series.map((s) => <td key={s.key} className="p-1 text-right">{d[s.key] === undefined ? "–" : Number(d[s.key]).toLocaleString("es-ES")}</td>)}
              </tr>
            ))}</tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}
