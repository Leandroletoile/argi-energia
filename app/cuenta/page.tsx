"use client";
import { FormEvent, useEffect, useState } from "react";
import { Card } from "@/components/ui/Card";
import { suministro, titular } from "@/lib/data";
import { numero } from "@/lib/calculos";

const CLAVE = "argi-perfil";
const inicial = { email: titular.email, telefono: titular.telefono, avisos: true };

export default function Cuenta() {
  const [form, setForm] = useState(inicial);
  const [errores, setErrores] = useState<{ email?: string; telefono?: string }>({});
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    try {
      const guardado = localStorage.getItem(CLAVE);
      if (guardado) setForm({ ...inicial, ...JSON.parse(guardado) });
    } catch { setMensaje("No se pudieron leer los datos guardados."); }
  }, []);

  function guardar(e: FormEvent) {
    e.preventDefault();
    const nuevos: typeof errores = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email)) nuevos.email = "Escribe un email válido.";
    if (!/^[6-9]\d{8}$/.test(form.telefono)) nuevos.telefono = "Escribe 9 dígitos que empiecen por 6, 7, 8 o 9.";
    setErrores(nuevos);
    if (Object.keys(nuevos).length) return setMensaje("");
    try {
      localStorage.setItem(CLAVE, JSON.stringify(form));
      setMensaje("Cambios guardados en este navegador.");
    } catch { setMensaje("No se pudieron guardar los cambios."); }
  }

  return (
    <>
      <h1 className="text-3xl font-bold">Mi cuenta</h1>
      <Card>
        <h2 className="mb-3 font-semibold">Titular y suministro (ficticios)</h2>
        <dl className="grid gap-2 sm:grid-cols-2">
          <div><dt className="text-sm">Titular</dt><dd>{titular.nombre}</dd></div>
          <div><dt className="text-sm">Dirección</dt><dd>{titular.direccion}</dd></div>
          <div><dt className="text-sm">CUPS</dt><dd>{titular.cups}</dd></div>
          <div><dt className="text-sm">Potencia</dt><dd>{numero(suministro.potencia)} kW</dd></div>
        </dl>
      </Card>
      <Card>
        <form onSubmit={guardar} noValidate className="space-y-4">
          {(["email", "telefono"] as const).map((c) => (
            <div key={c}>
              <label htmlFor={c} className="block font-semibold">{c === "email" ? "Email" : "Teléfono"}</label>
              <input id={c} type={c === "email" ? "email" : "tel"} value={form[c]} aria-invalid={!!errores[c]}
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
