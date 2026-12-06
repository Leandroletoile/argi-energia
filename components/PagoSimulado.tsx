"use client";
import { useState } from "react";
import type { Factura } from "@/lib/facturacion";
import { euros } from "@/lib/calculos";

const metodos = ["Domiciliación de demostración", "Pago online de demostración"];

export default function PagoSimulado({ factura, onPagar }: { factura: Factura; onPagar: () => void }) {
  const [metodo, setMetodo] = useState(metodos[0]);
  return (
    <fieldset className="mt-4 rounded-xl border p-4">
      <legend className="px-1 font-semibold">Pago simulado</legend>
      <p className="text-sm">No se cobra nada ni se piden datos bancarios.</p>
      {metodos.map((m) => (
        <label key={m} className="mt-2 flex gap-2 text-sm">
          <input type="radio" name="metodo" checked={metodo === m} onChange={() => setMetodo(m)} /> {m}
        </label>
      ))}
      <button onClick={onPagar} className="mt-3 rounded-lg bg-lima px-4 py-2 font-semibold text-bosque">Pagar {euros(factura.importe)}</button>
    </fieldset>
  );
}
