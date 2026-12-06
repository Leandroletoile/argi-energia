"use client";
import { useEffect, useRef, useState } from "react";

export type Item = { id: string; n: string; corto: string; titulo: string };

// Índice de capítulos con seguimiento de scroll: raíl lateral en pantallas anchas y barra fija con panel desplegable en el resto
export default function Indice({ items, portada }: { items: Item[]; portada: string }) {
  const [activo, setActivo] = useState("");
  const panel = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const ids = [portada, ...items.map((i) => i.id)];
    const nodos = ids.map((id) => document.getElementById(id)).filter((n): n is HTMLElement => n !== null);
    const obs = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) setActivo(e.target.id === portada ? "" : e.target.id);
        }
      },
      { rootMargin: "-35% 0px -60% 0px", threshold: 0 },
    );
    nodos.forEach((n) => obs.observe(n));
    return () => obs.disconnect();
  }, [items, portada]);

  const actual = items.find((i) => i.id === activo);
  const cerrar = () => panel.current?.removeAttribute("open");

  return (
    <>
      <div className="sticky top-0 z-40 border-b border-lima/30 bg-bosque text-niebla xl:hidden">
        <details
          ref={panel}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              cerrar();
              panel.current?.querySelector("summary")?.focus();
            }
          }}
        >
          <summary className="flex cursor-pointer items-center justify-between gap-3 px-5 py-3 text-sm font-semibold focus-visible:outline-lima">
            <span>{actual ? `${actual.n} · ${actual.titulo}` : "Capítulos"}</span>
            <span aria-hidden="true" className="text-lima">Índice</span>
          </summary>
          <nav aria-label="Capítulos" className="border-t border-lima/30 px-5 py-3">
            <ol className="grid gap-1 sm:grid-cols-2">
              {items.map((i) => (
                <li key={i.id}>
                  <a
                    href={`#${i.id}`}
                    onClick={cerrar}
                    aria-current={activo === i.id ? "location" : undefined}
                    className={`block rounded-lg px-3 py-2 text-sm focus-visible:outline-lima ${activo === i.id ? "bg-lima font-semibold text-bosque" : "text-niebla/90"}`}
                  >
                    {i.n} · {i.titulo}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </details>
      </div>

      <nav aria-label="Capítulos" className="fixed left-4 top-1/2 z-40 hidden w-40 -translate-y-1/2 rounded-2xl border border-lima/30 bg-bosque/95 p-2 text-niebla xl:block">
        <ol className="space-y-0.5">
          {items.map((i) => (
            <li key={i.id}>
              <a
                href={`#${i.id}`}
                aria-current={activo === i.id ? "location" : undefined}
                className={`flex gap-2 rounded-lg px-2 py-1.5 text-sm focus-visible:outline-lima ${activo === i.id ? "bg-lima font-semibold text-bosque" : "text-niebla/90 hover:text-niebla"}`}
              >
                <span className="tabular-nums">{i.n}</span>
                <span>{i.corto}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
