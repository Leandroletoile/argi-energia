"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import ConsumoChart from "@/components/ConsumoChart";
import Glosario from "@/components/Glosario";
import { Card } from "@/components/ui/Card";
import { Tarifa, tarifas } from "@/lib/data";
import { calcularFactura, euros, numero } from "@/lib/calculos";
import { sugerirConsumo } from "@/lib/eficiencia";
import { consejosTarifa, proyeccionMes, repartoDelMes } from "@/lib/resumen";
import { generarDias } from "@/lib/simulacion";
import { precioMedio } from "@/lib/tarifas";
import { useContrato } from "@/lib/useContrato";
import { useSimulacion } from "@/lib/useSimulacion";

const potencias = [2.3, 3.45, 4.6, 5.75, 6.9];
const estiloAviso = { aviso: "border-amber-200 bg-amber-50 text-amber-900", ok: "border-emerald-200 bg-emerald-50 text-emerald-900", alerta: "border-red-200 bg-red-50 text-red-900" } as const;
const precio = (n: number) => n.toLocaleString("es-ES", { minimumFractionDigits: 3, maximumFractionDigits: 3 });
const porcentaje = (n: number) => Math.round(n * 100);

function textoPrecio(t: Tarifa) {
  if (t.franjas) return `Punta ${precio(t.franjas.punta)} · Llano ${precio(t.franjas.llano)} · Valle ${precio(t.franjas.valle)} €/kWh`;
  if (t.rango) return `Media supuesta ${precio(t.precioKwh)} €/kWh (puede variar entre ${precio(t.rango.min)} y ${precio(t.rango.max)})`;
  return `${precio(t.precioKwh)} €/kWh todo el día`;
}

export default function Comparador() {
  const { dias: n } = useSimulacion();
  const dias = useMemo(() => generarDias(n), [n]);
  const sugerido = useMemo(() => sugerirConsumo(proyeccionMes(dias).kwhProyectado), [dias]);
  const reparto = useMemo(() => repartoDelMes(dias), [dias]);
  const [manual, setManual] = useState<number | null>(null);
  const kwh = manual ?? sugerido; // sin ajuste manual, se usa tu consumo proyectado
  const { contrato, tarifa: tarifaActual } = useContrato();
  const [potenciaManual, setPotenciaManual] = useState<number | null>(null);
  const potencia = potenciaManual ?? contrato.potencia; // sin ajuste manual, se usa tu potencia contratada

  // Todos los importes salen de la factura completa (con impuestos de ejemplo), igual que en Inicio y Facturas
  const resultados = tarifas
    .map((t) => {
      const f = calcularFactura(t, kwh, potencia, reparto);
      const rangoCoste = t.rango ? [calcularFactura({ ...t, precioKwh: t.rango.min }, kwh, potencia, reparto).total, calcularFactura({ ...t, precioKwh: t.rango.max }, kwh, potencia, reparto).total] : null;
      return { ...t, f, rangoCoste, impuestos: Math.round((f.total - f.energia - f.potencia) * 100) / 100 };
    })
    .sort((a, b) => a.f.total - b.f.total);
  const actual = calcularFactura(tarifaActual, kwh, potencia, reparto).total;
  const grafico = resultados.map((r) => ({ nombre: r.nombre, energia: r.f.energia, potencia: r.f.potencia, impuestos: r.impuestos }));
  const consejo = consejosTarifa(kwh, tarifas, potencia, tarifaActual.nombre, reparto)[0];

  return (
    <>
      <h1 className="text-3xl font-bold">Comparador de tarifas</h1>
      <p className="text-sm text-slate-600">Calcula cuánto pagarías con cada tarifa, con tu consumo y tu reparto horario reales. Los deslizadores son solo una simulación: no contratas kWh, solo eliges el plan y la potencia.</p>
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
        <p className="text-sm md:col-span-2">
          Tu reparto horario según el contador: <strong>{porcentaje(reparto.punta)} % punta · {porcentaje(reparto.llano)} % llano · {porcentaje(reparto.valle)} % valle</strong>.
          {" "}Solo influye en las tarifas por franjas. <Link href="/lecturas" className="underline">Ver mi contador</Link>
        </p>
      </Card>
      <p role="status" className={`rounded-xl border p-3 text-sm ${estiloAviso[consejo.nivel]}`}>{consejo.texto}</p>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {resultados.map((r, i) => {
          const ahorro = (actual - r.f.total) * 12;
          const esMia = r.nombre === tarifaActual.nombre;
          return (
            <Card key={r.nombre} className={`flex flex-col ${i === 0 ? "ring-2 ring-lima" : ""}`}>
              <div className="flex min-h-7 flex-wrap gap-2">
                {i === 0 && <span className="rounded-full bg-lima px-2 py-1 text-xs font-semibold">Más económica</span>}
                {esMia && <span className="rounded-full bg-bosque px-2 py-1 text-xs font-semibold text-white">Tu tarifa</span>}
              </div>
              <h2 className="mt-2 text-lg font-semibold">{r.nombre}</h2>
              <p className="text-xs uppercase tracking-wide text-slate-600">{r.tipo === "Fija" ? "Precio fijo" : r.tipo === "Variable" ? "Precio variable" : "Precio por franjas"}</p>
              <p className="mt-2 text-2xl font-bold">{euros(r.f.total)}<span className="text-sm font-normal"> /mes</span></p>
              <p className="text-xs">con impuestos de ejemplo</p>
              {r.rangoCoste && <p className="mt-1 text-xs">Podría salir entre {euros(r.rangoCoste[0])} y {euros(r.rangoCoste[1])} según el mercado.</p>}
              <p className="mt-2 text-sm">Energía {euros(r.f.energia)} · Potencia {euros(r.f.potencia)} · Impuestos y alquiler {euros(r.impuestos)}</p>
              <p className="mt-2 text-sm font-semibold">{textoPrecio(r)}</p>
              {r.franjas && <p className="text-sm">Con tu reparto pagas de media {precio(precioMedio(r, reparto))} €/kWh.</p>}
              <p className="my-2 text-sm">{r.descripcion}</p>
              <p className="text-sm"><strong>Ideal si</strong> {r.idealSi}</p>
              <p className="mt-auto pt-3 text-sm font-semibold">{esMia ? "Es tu tarifa actual" : `${ahorro >= 0 ? "Ahorro" : "Sobrecoste"} anual: ${euros(Math.abs(ahorro))}`}</p>
              {esMia && potencia === contrato.potencia
                ? <p className="mt-3 rounded-lg border px-4 py-2 text-center text-sm">Es tu contrato actual</p>
                : <Link href={{ pathname: "/contratar", query: { tarifa: r.nombre, kwh, potencia } }}
                    className="mt-3 block rounded-lg bg-bosque px-4 py-2 text-center text-sm text-white">Contratar {r.nombre}</Link>}
            </Card>
          );
        })}
      </div>
      <Card>
        <h2 className="mb-3 font-semibold">Desglose mensual</h2>
        <ConsumoChart data={grafico} x="nombre" unidad="euros" series={[
          { key: "energia", nombre: "Energía (€)", color: "#1fcbb8" },
          { key: "potencia", nombre: "Potencia (€)", color: "#0b1417" },
          { key: "impuestos", nombre: "Impuestos y alquiler (€)", color: "#9fb3b6" },
        ]} />
      </Card>
      <Glosario />
      <p className="text-sm">Precios e impuestos de demostración, no son tarifas reales de mercado. El ahorro anual es el de este mes multiplicado por 12 y se compara con tu tarifa actual ({tarifaActual.nombre}).</p>
    </>
  );
}
