"use client";
import { useState } from "react";
import { Leaf, PiggyBank, TriangleAlert } from "lucide-react";
import StatCard from "@/components/StatCard";
import { Card } from "@/components/ui/Card";
import { consumo, diario, franjas, tarifas } from "@/lib/data";
import { diasInusuales, euros } from "@/lib/calculos";

const KG_CO2_POR_KWH = 0.2; // factor supuesto para la demostración

export default function Eficiencia() {
  const [objetivo, setObjetivo] = useState(10);
  const actual = consumo[consumo.length - 1].kwh;
  const anterior = consumo[consumo.length - 2].kwh;
  const meta = Math.round(anterior * (1 - objetivo / 100));
  const ahorro = Math.round(anterior * objetivo / 100);
  const cumplimiento = Math.min(100, Math.round((meta / actual) * 100));
  const punta = franjas[0].porcentaje;
  const consejos = [
    punta > 25 ? `El ${punta} % de tu consumo es en punta: traslada electrodomésticos a valle.` : "Buen reparto horario.",
    actual > anterior ? "Has consumido más que el mes anterior: revisa calefacción y termo." : "Has reducido tu consumo, mantén tus hábitos.",
    "Desconecta los equipos en espera durante la noche.",
  ];
  return (
    <>
      <h1 className="text-3xl font-bold">Eficiencia energética</h1>
      <Card>
        <label className="font-semibold">Objetivo de ahorro: {objetivo} %
          <input type="range" min={0} max={30} value={objetivo} onChange={(e) => setObjetivo(Number(e.target.value))} className="mt-3 w-full accent-bosque" />
        </label>
        <p className="mt-3">Meta: {meta} kWh · Noviembre: {actual} kWh</p>
        <progress value={cumplimiento} max={100} aria-label="Cumplimiento del objetivo" className="w-full accent-lima" />
        <p>{actual <= meta ? "Objetivo cumplido" : `Te sobran ${actual - meta} kWh para cumplirlo`}</p>
      </Card>
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Ahorro si cumples" valor={`${ahorro} kWh`} detalle={euros(ahorro * tarifas[0].precioKwh)} Icon={PiggyBank} />
        <StatCard label="CO₂ evitado (estimado)" valor={`${(ahorro * KG_CO2_POR_KWH).toFixed(1)} kg`} detalle="Factor supuesto" Icon={Leaf} />
        <StatCard label="Días inusuales" valor={String(diasInusuales(diario).length)} detalle="Noviembre" Icon={TriangleAlert} />
      </div>
      <Card>
        <h2 className="mb-2 font-semibold">Consejos para ti</h2>
        <ul className="list-disc space-y-2 pl-5">{consejos.map((c) => <li key={c}>{c}</li>)}</ul>
      </Card>
    </>
  );
}
