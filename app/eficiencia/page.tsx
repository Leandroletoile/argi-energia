"use client";
import { useState } from "react";
import { Leaf, PiggyBank, TriangleAlert } from "lucide-react";
import StatCard from "@/components/StatCard";
import TarjetaRecomendacion from "@/components/TarjetaRecomendacion";
import { Card } from "@/components/ui/Card";
import { diasInusuales, euros, numero } from "@/lib/calculos";
import { kwhDelMes } from "@/lib/consumo";
import { co2Evitado, objetivoAhorro } from "@/lib/eficiencia";
import { mesAnterior } from "@/lib/fechas";
import { diasDelMesEnCurso, nombreMes, proyeccionMes, repartoDelMes } from "@/lib/resumen";
import { precioMedio } from "@/lib/tarifas";
import { consejos as consejosSimulados } from "@/lib/simulacion";
import { useEscenario } from "@/lib/useEscenario";

export default function Eficiencia() {
  const [objetivo, setObjetivo] = useState(10);
  const { dias, serie, tarifa, recs } = useEscenario();
  const actual = serie[serie.length - 1];
  const prev = mesAnterior(actual.anio, actual.mes);
  const mes = nombreMes(dias[dias.length - 1].fecha);
  const nombrePrev = nombreMes(`${prev.anio}-${String(prev.mes).padStart(2, "0")}-01`);
  const proyectado = proyeccionMes(dias).kwhProyectado;
  const reparto = repartoDelMes(dias);
  const anterior = Math.round(kwhDelMes(serie, prev.anio, prev.mes)?.kwh ?? 0);
  const { meta, ahorro, cumplimiento, cumplido, exceso } = objetivoAhorro(proyectado, anterior, objetivo);
  const inusuales = diasInusuales(diasDelMesEnCurso(dias).map((d) => ({ dia: d.fecha, kwh: d.kwh }))).length;
  return (
    <>
      <h1 className="text-3xl font-bold">Eficiencia</h1>
      <p className="text-sm text-slate-600">Recomendaciones calculadas con tu contador simulado, tu contrato y los precios de ejemplo. Cada una indica qué ocurre, qué hacer, cuánto se ahorra y con qué supuestos.</p>
      <section aria-labelledby="recs" className="space-y-3">
        <h2 id="recs" className="font-semibold">Recomendaciones para ti</h2>
        {recs.map((r) => <TarjetaRecomendacion key={r.id} r={r} />)}
      </section>
      <Card>
        <h2 className="mb-2 font-semibold">Tu objetivo de ahorro</h2>
        <label className="font-semibold">Objetivo: {objetivo} % menos que en {nombrePrev}
          <input type="range" min={0} max={30} value={objetivo} onChange={(e) => setObjetivo(Number(e.target.value))} className="mt-3 w-full accent-bosque" />
        </label>
        <p className="mt-3">Meta: {numero(meta)} kWh · Proyección de {mes}: {numero(proyectado)} kWh</p>
        <progress value={cumplimiento} max={100} aria-label="Cumplimiento del objetivo" className="w-full accent-lima" />
        <p>{cumplido ? "Objetivo cumplido" : `Te sobran ${numero(exceso)} kWh para cumplirlo`}</p>
        <p className="mt-1 text-xs">La meta se calcula sobre el consumo de {nombrePrev} ({numero(anterior)} kWh) y la proyección usa tu contador simulado.</p>
      </Card>
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Ahorro si cumples" valor={`${numero(ahorro)} kWh`} detalle={euros(ahorro * precioMedio(tarifa, reparto))} Icon={PiggyBank} />
        <StatCard label="CO₂ evitado (estimado)" valor={`${numero(co2Evitado(ahorro))} kg`} detalle="Factor supuesto" Icon={Leaf} />
        <StatCard label="Días inusuales" valor={String(inusuales)} detalle={`En ${mes}, según tu contador`} Icon={TriangleAlert} />
      </div>
      <Card>
        <h2 className="mb-2 font-semibold">Lo que dice tu contador</h2>
        <ul className="list-disc space-y-2 pl-5">{consejosSimulados(dias).map((c) => <li key={c.texto}>{c.texto}</li>)}</ul>
        <p className="mt-3 text-sm">Consejo general: desconecta los equipos en espera durante la noche.</p>
      </Card>
    </>
  );
}
