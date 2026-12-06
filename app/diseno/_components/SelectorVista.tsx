"use client";
import { useState } from "react";
import Figura from "./Figura";
import { MarcoPendiente } from "./Piezas";

export type Vista = { ancho: number; etiqueta: string; archivo: string; src: string | null };

// Selector de vistas responsive (1440, 1024 y 390 px). Cada vista muestra su captura cuando existe el archivo
export default function SelectorVista({ vistas }: { vistas: Vista[] }) {
  const [sel, setSel] = useState(0);
  const v = vistas[sel];
  return (
    <div>
      <div role="group" aria-label="Ancho de la vista" className="mb-4 flex flex-wrap gap-2">
        {vistas.map((x, i) => (
          <button
            key={x.ancho}
            type="button"
            aria-pressed={sel === i}
            onClick={() => setSel(i)}
            className={`rounded-lg border-2 px-3 py-2 text-sm font-semibold transition-colors motion-reduce:transition-none ${sel === i ? "border-tinta bg-tinta text-niebla" : "border-tinta/60 text-tinta hover:border-tinta"}`}
          >
            {x.etiqueta} · {x.ancho} px
          </button>
        ))}
      </div>
      <div aria-live="polite" className="mx-auto" style={{ maxWidth: `max(${Math.round((v.ancho / 1440) * 100)}%, 20rem)` }}>
        {v.src ? (
          <Figura src={v.src} alt={`Inicio del portal con un ancho de ${v.ancho} píxeles`} pie={`${v.etiqueta}, ${v.ancho} px de ancho.`} />
        ) : (
          <MarcoPendiente archivo={v.archivo} tamano={`${v.ancho} px de ancho`} className="min-h-72" />
        )}
      </div>
    </div>
  );
}
