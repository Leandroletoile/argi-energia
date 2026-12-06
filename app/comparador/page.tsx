"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import ConsumoChart from "@/components/ConsumoChart";
import Glosario from "@/components/Glosario";
import { Card } from "@/components/ui/Card";
import { tarifas } from "@/lib/data";
import { costeMensual, euros, numero } from "@/lib/calculos";
import { sugerirConsumo } from "@/lib/eficiencia";
import { proyeccionMes } from "@/lib/resumen";
import { generarDias } from "@/lib/simulacion";
import { useContrato } from "@/lib/useContrato";
import { useSimulacion } from "@/lib/useSimulacion";

const potencias = [2.3, 3.45, 4.6, 5.75, 6.9];

export default function Comparador() {
  const { dias: n } = useSimulacion();
  const sugerido = useMemo(() => sugerirConsumo(proyeccionMes(generarDias(n)).kwhProyectado), [n]);
  const [manual, setManual] = useState<number | null>(null);
  const kwh = manual ?? sugerido; // sin ajuste manual, se usa tu consumo proyectado
  const { contrato, tarifa: tarifaActual } = useContrato();
  const [potenciaManual, setPotenciaManual] = useState<number | null>(null);
  const potencia = potenciaManual ?? contrato.potencia; // sin ajuste manual, se usa tu potencia contratada
  const resultados = tarifas
    .map((t) => ({ ...t, coste: costeMensual(t, kwh, potencia) }))
    .sort((a, b) => a.coste.total - b.coste.total);
  const actual = costeMensual(tarifaActual, kwh, potencia).total;
  const grafico = resultados.map((r) => ({ nombre: r.nombre, energia: +r.coste.energia.toFixed(2), potencia: +r.coste.potencia.toFixed(2) }));

  return (
    <>
      <h1 className="text-3xl font-bold">Comparador de tarifas</h1>
      <p className="text-sm text-slate-600">Calcula cuánto pagarías con cada tarifa. Los deslizadores son solo una simulación: no contratas kWh, solo eliges el plan y la potencia.</p>
      <Card className="grid gap-4 md:grid-cols-2">
        <label className="font-semibold">Consumo mensual a simular: {kwh} kWh
          <input type="range" min={50} max={800} step={10} value={kwh} onChange={(e) => setManual(Number(e.target.value))} className="mt-3 w-full accent-bosque" />
          {manual === null
            ? <span className="mt-1 block text-xs font-normal">Calculado con tu consumo proyectado del mes.</span>
            : <button type="button" onClick={() => setManual(null)} className="mt-1 text-xs font-normal underline">Usar mi consumo proyectado ({sugerido} kWh)</button>}
        </label>
        <label className="font-semibold">Potencia (kW)
          <select value={potencia} onChange={(e) => setPotenciaManual(Number(e.target.value))} className="mt-2 block w-full rounded-lg border p-2">
            {potencias.map((p) => <option key={p} value={p}>{numero(p)} kW{p === contrato.potencia ? " (la tuya)" : ""}</option>)}
          </select>
        </label>
      </Card>
      <div className="grid gap-4 md:grid-cols-3">
        {resultados.map((r, i) => {
          const ahorro = (actual - r.coste.total) * 12;
          return (
            <Card key={r.nombre} className={`flex flex-col ${i === 0 ? "ring-2 ring-lima" : ""}`}>
              <span className={`self-start rounded-full bg-lima px-2 py-1 text-xs font-semibold ${i === 0 ? "" : "invisible"}`}>Más económica</span>
              <h2 className="mt-2 font-semibold">{r.nombre} · {r.nombre === r.tipo ? "Variable" : r.tipo}{r.nombre === tarifaActual.nombre ? " · tu tarifa" : ""}</h2>
              <p className="text-2xl font-bold">{euros(r.coste.total)}<span className="text-sm font-normal"> /mes</span></p>
              <p className="text-sm">Energía {euros(r.coste.energia)} + potencia {euros(r.coste.potencia)}</p>
              <p className="my-2 text-sm">{r.descripcion}</p>
              <p className="mt-auto pt-2 text-sm font-semibold">{ahorro >= 0 ? "Ahorro" : "Sobrecoste"} anual: {euros(Math.abs(ahorro))}</p>
              {r.nombre === contrato.tarifa && potencia === contrato.potencia
                ? <p className="mt-3 rounded-lg border px-4 py-2 text-center text-sm">Es tu contrato actual</p>
                : <Link href={{ pathname: "/contratar", query: { tarifa: r.nombre, kwh, potencia } }}
                    className="mt-3 block rounded-lg bg-bosque px-4 py-2 text-center text-sm text-white">Contratar {r.nombre}</Link>}
            </Card>
          );
        })}
      </div>
      <Card>
        <h2 className="mb-3 font-semibold">Desglose mensual</h2>
        <ConsumoChart data={grafico} x="nombre" unidad="euros" series={[{ key: "energia", nombre: "Energía (€)", color: "#1fcbb8" }, { key: "potencia", nombre: "Potencia (€)", color: "#0b1417" }]} />
      </Card>
      <Glosario />
      <p className="text-sm">Precios de demostración, no son tarifas reales de mercado. Sin impuestos. El ahorro se compara con tu tarifa actual ({tarifaActual.nombre}).</p>
    </>
  );
}
