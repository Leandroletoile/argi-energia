"use client";
import { FormEvent, useEffect, useState } from "react";
import { Card } from "@/components/ui/Card";
import { MAX } from "@/lib/texto";
import { Aviso, avanzar, crearAviso, estados, leerAvisos, tipos, validarDescripcion } from "@/lib/averias";

const CLAVE = "argi-averias";
const color: Record<Aviso["estado"], string> = { Recibida: "bg-amber-100 text-amber-900", "En revisión": "bg-sky-100 text-sky-900", Resuelta: "bg-emerald-100 text-emerald-900" };

export default function Averias() {
  const [avisos, setAvisos] = useState<Aviso[]>([]);
  const [tipo, setTipo] = useState<string>(tipos[0]);
  const [descripcion, setDescripcion] = useState("");
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    try { setAvisos(leerAvisos(localStorage.getItem(CLAVE) ?? "[]")); } catch { /* sin almacenamiento */ }
  }, []);

  function actualizar(nuevos: Aviso[]) {
    setAvisos(nuevos);
    try { localStorage.setItem(CLAVE, JSON.stringify(nuevos)); } catch { /* solo en memoria */ }
  }

  function enviar(e: FormEvent) {
    e.preventDefault();
    const fallo = validarDescripcion(descripcion);
    setError(fallo);
    if (fallo) return setMensaje("");
    const aviso = crearAviso(tipo, descripcion, new Date());
    actualizar([aviso, ...avisos]);
    setDescripcion("");
    setMensaje(`Aviso ${aviso.id} registrado.`);
  }

  return (
    <>
      <h1 className="text-3xl font-bold">Averías</h1>
      <p className="text-sm text-slate-600">Avisa de un problema en tu suministro y sigue su estado (simulado).</p>
      <p className="text-sm">Simulación: no se envía nada. En una emergencia real, llama al 112 o a tu distribuidora.</p>
      <Card>
        <form onSubmit={enviar} noValidate className="space-y-4">
          <label className="block font-semibold">Tipo de avería
            <select value={tipo} onChange={(e) => setTipo(e.target.value)} className="mt-1 block w-full max-w-md rounded-lg border p-2">
              {tipos.map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
          <div>
            <label htmlFor="descripcion" className="block font-semibold">Descripción</label>
            <textarea id="descripcion" rows={4} maxLength={MAX.descripcion} value={descripcion} aria-invalid={!!error}
              onChange={(e) => setDescripcion(e.target.value)} className="w-full max-w-md rounded-lg border p-2" />
            {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          </div>
          <button className="rounded-lg bg-bosque px-4 py-2 text-white">Registrar aviso</button>
          <p role="status">{mensaje}</p>
        </form>
      </Card>
      <Card>
        <h2 className="mb-3 font-semibold">Mis avisos</h2>
        {avisos.length === 0 ? <p>Todavía no registraste ningún aviso.</p> : (
          <ul className="space-y-3">
            {avisos.map((a) => (
              <li key={a.id} className="rounded-xl border p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <strong>{a.tipo}</strong>
                  <span className={`rounded-full px-2 py-1 text-sm ${color[a.estado]}`}>{a.estado}</span>
                </div>
                <p className="text-sm text-slate-600">{a.id} · {new Date(a.fecha).toLocaleString("es-ES")}</p>
                <p className="mt-1 break-words text-sm">{a.descripcion}</p>
                {a.estado !== estados[2] && (
                  <button onClick={() => actualizar(avisos.map((x) => (x.id === a.id ? avanzar(x) : x)))} className="mt-2 text-sm underline">Avanzar estado (demo)</button>
                )}
              </li>
            ))}
          </ul>
        )}
      </Card>
    </>
  );
}
