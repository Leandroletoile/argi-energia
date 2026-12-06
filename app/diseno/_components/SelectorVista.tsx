"use client";
import { useState } from "react";
import Figura from "./Figura";

export type Vista = { ancho: number; etiqueta: string; src: string; w: number; h: number };

// Selector de vistas responsive: cada botón muestra la captura completa de Inicio a ese ancho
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
      <div aria-live="polite" className="mx-auto" style={{ maxWidth: `${v.w}px` }}>
        <Figura
          key={v.ancho}
          src={v.src}
          alt={`Inicio del portal con un ancho de ${v.ancho} píxeles`}
          ancho={v.w}
          alto={v.h}
          pie={`${v.etiqueta}, ${v.ancho} px de ancho. Página completa.`}
        />
      </div>
    </div>
  );
}
