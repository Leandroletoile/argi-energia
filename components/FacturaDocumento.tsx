import { tarifas, titular } from "@/lib/data";
import type { Factura } from "@/lib/facturacion";
import { fechaLarga, periodoTexto } from "@/lib/fechas";
import { IMPUESTO_ELECTRICO, IVA, calcularFactura, euros } from "@/lib/calculos";

export default function FacturaDocumento({ factura: f }: { factura: Factura }) {
  const tarifa = tarifas.find((t) => t.nombre === f.tarifa) ?? tarifas[0];
  const d = calcularFactura(tarifa, f.kwh, f.potencia, f.reparto, f.dias);
  const pct = (n: number) => (n * 100).toLocaleString("es-ES");
  const conceptos = [
    { nombre: "Energía consumida (variable)", detalle: tarifa.franjas ? `${f.kwh} kWh con precios por franjas, de ejemplo` : `${f.kwh} kWh × ${tarifa.precioKwh.toLocaleString("es-ES")} €`, importe: d.energia },
    { nombre: "Potencia contratada (fija)", detalle: `${f.potencia.toLocaleString("es-ES")} kW × ${f.dias} días × ${tarifa.precioKwDia.toLocaleString("es-ES")} €`, importe: d.potencia },
    { nombre: "Impuesto eléctrico", detalle: `${pct(IMPUESTO_ELECTRICO)} % de ejemplo`, importe: d.impuesto },
    { nombre: "Alquiler del contador", detalle: "Importe de ejemplo", importe: d.contador },
    { nombre: "IVA", detalle: `${pct(IVA)} % de ejemplo`, importe: d.iva },
  ];

  return (
    <article className="text-sm text-tinta">
      <header className="marca flex flex-wrap items-center justify-between gap-3 rounded-xl bg-bosque p-5 text-white">
        <img src="/brand/logo.svg" alt="Argi Energia" width={150} height={39} />
        <div className="text-right">
          <h2 className="text-base font-bold">Factura de demostración</h2>
          <p>{f.id}</p>
        </div>
      </header>
      <div className="marca h-1 bg-lima" />

      <div className="my-5 grid gap-4 sm:grid-cols-2 print:grid-cols-2">
        <section>
          <h3 className="font-bold">Titular</h3>
          <p>{titular.nombre}</p>
          <p>{titular.direccion}</p>
          <p>CUPS: {titular.cups}</p>
        </section>
        <section className="sm:text-right print:text-right">
          <h3 className="font-bold">Período</h3>
          <p>{f.mesNombre} {f.anio} ({periodoTexto(f.desde, f.hasta)})</p>
          <p>Tarifa: {tarifa.nombre} · {f.potencia.toLocaleString("es-ES")} kW</p>
          <p>Emitida el {fechaLarga(f.emision)} · vence el {fechaLarga(f.vencimiento)}</p>
          <p>Lecturas del contador: {f.lecturaInicial.toLocaleString("es-ES")} a {f.lecturaFinal.toLocaleString("es-ES")} kWh</p>
          <p>Estado: <strong>{f.estado}</strong></p>
        </section>
      </div>

      <table className="w-full text-left">
        <thead>
          <tr className="marca bg-niebla">
            <th scope="col" className="p-2">Concepto</th><th scope="col" className="p-2">Detalle</th><th scope="col" className="p-2 text-right">Importe</th>
          </tr>
        </thead>
        <tbody>
          {conceptos.map((c) => (
            <tr key={c.nombre} className="border-b">
              <td className="p-2">{c.nombre}</td><td className="p-2">{c.detalle}</td><td className="p-2 text-right">{euros(c.importe)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="marca mt-4 flex items-center justify-between rounded-xl bg-lima p-4 font-bold text-bosque">
        <span>Total</span><span className="text-2xl">{euros(f.importe)}</span>
      </p>

      <footer className="mt-6 border-t pt-3 text-xs text-slate-600">
        Documento sin validez fiscal. Marca y datos ficticios; precios e impuestos de ejemplo, calculados con los días reales del período.
      </footer>
    </article>
  );
}
