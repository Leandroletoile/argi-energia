"use client";
import { FormEvent, useEffect, useState } from "react";
import { Card } from "@/components/ui/Card";
import { MAX } from "@/lib/texto";
import { diario, suministro } from "@/lib/data";
import { numero } from "@/lib/calculos";
import { LECTURA_INICIAL, Lectura, consumoDesde, leerLecturas, picoDesdeDiario, recomendarPotencia, validarLectura } from "@/lib/lecturas";

const CLAVE = "argi-lecturas";

export default function Lecturas() {
  const [enviadas, setEnviadas] = useState<Lectura[]>([]);
  const [texto, setTexto] = useState("");
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    try { setEnviadas(leerLecturas(localStorage.getItem(CLAVE) ?? "[]")); } catch { /* sin almacenamiento */ }
  }, []);

  const historial = [...enviadas, LECTURA_INICIAL];
  const ultima = historial[0];
  const pico = picoDesdeDiario(Math.max(...diario.map((d) => d.kwh)));
  const recomendada = recomendarPotencia(pico);

  function enviar(e: FormEvent) {
    e.preventDefault();
    const fallo = validarLectura(texto, ultima.valor);
    setError(fallo);
    if (fallo) return setMensaje("");
    const valor = Number(texto.trim().replace(",", "."));
    const nuevas = [{ fecha: new Date().toISOString(), valor }, ...enviadas];
    setEnviadas(nuevas);
    try { localStorage.setItem(CLAVE, JSON.stringify(nuevas)); } catch { /* solo en memoria */ }
    setTexto("");
    setMensaje(`Lectura registrada: ${numero(consumoDesde(ultima.valor, valor))} kWh desde la anterior.`);
  }

  return (
    <>
      <h1 className="text-3xl font-bold">Lectura y potencia</h1>
      <p className="text-sm">Simulación con datos ficticios: no se envía nada.</p>
      <Card>
        <h2 className="mb-3 font-semibold">Enviar lectura del contador</h2>
        <p className="mb-3 text-sm">Última lectura: {numero(ultima.valor)} kWh ({new Date(ultima.fecha).toLocaleDateString("es-ES")})</p>
        <form onSubmit={enviar} noValidate className="space-y-3">
          <div>
            <label htmlFor="lectura" className="block font-semibold">Lectura actual (kWh)</label>
            <input id="lectura" inputMode="decimal" maxLength={MAX.lectura} value={texto} aria-invalid={!!error} onChange={(e) => setTexto(e.target.value)} className="w-full max-w-xs rounded-lg border p-2" />
            {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          </div>
          <button className="rounded-lg bg-bosque px-4 py-2 text-white">Enviar lectura</button>
          <p role="status">{mensaje}</p>
        </form>
      </Card>
      <Card>
        <h2 className="mb-3 font-semibold">Historial</h2>
        <ul className="space-y-1 text-sm">
          {historial.map((l) => <li key={l.fecha}>{new Date(l.fecha).toLocaleDateString("es-ES")} · {numero(l.valor)} kWh</li>)}
        </ul>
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
