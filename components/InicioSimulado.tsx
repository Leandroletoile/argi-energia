"use client";
import Link from "next/link";
import { CalendarDays, Euro, PiggyBank, PlugZap, TriangleAlert, Zap } from "lucide-react";
import ConsumoChart from "@/components/ConsumoChart";
import StatCard from "@/components/StatCard";
import TarjetaRecomendacion from "@/components/TarjetaRecomendacion";
import { Card } from "@/components/ui/Card";
import { tarifas } from "@/lib/data";
import { euros, numero } from "@/lib/calculos";
import { comparativaMensual } from "@/lib/consumo";
import { fechaLarga, periodoTexto } from "@/lib/fechas";
import { proximaEmision } from "@/lib/facturacion";
import { consejosPotencia, potenciaMaxima } from "@/lib/potencia";
import { diasDelMesEnCurso, estimacion, nombreMes, proyeccionMes, repartoDelMes, variacionMensual } from "@/lib/resumen";
import { consejos } from "@/lib/simulacion";
import { useEscenario } from "@/lib/useEscenario";
import { useFacturas } from "@/lib/useFacturas";

/** La tarjeta principal: la factura que se emitirá, cómo va el mes y cuánto sube o baja. */
export function PanelFactura() {
  const { dias, serie, contrato, hoy } = useEscenario();
  const { lista } = useFacturas();
  const p = proyeccionMes(dias);
  const mes = diasDelMesEnCurso(dias);
  const e = estimacion(p.kwhProyectado, tarifas, contrato.potencia, contrato.tarifa, repartoDelMes(dias), p.diasDelMes);
  const v = variacionMensual(serie);
  const ultima = lista[0];
  const dif = ultima ? Math.round((e.estimado - ultima.importe) * 100) / 100 : null;
  const avance = Math.round((p.diasTranscurridos / p.diasDelMes) * 100);
  return (
    <Card className="lg:col-span-2">
      <h2 className="flex items-center gap-2 text-sm font-semibold"><Euro size={18} aria-hidden /> Factura estimada de {nombreMes(mes[0].fecha)}</h2>
      <p className="mt-2 text-4xl font-bold">{euros(e.estimado)}</p>
      <p className="text-sm">
        {dif === null ? "" : dif === 0 ? `Igual que la anterior (${euros(ultima.importe)}). ` : `${dif > 0 ? "▲" : "▼"} ${euros(Math.abs(dif))} ${dif > 0 ? "más" : "menos"} que la factura de ${ultima.mesNombre.toLowerCase()} (${euros(ultima.importe)}). `}
        Se emitirá el {fechaLarga(proximaEmision(hoy))}.
      </p>
      <div className="mt-3">
        <div className="flex justify-between text-xs"><span>{periodoTexto(mes[0].fecha, mes[mes.length - 1].fecha)}</span><span>{p.diasTranscurridos} de {p.diasDelMes} días</span></div>
        <progress value={avance} max={100} aria-label="Avance del mes" className="w-full accent-lima" />
      </div>
      <p className="mt-2 text-sm">
        Llevas {numero(p.kwhAcumulado)} kWh; al ritmo actual serán unos {numero(p.kwhProyectado)} kWh
        ({v.variacion >= 0 ? "▲" : "▼"} {Math.abs(v.variacion)} % de media diaria frente a {v.mesAnterior}).
      </p>
      <p className="mt-1 text-xs">{contrato.tarifa} · {numero(contrato.potencia)} kW · importes simulados, con precios e impuestos de ejemplo.</p>
    </Card>
  );
}

export function TarjetasSecundarias() {
  const { dias, contrato, tarifa, pendiente, hoy, recs } = useEscenario();
  const maximo = potenciaMaxima(diasDelMesEnCurso(dias));
  const p = proyeccionMes(dias);
  const e = estimacion(p.kwhProyectado, tarifas, contrato.potencia, contrato.tarifa, repartoDelMes(dias), p.diasDelMes);
  const ahorros = recs.filter((r) => r.ahorroMensual !== null).reduce((m, r) => Math.max(m, r.ahorroMensual ?? 0), 0);
  return (
    <>
      <StatCard label={`Consumo en ${nombreMes(dias[dias.length - 1].fecha)}`} valor={`${numero(p.kwhAcumulado)} kWh`}
        detalle={`${p.diasTranscurridos} ${p.diasTranscurridos === 1 ? "día" : "días"} simulados`} Icon={Zap} />
      <StatCard label="Potencia contratada" valor={`${numero(contrato.potencia)} kW`}
        detalle={pendiente ? `Cambio a ${numero(pendiente.potencia)} kW el ${fechaLarga(pendiente.efectiva)}` : maximo ? `Tu mayor uso a la vez: ${numero(maximo.kw)} kW` : tarifa.nombre} Icon={PlugZap} />
      <StatCard label="Mayor ahorro posible" valor={euros(ahorros || e.ahorro)} detalle="Al mes, según las recomendaciones (simulado)" Icon={PiggyBank} />
      <StatCard label="Próxima facturación" valor={fechaLarga(proximaEmision(hoy))} Icon={CalendarDays} />
    </>
  );
}

export function RecomendacionesInicio() {
  const { recs } = useEscenario();
  return (
    <Card>
      <h2 className="mb-3 font-semibold">Recomendaciones para ti</h2>
      <div className="space-y-3">{recs.slice(0, 2).map((r) => <TarjetaRecomendacion key={r.id} r={r} compacta />)}</div>
      <Link href="/eficiencia" className="mt-3 inline-block underline">Ver todas con sus supuestos</Link>
    </Card>
  );
}

export function EvolucionInicio() {
  const { serie } = useEscenario();
  const datos = comparativaMensual(serie, 12);
  const parcial = serie[serie.length - 1];
  return (
    <Card>
      <h2 className="mb-1 font-semibold">Evolución del consumo</h2>
      <p className="mb-3 text-sm">Los últimos 12 meses, junto al mismo mes del año anterior.</p>
      <ConsumoChart data={datos} x="mes" titulo="Consumo mensual" tipo="linea"
        series={[{ key: "anterior", nombre: "Año anterior", color: "#9fb3b6" }, { key: "actual", nombre: "Último año", color: "#0f766e" }]} />
      {!parcial.completo && <p className="mt-2 text-xs">* Mes en curso: solo cuenta los {parcial.dias} {parcial.dias === 1 ? "día simulado" : "días simulados"}.</p>}
    </Card>
  );
}

export function AlertasInicio() {
  const { dias, contrato, tarifa } = useEscenario();
  const alertas = [...consejos(dias), ...consejosPotencia(dias, contrato.potencia, tarifa.precioKwDia)].filter((c) => c.nivel === "alerta");
  return (
    <Card>
      <h2 className="flex items-center gap-2 font-semibold"><TriangleAlert size={18} aria-hidden /> Alertas</h2>
      {alertas.length
        ? <ul className="mt-2 space-y-2">{alertas.map((a) => <li key={a.texto}>{a.texto}</li>)}</ul>
        : <p className="mt-2">Sin consumos inusuales en los últimos días.</p>}
      <Link href="/lecturas" className="mt-2 inline-block underline">Ver mi contador</Link>
    </Card>
  );
}
