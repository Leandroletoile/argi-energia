"use client";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { Activity, Euro, Gauge, PlugZap, Zap } from "lucide-react";
import ConsumoChart from "@/components/ConsumoChart";
import StatCard from "@/components/StatCard";
import Glosario from "@/components/Glosario";
import { Card } from "@/components/ui/Card";
import { COSTE_POR_KW, costeTotal, crearSolicitud, estadoSolicitud } from "@/lib/contrato";
import { tarifas } from "@/lib/data";
import { fechaLarga } from "@/lib/fechas";
import { MAX } from "@/lib/texto";
import { calcularFactura, euros, numero } from "@/lib/calculos";
import { LECTURA_INICIAL, Lectura, compararLectura, leerLecturas, potenciasDisponibles, validarAutolectura } from "@/lib/lecturas";
import { consejosPotencia, diasSobrePotencia, picos, potenciaMaxima, recomendacionPotencia } from "@/lib/potencia";
import { proyeccionMes, repartoDelMes } from "@/lib/resumen";
import { ahorroPorKwhMovido, costeEnergiaDias, precioMedio } from "@/lib/tarifas";
import { consejos, fechaCorta, generarDias, lecturasAcumuladas, mediaDiaria, resumenFranjas } from "@/lib/simulacion";
import { useContrato } from "@/lib/useContrato";
import { useSimulacion } from "@/lib/useSimulacion";

const CLAVE = "argi-lecturas";
const colorFranja = { Punta: "#0b1417", Llano: "#5b7b80", Valle: "#1fcbb8" } as const;
const estiloAviso = { alerta: "border-red-200 bg-red-50 text-red-900", aviso: "border-amber-200 bg-amber-50 text-amber-900", ok: "border-emerald-200 bg-emerald-50 text-emerald-900" } as const;

export default function Lecturas() {
  const { dias: n, avanzar, reiniciar, llegoAlMaximo } = useSimulacion();
  const { contrato, tarifa, pendiente, solicitudes, todas, hoy, solicitar } = useContrato();
  const [tab, setTab] = useState<"contador" | "potencia" | "lectura">("contador");
  const [elegida, setElegida] = useState<number | null>(null);
  const [cambio, setCambio] = useState("");
  const [enviadas, setEnviadas] = useState<Lectura[]>([]);
  const [texto, setTexto] = useState("");
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    if (window.location.hash === "#potencia") setTab("potencia");
  }, []);

  useEffect(() => {
    try { setEnviadas(leerLecturas(localStorage.getItem(CLAVE) ?? "[]")); } catch { /* sin almacenamiento */ }
  }, []);

  const dias = useMemo(() => generarDias(n), [n]);
  const lecturas = useMemo(() => lecturasAcumuladas(dias, LECTURA_INICIAL.valor), [dias]);
  const franjas = useMemo(() => resumenFranjas(dias), [dias]);
  const avisos = useMemo(() => consejos(dias), [dias]);
  const ultimoDia = dias[dias.length - 1];
  const ultimaLectura = lecturas[lecturas.length - 1];
  const porHora = useMemo(() => ultimoDia.horas.map((kwh, h) => ({ hora: `${String(h).padStart(2, "0")}h`, kwh })), [ultimoDia]);
  const ultimosDias = useMemo(() => dias.slice(-14).map((d) => ({ dia: `${Number(d.fecha.slice(8))}/${d.fecha.slice(5, 7)}`, kwh: d.kwh })), [dias]);

  const picosDias = useMemo(() => picos(dias), [dias]);
  const ultimoPico = picosDias[picosDias.length - 1];
  const maximo = useMemo(() => potenciaMaxima(dias), [dias]);
  const rec = useMemo(() => recomendacionPotencia(dias), [dias]);
  const alertasPotencia = useMemo(() => consejosPotencia(dias, contrato.potencia, tarifa.precioKwDia), [dias, contrato.potencia, tarifa.precioKwDia]);
  const picosGrafico = useMemo(() => picosDias.slice(-14).map((p) => ({ dia: `${Number(p.fecha.slice(8))}/${p.fecha.slice(5, 7)}`, kw: p.kw })), [picosDias]);
  const kwhMes = proyeccionMes(dias).kwhProyectado;
  const reparto = useMemo(() => repartoDelMes(dias), [dias]);
  const destino = elegida ?? rec.recomendada;
  const diasMes = proyeccionMes(dias).diasDelMes;
  const facturaActual = calcularFactura(tarifa, kwhMes, contrato.potencia, reparto, diasMes).total;
  const facturaDestino = calcularFactura(tarifa, kwhMes, destino, reparto, diasMes).total;
  const vista = destino === contrato.potencia ? null : crearSolicitud({ solicitudes: todas, hoy, destino: { tarifa: contrato.tarifa, potencia: destino }, condiciones: tarifas });
  const excesosDestino = diasSobrePotencia(dias, destino).length;

  function solicitarCambio() {
    const r = solicitar({ tarifa: contrato.tarifa, potencia: destino });
    setCambio(r.ok
      ? `Solicitud ${r.solicitud.id} recibida. Se aplicará el ${fechaLarga(r.solicitud.efectiva)}; hasta entonces sigues con ${numero(contrato.potencia)} kW.`
      : r.error);
    if (r.ok) setElegida(null);
  }

  function enviar(e: FormEvent) {
    e.preventDefault();
    const fallo = validarAutolectura(texto, ultimaLectura.valor);
    setError(fallo);
    if (fallo) return setMensaje("");
    const valor = Number(texto.trim().replace(",", "."));
    const { diferencia, coincide } = compararLectura(valor, ultimaLectura.valor);
    const nuevas = [{ fecha: new Date().toISOString(), valor }, ...enviadas].slice(0, 50);
    setEnviadas(nuevas);
    try { localStorage.setItem(CLAVE, JSON.stringify(nuevas)); } catch { /* solo en memoria */ }
    setTexto("");
    setMensaje(coincide
      ? "Lectura registrada: coincide con la del contador."
      : `Lectura registrada: es ${numero(diferencia)} kWh superior a la última automática; se tendrá en cuenta en la próxima factura.`);
  }

  return (
    <>
      <h1 className="text-3xl font-bold">Contador y potencia</h1>
      <p className="text-sm">Simulación con datos ficticios: nada se envía ni se mide de verdad. Aquí ves cuánta energía (kWh) consumes y cuánta potencia (kW) llegas a usar a la vez.</p>
      <Glosario />

      <Card>
        <h2 className="font-semibold">Tu contador</h2>
        <p className="mt-1">Contador inteligente · lectura automática diaria</p>
        <p className="mt-2 text-3xl font-bold">{numero(ultimaLectura.valor)} <span className="text-base font-normal">kWh</span></p>
        <p className="text-sm text-slate-600">Última lectura recibida: {fechaCorta(ultimaLectura.fecha)}, 23:59</p>
      </Card>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Último día" valor={`${numero(ultimoDia.kwh)} kWh`} detalle={fechaCorta(ultimoDia.fecha)} Icon={Zap} />
        <StatCard label="Media diaria (7 días)" valor={`${numero(mediaDiaria(dias))} kWh`} Icon={Activity} />
        <StatCard label="Energía desde el 1 de diciembre" valor={euros(costeEnergiaDias(dias, tarifa))} detalle={`Solo energía, sin impuestos · ${tarifa.nombre}`} Icon={Euro} />
      </div>

      <Card>
        <h2 className="mb-1 font-semibold">Simulador</h2>
        <p className="mb-3 text-sm">Avanza el tiempo para generar nuevas lecturas de tu contador. Día simulado {n}: {fechaCorta(ultimoDia.fecha)}.</p>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => avanzar(1)} disabled={llegoAlMaximo} className="rounded-lg bg-bosque px-4 py-2 text-white disabled:opacity-50">Simular 1 día</button>
          <button onClick={() => avanzar(7)} disabled={llegoAlMaximo} className="rounded-lg bg-bosque px-4 py-2 text-white disabled:opacity-50">Simular 7 días</button>
          <button onClick={reiniciar} className="rounded-lg border px-4 py-2">Reiniciar simulación</button>
        </div>
        <p role="status" className="mt-2 text-sm">{llegoAlMaximo ? "Llegaste al máximo de la simulación; reiníciala para empezar de nuevo." : ""}</p>
      </Card>

      <div role="group" aria-label="Secciones del contador" className="flex flex-wrap gap-2">
        {([["contador", "Contador"], ["potencia", "Potencia"], ["lectura", "Lectura manual"]] as const).map(([k, t]) => (
          <button key={k} aria-pressed={tab === k} onClick={() => setTab(k)}
            className={`rounded-full border border-bosque px-4 py-2 text-sm ${tab === k ? "bg-bosque text-white" : ""}`}>{t}</button>
        ))}
      </div>

      {tab === "contador" && <>
      <Card>
        <h2 className="mb-3 font-semibold">Consumo por hora ({fechaCorta(ultimoDia.fecha)})</h2>
        <ConsumoChart data={porHora} x="hora" series={[{ key: "kwh", nombre: "Consumo", color: "#1fcbb8" }]} />
      </Card>

      <Card>
        <h2 className="mb-3 font-semibold">Últimos 14 días</h2>
        <ConsumoChart data={ultimosDias} x="dia" series={[{ key: "kwh", nombre: "Consumo diario", color: "#1fcbb8" }]} />
      </Card>

      <Card>
        <h2 className="mb-3 font-semibold">Retroalimentación sobre tu consumo</h2>
        <ul className="space-y-2">
          {avisos.map((a) => <li key={a.texto} className={`rounded-xl border p-3 text-sm ${estiloAviso[a.nivel]}`}>{a.texto}</li>)}
        </ul>
        <h3 className="mb-2 mt-4 text-sm font-semibold">Reparto por franjas ({n} {n === 1 ? "día" : "días"})</h3>
        {franjas.map((f) => (
          <div key={f.nombre} className="mb-3">
            <div className="flex justify-between text-sm"><span>{f.nombre}</span><span>{f.porcentaje} % · {numero(f.kwh)} kWh</span></div>
            <div className="h-3 rounded-full bg-slate-100"><div className="h-3 rounded-full" style={{ width: `${f.porcentaje}%`, background: colorFranja[f.nombre] }} /></div>
          </div>
        ))}
        <p className="text-sm">Tu tarifa {tarifa.nombre}: pagas de media {numero(Math.round(precioMedio(tarifa, reparto) * 1000) / 1000)} €/kWh con este reparto.{ahorroPorKwhMovido(tarifa) > 0 && ` Cada kWh que pases de punta a valle te ahorra ${numero(ahorroPorKwhMovido(tarifa))} €.`}</p>
        <p className="text-xs">Franjas: punta de 10 a 14 h y de 18 a 22 h, valle de 0 a 8 h y fines de semana. No se tienen en cuenta los festivos.</p>
      </Card>

      </>}

      {tab === "lectura" && (
      <Card>
        <h2 className="mb-1 font-semibold">Corregir o confirmar mi lectura (opcional)</h2>
        <p className="mb-3 text-sm">Tu contador se lee solo. Si lo que marca no coincide con esta lectura, puedes enviar la tuya: {numero(ultimaLectura.valor)} kWh.</p>
        <form onSubmit={enviar} noValidate className="space-y-3">
          <div>
            <label htmlFor="lectura" className="block font-semibold">Lectura actual (kWh)</label>
            <input id="lectura" inputMode="decimal" maxLength={MAX.lectura} value={texto} aria-invalid={!!error} onChange={(e) => setTexto(e.target.value)} className="w-full max-w-xs rounded-lg border p-2" />
            {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          </div>
          <button className="rounded-lg bg-bosque px-4 py-2 text-white">Enviar lectura</button>
          <p role="status">{mensaje}</p>
        </form>
        {enviadas.length > 0 && (
          <ul className="mt-3 space-y-1 text-sm">
            {enviadas.slice(0, 5).map((l) => <li key={l.fecha}>{new Date(l.fecha).toLocaleDateString("es-ES")} · {numero(l.valor)} kWh</li>)}
          </ul>
        )}
      </Card>

      )}

      {tab === "potencia" && (
      <section id="potencia" className="space-y-4">
        <h2 className="text-2xl font-bold">Potencia</h2>
        <p className="text-sm">La potencia es lo que puedes usar a la vez, no lo que consumes. Se paga cada mes aunque no la uses entera: contratar de más es dinero tirado y de menos puede cortar la luz.</p>
        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard label="Potencia contratada" valor={`${numero(contrato.potencia)} kW`} detalle={`Tarifa ${contrato.tarifa}`} Icon={PlugZap} />
          <StatCard label="Pico del último día" valor={`${numero(ultimoPico.kw)} kW`} detalle={`El momento de más uso: a las ${String(ultimoPico.hora).padStart(2, "0")}:00 del ${fechaCorta(ultimoPico.fecha)}`} Icon={Gauge} />
          <StatCard label={`Pico máximo (${n} ${n === 1 ? "día" : "días"})`} valor={`${numero(maximo?.kw ?? 0)} kW`} detalle={maximo ? fechaCorta(maximo.fecha) : undefined} Icon={Gauge} />
        </div>

        <Card>
          <h3 className="mb-3 font-semibold">Potencia máxima diaria, últimos 14 días</h3>
          <ConsumoChart data={picosGrafico} x="dia" unidad="kW" referencia={{ y: contrato.potencia, nombre: `Contratada: ${numero(contrato.potencia)} kW` }}
            series={[{ key: "kw", nombre: "Pico del día (kW)", color: "#1fcbb8" }]} />
          <ul className="mt-3 space-y-2">
            {alertasPotencia.map((a) => <li key={a.texto} className={`rounded-xl border p-3 text-sm ${estiloAviso[a.nivel]}`}>{a.texto}</li>)}
          </ul>
        </Card>

        <Card>
          <h3 className="mb-2 font-semibold">Recomendador de potencia</h3>
          <p>Con tu contador simulado, tu pico más alto es de {numero(rec.picoKw)} kW. Con un margen del 15 %, la potencia recomendada es:</p>
          <p className="mt-2 text-xl font-bold">{numero(rec.recomendada)} kW</p>
          {!rec.fiable && <p className="text-sm">Llevas {rec.dias} {rec.dias === 1 ? "día" : "días"} de datos: la recomendación es provisional hasta reunir al menos 14.</p>}
          {pendiente ? (
            <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm" role="status">
              <p className="font-semibold">Tienes un cambio en curso: {pendiente.id}</p>
              <p>Estado: <strong>{estadoSolicitud(pendiente, hoy)}</strong> · de {numero(pendiente.desdePotencia)} a {numero(pendiente.potencia)} kW · se aplica el {fechaLarga(pendiente.efectiva)}.</p>
              {costeTotal(pendiente) > 0 && <p>Coste orientativo: {euros(costeTotal(pendiente))}.</p>}
              <p>Hasta esa fecha no puedes pedir otro cambio.</p>
            </div>
          ) : (
            <>
              <div className="mt-4 flex flex-wrap items-end gap-3">
                <label className="font-semibold">Potencia que quieres contratar
                  <select value={destino} onChange={(e) => { setElegida(Number(e.target.value)); setCambio(""); }} className="mt-1 block rounded-lg border p-2">
                    {potenciasDisponibles.map((p) => <option key={p} value={p}>{numero(p)} kW{p === rec.recomendada ? " (recomendada)" : ""}</option>)}
                  </select>
                </label>
                <button onClick={solicitarCambio} disabled={!vista || !vista.ok} className="rounded-lg bg-bosque px-4 py-2 text-white disabled:opacity-50">Solicitar cambio a {numero(destino)} kW</button>
              </div>
              {vista && vista.ok && (
                <p className="mt-3 text-sm">Se aplicaría el <strong>{fechaLarga(vista.solicitud.efectiva)}</strong> (unos 7 días). Coste orientativo: <strong>{euros(vista.solicitud.costePotencia)}</strong>{vista.solicitud.costePotencia > 0 ? ` (${COSTE_POR_KW} € por cada kW que subes, cifra de ejemplo)` : " (bajar la potencia no tiene coste en este ejemplo)"}.</p>
              )}
              {vista && !vista.ok && <p role="alert" className="mt-3 text-sm text-red-700">{vista.error}</p>}
            </>
          )}
          <p className="mt-3 text-sm">
            Factura estimada de este mes ({numero(kwhMes)} kWh): {euros(facturaActual)} con {numero(contrato.potencia)} kW
            {destino !== contrato.potencia && <> → <strong>{euros(facturaDestino)}</strong> con {numero(destino)} kW ({facturaDestino <= facturaActual ? `ahorras ${euros(facturaActual - facturaDestino)}` : `pagas ${euros(facturaDestino - facturaActual)} más`})</>}.
          </p>
          {excesosDestino > 0 && <p role="alert" className="mt-1 text-sm text-red-700">Con {numero(destino)} kW habrías superado tu potencia {excesosDestino} {excesosDestino === 1 ? "día" : "días"} de los simulados.</p>}
          <p role="status" className="mt-2 text-sm">{cambio}</p>
          <p className="mt-2 text-xs">Cambiar la potencia no cambia cuánta energía consumes: cambia la parte fija de tu factura y cuántos aparatos puedes encender a la vez. Simulación con datos de demostración: el pico se calcula a partir de tu consumo por hora y no sustituye un estudio real.</p>
        </Card>

        {solicitudes.length > 0 && (
          <Card>
            <h3 className="mb-2 font-semibold">Mis solicitudes de cambio</h3>
            <ul className="space-y-2 text-sm">
              {solicitudes.map((x) => (
                <li key={x.id} className="rounded-lg border p-3">
                  <strong>{x.id}</strong> · {estadoSolicitud(x, hoy)} · {x.desdeTarifa !== x.tarifa ? `${x.desdeTarifa} a ${x.tarifa}` : x.tarifa} · {numero(x.desdePotencia)} a {numero(x.potencia)} kW · efectiva {fechaLarga(x.efectiva)}
                </li>
              ))}
            </ul>
          </Card>
        )}
      </section>
      )}
    </>
  );
}
