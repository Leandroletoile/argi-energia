"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Figura from "./Figura";

export type Paso = { metodo: "Interfaz" | "Script" | "URL"; texto: string };
export type Etapa = {
  id: string;
  titulo: string;
  src: string;
  alt: string;
  ancho: number;
  alto: number;
  origen: ReactNode; // etiqueta de procedencia
  resumen: string;
  pasos: Paso[];
};

// Visor de etapas del hero. Sin JavaScript, las etapas se muestran apiladas una tras otra
export default function VisorHero({ etapas }: { etapas: Etapa[] }) {
  const [activa, setActiva] = useState(0);
  const [js, setJs] = useState(false);
  const botones = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(() => setJs(true), []);

  const mover = (e: React.KeyboardEvent, i: number) => {
    let n = i;
    if (e.key === "ArrowRight") n = (i + 1) % etapas.length;
    else if (e.key === "ArrowLeft") n = (i - 1 + etapas.length) % etapas.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = etapas.length - 1;
    else return;
    e.preventDefault();
    setActiva(n);
    botones.current[n]?.focus();
  };

  return (
    <div>
      {js && (
        <div role="tablist" aria-label="Etapas de la composición del hero" className="mb-4 flex flex-wrap gap-2">
          {etapas.map((et, i) => (
            <button
              key={et.id}
              ref={(el) => { botones.current[i] = el; }}
              type="button"
              role="tab"
              id={`tab-${et.id}`}
              aria-selected={activa === i}
              aria-controls={`panel-${et.id}`}
              tabIndex={activa === i ? 0 : -1}
              onClick={() => setActiva(i)}
              onKeyDown={(e) => mover(e, i)}
              className={`rounded-lg border-2 px-3 py-2 text-sm font-semibold transition-colors motion-reduce:transition-none focus-visible:outline-lima ${activa === i ? "border-lima bg-lima text-bosque" : "border-lima/60 text-niebla hover:border-lima"}`}
            >
              {i + 1}. {et.titulo}
            </button>
          ))}
        </div>
      )}
      <div className="space-y-12">
        {etapas.map((et, i) => (
          <div
            key={et.id}
            id={`panel-${et.id}`}
            role={js ? "tabpanel" : undefined}
            aria-labelledby={js ? `tab-${et.id}` : undefined}
            hidden={js && activa !== i}
            className={`gap-6 lg:grid-cols-[3fr_2fr] ${js && activa !== i ? "hidden" : "grid"}`}
          >
            <Figura src={et.src} alt={et.alt} ancho={et.ancho} alto={et.alto} oscuro pie={<>{et.origen} {et.resumen}</>} />
            <div>
              {!js && <h4 className="mb-2 font-semibold">{i + 1}. {et.titulo}</h4>}
              <ol className="space-y-2 text-sm">
                {et.pasos.map((p, k) => (
                  <li key={k} className="flex gap-2">
                    <span className="mt-0.5 h-fit shrink-0 rounded border border-lima/60 px-1.5 text-[0.65rem] font-semibold uppercase tracking-wider text-lima">{p.metodo}</span>
                    <span className="text-niebla/90">{p.texto}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
