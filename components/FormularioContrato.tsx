"use client";
import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { tarifas, titular } from "@/lib/data";
import { calcularFactura, euros, numero } from "@/lib/calculos";
import { fechaLarga } from "@/lib/fechas";
import { generarDias } from "@/lib/simulacion";
import { COSTE_POR_KW, Solicitud, costeTotal, crearSolicitud } from "@/lib/contrato";
import { leerPerfil } from "@/lib/perfil";
import { repartoDelMes } from "@/lib/resumen";
import { useSimulacion } from "@/lib/useSimulacion";
import { Datos, Errores, normalizarDatos, referencia, validarDatos } from "@/lib/contratacion";
import { MAX } from "@/lib/texto";
import { useContrato } from "@/lib/useContrato";

const pasos = ["Datos", "Suministro", "Resumen", "Confirmación"];
const potencias = [2.3, 3.45, 4.6, 5.75, 6.9];
const campos: { clave: keyof Datos; etiqueta: string; tipo: string }[] = [
  { clave: "nombre", etiqueta: "Nombre completo", tipo: "text" },
  { clave: "email", etiqueta: "Email", tipo: "email" },
  { clave: "telefono", etiqueta: "Teléfono", tipo: "tel" },
  { clave: "direccion", etiqueta: "Dirección del suministro", tipo: "text" },
];
const boton = "rounded-lg bg-bosque px-4 py-2 text-white disabled:opacity-50";
const secundario = "rounded-lg border px-4 py-2";

export default function FormularioContrato({ tarifaInicial, kwhInicial, potenciaInicial }: { tarifaInicial?: string; kwhInicial: number; potenciaInicial: number }) {
  const { contrato, solicitar, todas, hoy, pendiente } = useContrato();
  const [solicitud, setSolicitud] = useState<Solicitud | null>(null);
  const [fallo, setFallo] = useState("");
  const [paso, setPaso] = useState(0);
  const [nombreTarifa, setNombreTarifa] = useState((tarifas.find((t) => t.nombre === tarifaInicial) ?? tarifas.find((t) => t.nombre === contrato.tarifa) ?? tarifas[0]).nombre);
  const [kwh, setKwh] = useState(kwhInicial >= 50 && kwhInicial <= 800 ? kwhInicial : 290);
  const [potencia, setPotencia] = useState(potencias.includes(potenciaInicial) ? potenciaInicial : contrato.potencia);
  const [datos, setDatos] = useState<Datos>({ nombre: "Ane Etxeberria", email: titular.email, telefono: titular.telefono, direccion: titular.direccion });
  const [errores, setErrores] = useState<Errores>({});
  const [acepto, setAcepto] = useState(false);
  const [codigo, setCodigo] = useState("");

  // Si ya guardaste tus datos de contacto en Mi cuenta, se rellenan solos
  useEffect(() => {
    try {
      const guardado = localStorage.getItem("argi-perfil");
      if (guardado) { const p = leerPerfil(guardado, { email: titular.email, telefono: titular.telefono, avisos: true }); setDatos((d) => ({ ...d, email: p.email, telefono: p.telefono })); }
    } catch { /* sin almacenamiento */ }
  }, []);

  const tarifa = tarifas.find((t) => t.nombre === nombreTarifa) ?? tarifas[0];
  const { dias: nDias } = useSimulacion();
  const coste = calcularFactura(tarifa, kwh, potencia, repartoDelMes(generarDias(nDias)));
  const vista = crearSolicitud({ solicitudes: todas, hoy, destino: { tarifa: tarifa.nombre, potencia }, condiciones: tarifas });

  function enviarDatos(e: FormEvent) {
    e.preventDefault();
    const limpios = normalizarDatos(datos);
    setDatos(limpios);
    const nuevos = validarDatos(limpios);
    setErrores(nuevos);
    if (!Object.keys(nuevos).length) setPaso(1);
  }

  function confirmar() {
    const r = solicitar({ tarifa: tarifa.nombre, potencia });
    if (!r.ok) return setFallo(r.error);
    setCodigo(referencia(new Date()));
    setSolicitud(r.solicitud);
    setFallo("");
    setPaso(3);
  }

  return (
    <>
      <h1 className="text-3xl font-bold">Contratar tarifa</h1>
      <p className="text-sm">Simulación: no se envía nada ni se piden datos bancarios. Usa datos inventados.</p>
      {pendiente && <p role="status" className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm">Ya tienes una solicitud en curso ({pendiente.id}), que se aplicará el {fechaLarga(pendiente.efectiva)}. No podrás pedir otro cambio hasta entonces.</p>}
      <ol className="grid grid-cols-4 gap-2 text-xs sm:text-sm">
        {pasos.map((p, i) => (
          <li key={p} aria-current={i === paso ? "step" : undefined}
            className={`border-t-4 pt-2 ${i <= paso ? "border-lima font-semibold" : "border-slate-300 text-slate-500"}`}>{i + 1}. {p}</li>
        ))}
      </ol>

      {paso === 0 && (
        <Card key="datos">
          <form onSubmit={enviarDatos} noValidate className="space-y-4">
            {campos.map((c) => (
              <div key={c.clave}>
                <label htmlFor={c.clave} className="block font-semibold">{c.etiqueta}</label>
                <input id={c.clave} type={c.tipo} maxLength={MAX[c.clave]} autoComplete="off" value={datos[c.clave]} aria-invalid={!!errores[c.clave]}
                  onChange={(e) => setDatos({ ...datos, [c.clave]: e.target.value })}
                  className="w-full max-w-md rounded-lg border p-2" />
                {errores[c.clave] && <p role="alert" className="text-sm text-red-700">{errores[c.clave]}</p>}
              </div>
            ))}
            <button className={boton}>Continuar</button>
          </form>
        </Card>
      )}

      {paso === 1 && (
        <Card key="suministro" className="space-y-4">
          <p className="text-sm">Eliges dos cosas: la <strong>tarifa</strong> (los precios) y la <strong>potencia</strong> (cuántos kW puedes usar a la vez). Los kWh no se contratan: los pagas según lo que consumas.</p>
          <label className="block font-semibold">Tarifa (los precios)
            <select value={nombreTarifa} onChange={(e) => setNombreTarifa(e.target.value)} className="mt-1 block w-full max-w-md rounded-lg border p-2">
              {tarifas.map((t) => <option key={t.nombre}>{t.nombre}</option>)}
            </select>
            <span className="mt-1 block max-w-md text-sm font-normal">{tarifa.descripcion} <strong>Ideal si</strong> {tarifa.idealSi}</span>
          </label>
          <label className="block font-semibold">Potencia (kW a la vez)
            <select value={potencia} onChange={(e) => setPotencia(Number(e.target.value))} className="mt-1 block w-full max-w-md rounded-lg border p-2">
              {potencias.map((p) => <option key={p} value={p}>{numero(p)} kW</option>)}
            </select>
          </label>
          <label className="block max-w-md font-semibold">Consumo mensual estimado: {kwh} kWh (solo para calcular el coste)
            <input type="range" min={50} max={800} step={10} value={kwh} onChange={(e) => setKwh(Number(e.target.value))} className="mt-2 w-full accent-bosque" />
          </label>
          <div className="flex gap-2">
            <button onClick={() => setPaso(0)} className={secundario}>Atrás</button>
            <button onClick={() => setPaso(2)} className={boton}>Continuar</button>
          </div>
        </Card>
      )}

      {paso === 2 && (
        <Card key="resumen" className="space-y-4">
          <dl className="grid gap-2 sm:grid-cols-2">
            <div><dt className="text-sm">Titular</dt><dd>{datos.nombre}</dd></div>
            <div><dt className="text-sm">Contacto</dt><dd>{datos.email} · {datos.telefono}</dd></div>
            <div><dt className="text-sm">Dirección</dt><dd>{datos.direccion}</dd></div>
            <div><dt className="text-sm">Tarifa</dt><dd>{tarifa.nombre} ({tarifa.tipo === "Fija" ? "precio fijo" : tarifa.tipo === "Variable" ? "precio variable" : "precio por franjas"})</dd></div>
            <div><dt className="text-sm">Potencia y consumo</dt><dd>{numero(potencia)} kW · {kwh} kWh/mes</dd></div>
            <div><dt className="text-sm">Coste estimado</dt><dd className="text-2xl font-bold">{euros(coste.total)}<span className="text-sm font-normal"> /mes, con impuestos de ejemplo</span></dd></div>
          </dl>
          {vista.ok ? (
            <div className="rounded-xl border bg-niebla p-3 text-sm">
              <p><strong>Se aplicaría el {fechaLarga(vista.solicitud.efectiva)}</strong>; hasta entonces sigues con {contrato.tarifa} y {numero(contrato.potencia)} kW.</p>
              <p>Coste orientativo del cambio: <strong>{euros(costeTotal(vista.solicitud))}</strong>
                {vista.solicitud.costePotencia > 0 && ` (${COSTE_POR_KW} € por kW que subes, cifra de ejemplo)`}
                {vista.solicitud.penalizacion > 0 && ` · incluye ${euros(vista.solicitud.penalizacion)} por salir antes de terminar la permanencia`}.</p>
              {tarifa.permanenciaMeses > 0 && <p>Esta tarifa tiene {tarifa.permanenciaMeses} meses de permanencia; salir antes cuesta {euros(tarifa.penalizacion)}.</p>}
            </div>
          ) : <p role="alert" className="text-sm text-red-700">{vista.error}</p>}
          {fallo && <p role="alert" className="text-sm text-red-700">{fallo}</p>}
          <label className="flex gap-2">
            <input type="checkbox" checked={acepto} onChange={(e) => setAcepto(e.target.checked)} />
            Entiendo que es una simulación: el cambio solo se aplica a mi cuenta de demostración.
          </label>
          <div className="flex gap-2">
            <button onClick={() => setPaso(1)} className={secundario}>Atrás</button>
            <button onClick={confirmar} disabled={!acepto || !vista.ok} className={boton}>Confirmar solicitud</button>
          </div>
        </Card>
      )}

      {paso === 3 && (
        <Card key="confirmacion" className="space-y-3">
          <h2 role="status" className="text-xl font-bold">Solicitud de demostración registrada</h2>
          <p>Referencia <strong>{codigo}</strong> · {solicitud?.id} · Estado: <strong>Recibida</strong></p>
          <p>{tarifa.nombre} · {numero(potencia)} kW · {euros(coste.total)} /mes estimados{solicitud ? ` · coste orientativo del cambio: ${euros(costeTotal(solicitud))}` : ""}.</p>
          <p className="text-sm">El cambio se aplicará el <strong>{solicitud ? fechaLarga(solicitud.efectiva) : ""}</strong>. Avanza los días en el simulador del contador y verás cómo pasa a «En tramitación» y a «Aplicada»; entonces cambia en Inicio, Facturas y Comparador. Puedes seguirla en Mi cuenta.</p>
          <div className="flex gap-2">
            <Link href="/" className={boton}>Volver al inicio</Link>
            <Link href="/comparador" className={secundario}>Ver otras tarifas</Link>
          </div>
        </Card>
      )}
    </>
  );
}
