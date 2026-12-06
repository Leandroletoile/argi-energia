"use client";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { Activity, Euro, Zap } from "lucide-react";
import ConsumoChart from "@/components/ConsumoChart";
import StatCard from "@/components/StatCard";
import { Card } from "@/components/ui/Card";
import { MAX } from "@/lib/texto";
import { diario, suministro, tarifas } from "@/lib/data";
import { euros, numero } from "@/lib/calculos";
import { LECTURA_INICIAL, Lectura, compararLectura, leerLecturas, picoDesdeDiario, recomendarPotencia, validarAutolectura } from "@/lib/lecturas";
import { consejos, costeEnergia, fechaCorta, generarDias, lecturasAcumuladas, mediaDiaria, resumenFranjas } from "@/lib/simulacion";
import { useSimulacion } from "@/lib/useSimulacion";

const CLAVE = "argi-lecturas";
const colorFranja = { Punta: "#0b1417", Llano: "#5b7b80", Valle: "#1fcbb8" } as const;
const estiloAviso = { alerta: "border-red-200 bg-red-50 text-red-900", aviso: "border-amber-200 bg-amber-50 text-amber-900", ok: "border-emerald-200 bg-emerald-50 text-emerald-900" } as const;

export default function Lecturas() {
  const { dias: n, avanzar, reiniciar, llegoAlMaximo } = useSimulacion();
  const [enviadas, setEnviadas] = useState<Lectura[]>([]);
  const [texto, setTexto] = useState("");
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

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

  const pico = picoDesdeDiario(Math.max(...diario.map((d) => d.kwh)));
  const recomendada = recomendarPotencia(pico);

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
      <h1 className="text-3xl font-bold">Contador y lecturas</h1>
      <p className="text-sm">Simulación con datos ficticios: nada se envía ni se mide de verdad.</p>

      <Card>
        <h2 className="font-semibold">Tu contador</h2>
        <p className="mt-1">Contador inteligente · lectura automática diaria</p>
        <p className="mt-2 text-3xl font-bold">{numero(ultimaLectura.valor)} <span className="text-base font-normal">kWh</span></p>
        <p className="text-sm text-slate-600">Última lectura recibida: {fechaCorta(ultimaLectura.fecha)}, 23:59</p>
      </Card>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Último día" valor={`${numero(ultimoDia.kwh)} kWh`} detalle={fechaCorta(ultimoDia.fecha)} Icon={Zap} />
        <StatCard label="Media diaria (7 días)" valor={`${numero(mediaDiaria(dias))} kWh`} Icon={Activity} />
        <StatCard label="Energía desde el 1 de diciembre" valor={euros(costeEnergia(dias, tarifas[0].precioKwh))} detalle="Solo energía, sin impuestos" Icon={Euro} />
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
        <p className="text-xs">Franjas: punta de 10 a 14 h y de 18 a 22 h, valle de 0 a 8 h y fines de semana. No se tienen en cuenta los festivos.</p>
      </Card>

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

      <Card>
        <h2 className="mb-2 font-semibold">Recomendador de potencia</h2>
        <p>Tu día de mayor consumo en noviembre fue de {Math.max(...diario.map((d) => d.kwh))} kWh. Suponiendo que se concentra en 6 horas, el pico sería de unos {numero(pico)} kW.</p>
        <p className="mt-2 text-xl font-bold">Potencia recomendada: {numero(recomendada)} kW</p>
        <p className="text-sm">{recomendada < suministro.potencia ? `Tienes contratados ${numero(suministro.potencia)} kW: podrías bajar y ahorrar en el término de potencia.` : recomendada > suministro.potencia ? `Tienes contratados ${numero(suministro.potencia)} kW: podrías quedarte corto.` : "Tu potencia contratada es adecuada."}</p>
        <p className="mt-2 text-xs">Estimación simplificada con datos de demostración; no sustituye un estudio real.</p>
      </Card>
    </>
  );
}
