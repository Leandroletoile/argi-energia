"use client";
import { useMemo, useState } from "react";
import { Leaf, PiggyBank, TriangleAlert } from "lucide-react";
import StatCard from "@/components/StatCard";
import { Card } from "@/components/ui/Card";
import { consumo, tarifas } from "@/lib/data";
import { diasInusuales, euros, numero } from "@/lib/calculos";
import { consejosPotencia } from "@/lib/potencia";
import { co2Evitado, objetivoAhorro } from "@/lib/eficiencia";
import { consejosTarifa, diasDelMesEnCurso, nombreMes, proyeccionMes, repartoDelMes } from "@/lib/resumen";
import { ahorroPorKwhMovido, precioMedio } from "@/lib/tarifas";
import { consejos as consejosSimulados, generarDias } from "@/lib/simulacion";
import { useContrato } from "@/lib/useContrato";
import { useSimulacion } from "@/lib/useSimulacion";

export default function Eficiencia() {
  const [objetivo, setObjetivo] = useState(10);
  const { dias: n } = useSimulacion();
  const { contrato, tarifa } = useContrato();
  const dias = useMemo(() => generarDias(n), [n]);
  const mes = nombreMes(dias[dias.length - 1].fecha);
  const proyectado = proyeccionMes(dias).kwhProyectado;
  const reparto = repartoDelMes(dias);
  const anterior = consumo[consumo.length - 1].kwh; // noviembre, mes cerrado
  const { meta, ahorro, cumplimiento, cumplido, exceso } = objetivoAhorro(proyectado, anterior, objetivo);
  const inusuales = diasInusuales(diasDelMesEnCurso(dias).map((d) => ({ dia: d.fecha, kwh: d.kwh }))).length;
  const consejos = [
    ...consejosSimulados(dias).map((c) => c.texto),
    ...consejosPotencia(dias, contrato.potencia, tarifa.precioKwDia).map((c) => c.texto),
    ...consejosTarifa(proyectado, tarifas, contrato.potencia, tarifa.nombre, reparto).map((c) => c.texto),
    ...(ahorroPorKwhMovido(tarifa) > 0 ? [`Con tu tarifa ${tarifa.nombre}, cada kWh que pases de punta a valle (por ejemplo, lavadora de noche) te ahorra ${ahorroPorKwhMovido(tarifa).toLocaleString("es-ES")} €.`] : []),
    proyectado > anterior ? "Vas a consumir más que el mes anterior: revisa calefacción y termo." : "Vas a consumir menos que el mes anterior, mantén tus hábitos.",
    "Desconecta los equipos en espera durante la noche.",
  ];
  return (
    <>
      <h1 className="text-3xl font-bold">Eficiencia energética</h1>
      <p className="text-sm text-slate-600">Fíjate un objetivo de ahorro y mira consejos según cómo consume tu contador simulado.</p>
      <Card>
        <label className="font-semibold">Objetivo de ahorro: {objetivo} %
          <input type="range" min={0} max={30} value={objetivo} onChange={(e) => setObjetivo(Number(e.target.value))} className="mt-3 w-full accent-bosque" />
        </label>
        <p className="mt-3">Meta: {numero(meta)} kWh · Proyección de {mes}: {numero(proyectado)} kWh</p>
        <progress value={cumplimiento} max={100} aria-label="Cumplimiento del objetivo" className="w-full accent-lima" />
        <p>{cumplido ? "Objetivo cumplido" : `Te sobran ${numero(exceso)} kWh para cumplirlo`}</p>
        <p className="mt-1 text-xs">La meta se calcula sobre el consumo de noviembre y la proyección usa tu contador simulado.</p>
      </Card>
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Ahorro si cumples" valor={`${numero(ahorro)} kWh`} detalle={euros(ahorro * precioMedio(tarifa, reparto))} Icon={PiggyBank} />
        <StatCard label="CO₂ evitado (estimado)" valor={`${numero(co2Evitado(ahorro))} kg`} detalle="Factor supuesto" Icon={Leaf} />
        <StatCard label="Días inusuales" valor={String(inusuales)} detalle={`En ${mes}, según tu contador`} Icon={TriangleAlert} />
      </div>
      <Card>
        <h2 className="mb-2 font-semibold">Consejos para ti</h2>
        <ul className="list-disc space-y-2 pl-5">{consejos.map((c) => <li key={c}>{c}</li>)}</ul>
      </Card>
    </>
  );
}
