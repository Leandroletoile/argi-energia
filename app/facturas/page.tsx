"use client";
import { useRef, useState } from "react";
import { Card } from "@/components/ui/Card";
import Esqueleto from "@/components/Esqueleto";
import EstadoError from "@/components/EstadoError";
import FacturaDocumento from "@/components/FacturaDocumento";
import PagoSimulado from "@/components/PagoSimulado";
import type { Estado, Factura } from "@/lib/facturacion";
import { useFacturas } from "@/lib/useFacturas";
import { euros } from "@/lib/calculos";
import { fechaCortaMes } from "@/lib/fechas";
import { MAX } from "@/lib/texto";

const color: Record<Estado, string> = { Pagada: "bg-emerald-100 text-emerald-900", Pendiente: "bg-amber-100 text-amber-900", Vencida: "bg-red-100 text-red-900" };

export default function Facturas() {
  const [estado, setEstado] = useState("Todos");
  const [anio, setAnio] = useState("Todos");
  const [texto, setTexto] = useState("");
  const [seleccion, setSeleccion] = useState<string | null>(null);
  const [aviso, setAviso] = useState("");
  const { lista: facturas, cargando, error, reintentar, hayPagos, pagar, restablecer } = useFacturas();
  const detalle = facturas.find((f) => f.id === seleccion);
  const dialogo = useRef<HTMLDialogElement>(null);

  const visibles = facturas.filter((f) =>
    (estado === "Todos" || f.estado === estado) &&
    (anio === "Todos" || String(f.anio) === anio) &&
    `${f.id} ${f.mesNombre}`.toLowerCase().includes(texto.trim().toLowerCase()));

  const exportar = () => {
    const filas = [
      ["Numero", "Mes", "Año", "kWh", "Importe", "Estado", "Vencimiento"],
      ...visibles.map((f) => [f.id, f.mesNombre, f.anio, String(f.kwh).replace(".", ","), f.importe.toFixed(2).replace(".", ","), f.estado, f.vencimiento]),
    ];
    const blob = new Blob(["\uFEFF" + filas.map((f) => f.join(";")).join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "facturas-demo.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const abrir = (f: Factura) => { setSeleccion(f.id); setAviso(""); dialogo.current?.showModal(); };
  // El título de la página se usa como nombre sugerido del PDF
  const imprimir = () => {
    const titulo = document.title;
    document.title = `Argi-Energia-${detalle?.id}`;
    window.addEventListener("afterprint", () => { document.title = titulo; }, { once: true });
    window.print();
  };
  const campo = "rounded-lg border bg-white p-2";

  return (
    <>
      <h1 className="text-3xl font-bold">Facturas</h1>
      <p className="text-sm text-slate-600">Tus facturas mensuales: filtra, descarga o paga. Se emiten el día 5 de cada mes con los kWh que midió tu contador; cada una conserva la tarifa y la potencia con las que se calculó.</p>
      <div className="flex flex-wrap gap-2">
        <input type="search" maxLength={MAX.busqueda} aria-label="Buscar factura" placeholder="Buscar por mes o número" value={texto} onChange={(e) => setTexto(e.target.value)} className={campo} />
        <select aria-label="Estado" value={estado} onChange={(e) => setEstado(e.target.value)} className={campo}>
          {["Todos", "Pagada", "Pendiente", "Vencida"].map((o) => <option key={o}>{o}</option>)}
        </select>
        <select aria-label="Año" value={anio} onChange={(e) => setAnio(e.target.value)} className={campo}>
          {["Todos", ...new Set(facturas.map((f) => String(f.anio)))].map((o) => <option key={o}>{o}</option>)}
        </select>
        <button onClick={exportar} disabled={!visibles.length} className="rounded-lg bg-bosque px-4 py-2 text-white disabled:opacity-50">Exportar CSV</button>
      </div>
      {hayPagos && (
        <p className="text-sm">Hay pagos simulados guardados en este navegador. <button onClick={restablecer} className="underline">Restablecer demo</button></p>
      )}
      <Card className="overflow-x-auto">
        {cargando ? <Esqueleto /> : error ? <EstadoError mensaje={error} onReintentar={reintentar} /> : visibles.length === 0 ? <p>No hay facturas con esos filtros.</p> : (
          <table className="w-full text-left text-sm">
            <thead><tr><th scope="col" className="p-2">Número</th><th scope="col" className="p-2">Período</th><th scope="col" className="p-2">kWh</th><th scope="col" className="p-2">Importe</th><th scope="col" className="p-2">Vence</th><th scope="col" className="p-2">Estado</th><th scope="col" className="p-2"><span className="sr-only">Acciones</span></th></tr></thead>
            <tbody>
              {visibles.map((f) => (
                <tr key={f.id} className="border-t hover:bg-slate-50">
                  <th scope="row" className="p-2 font-normal">{f.id}</th><td className="p-2">{f.mesNombre} {f.anio}</td><td className="p-2">{f.kwh.toLocaleString("es-ES")}</td><td className="p-2">{euros(f.importe)}</td><td className="p-2">{fechaCortaMes(f.vencimiento)}</td>
                  <td className="p-2"><span className={`rounded-full px-2 py-1 ${color[f.estado]}`}>{f.estado}</span></td>
                  <td className="p-2"><button onClick={() => abrir(f)} className="underline">Ver detalle</button>
                    {f.estado !== "Pagada" && <button onClick={() => abrir(f)} className="ml-3 rounded-lg bg-lima px-3 py-1 font-semibold text-bosque">Pagar</button>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
      <dialog ref={dialogo} className="m-auto w-[min(40rem,92vw)] rounded-2xl p-6 backdrop:bg-black/60">
        {detalle && (
          <>
            <FacturaDocumento factura={detalle} />
            <div className="no-print">
              {detalle.estado !== "Pagada" && (
                <PagoSimulado key={detalle.id} factura={detalle} onPagar={() => { pagar(detalle.id); setAviso("Pago simulado registrado."); }} />
              )}
              <p role="status" className="mt-2 text-sm font-semibold">{aviso}</p>
            </div>
            <div className="no-print mt-4 flex gap-2">
              <button onClick={imprimir} className="rounded-lg bg-bosque px-4 py-2 text-white">Guardar como PDF</button>
              <button onClick={() => dialogo.current?.close()} className="rounded-lg border px-4 py-2">Cerrar</button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
