"use client";
import { FormEvent, useEffect, useState } from "react";
import { Card } from "@/components/ui/Card";
import Link from "next/link";
import { titular } from "@/lib/data";
import { numero } from "@/lib/calculos";
import { MAX } from "@/lib/texto";
import { leerPerfil, normalizarPerfil, validarPerfil } from "@/lib/perfil";
import { useContrato } from "@/lib/useContrato";

const CLAVE = "argi-perfil";
const inicial = { email: titular.email, telefono: titular.telefono, avisos: true };

export default function Cuenta() {
  const [form, setForm] = useState(inicial);
  const [errores, setErrores] = useState<{ email?: string; telefono?: string }>({});
  const [mensaje, setMensaje] = useState("");
  const { contrato, restablecer } = useContrato();

  useEffect(() => {
    try {
      const guardado = localStorage.getItem(CLAVE);
      if (guardado) setForm(leerPerfil(guardado, inicial));
    } catch { setMensaje("No se pudieron leer los datos guardados."); }
  }, []);

  function guardar(e: FormEvent) {
    e.preventDefault();
    const limpio = normalizarPerfil(form);
    const nuevos = validarPerfil(limpio);
    setForm(limpio);
    setErrores(nuevos);
    if (Object.keys(nuevos).length) return setMensaje("");
    try {
      localStorage.setItem(CLAVE, JSON.stringify(limpio));
      setMensaje("Cambios guardados en este navegador.");
    } catch { setMensaje("No se pudieron guardar los cambios."); }
  }

  return (
    <>
      <h1 className="text-3xl font-bold">Mi cuenta</h1>
      <p className="text-sm text-slate-600">Tus datos y tu contrato actual: la tarifa y la potencia que usa toda la aplicación.</p>
      <Card>
        <h2 className="mb-3 font-semibold">Titular y suministro (ficticios)</h2>
        <dl className="grid gap-2 sm:grid-cols-2">
          <div><dt className="text-sm">Titular</dt><dd>{titular.nombre}</dd></div>
          <div><dt className="text-sm">Dirección</dt><dd>{titular.direccion}</dd></div>
          <div><dt className="text-sm">CUPS</dt><dd>{titular.cups}</dd></div>
          <div><dt className="text-sm">Potencia contratada</dt><dd>{numero(contrato.potencia)} kW</dd></div>
          <div><dt className="text-sm">Tarifa</dt><dd>{contrato.tarifa}</dd></div>
        </dl>
        <div className="mt-3 flex flex-wrap gap-4 text-sm">
          <Link href="/lecturas#potencia" className="underline">Revisar mi potencia</Link>
          <Link href="/comparador" className="underline">Comparar tarifas</Link>
          <button type="button" onClick={restablecer} className="underline">Restablecer contrato de demostración</button>
        </div>
      </Card>
      <Card>
        <form onSubmit={guardar} noValidate className="space-y-4">
          {(["email", "telefono"] as const).map((c) => (
            <div key={c}>
              <label htmlFor={c} className="block font-semibold">{c === "email" ? "Email" : "Teléfono"}</label>
              <input id={c} type={c === "email" ? "email" : "tel"} maxLength={MAX[c]} value={form[c]} aria-invalid={!!errores[c]}
                onChange={(e) => { setForm({ ...form, [c]: e.target.value }); setMensaje(""); }}
                className="w-full max-w-md rounded-lg border p-2" />
              {errores[c] && <p role="alert" className="text-sm text-red-700">{errores[c]}</p>}
            </div>
          ))}
          <label className="flex gap-2">
            <input type="checkbox" checked={form.avisos} onChange={(e) => setForm({ ...form, avisos: e.target.checked })} />
            Recibir avisos de consumo
          </label>
          <button className="rounded-lg bg-bosque px-4 py-2 text-white">Guardar cambios</button>
          <p role="status">{mensaje}</p>
        </form>
      </Card>
    </>
  );
}
