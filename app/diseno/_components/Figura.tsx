"use client";
import { useRef, type ReactNode } from "react";

type Props = {
  src: string;
  alt: string;
  pie: ReactNode;
  ancho?: number;
  alto?: number;
  oscuro?: boolean;
  className?: string;
};

// Imagen con pie y ampliación en un diálogo nativo: Escape y el botón «Cerrar» lo cierran y el foco vuelve al botón de origen
export default function Figura({ src, alt, pie, ancho, alto, oscuro = false, className = "" }: Props) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const anillo = oscuro ? "focus-visible:outline-lima" : "";
  return (
    <figure className={className}>
      <button
        type="button"
        onClick={() => dialogo.current?.showModal()}
        aria-label={`Ampliar imagen: ${alt}`}
        className={`block w-full cursor-zoom-in overflow-hidden rounded-xl border ${oscuro ? "border-white/15" : "border-black/10"} ${anillo}`}
      >
        <img src={src} alt={alt} width={ancho} height={alto} loading="lazy" className="h-auto w-full" />
      </button>
      <figcaption className={`mt-2 text-sm leading-relaxed ${oscuro ? "text-niebla/80" : "text-tinta/80"}`}>{pie}</figcaption>
      <dialog
        ref={dialogo}
        aria-label={alt}
        onClick={(e) => { if (e.target === e.currentTarget) dialogo.current?.close(); }}
        className="m-auto max-h-[94vh] max-w-[96vw] overflow-auto rounded-2xl border border-white/20 bg-bosque p-3 text-niebla backdrop:bg-black/80"
      >
        <div className="flex justify-end pb-2">
          <button type="button" onClick={() => dialogo.current?.close()} className="rounded-lg border-2 border-lima px-3 py-1 text-sm font-semibold text-lima focus-visible:outline-lima">
            Cerrar
          </button>
        </div>
        <img src={src} alt={alt} loading="lazy" className="mx-auto h-auto max-h-[78vh] w-auto max-w-full" />
        <div className="mt-2 max-w-3xl text-sm text-niebla/90">{pie}</div>
      </dialog>
    </figure>
  );
}
