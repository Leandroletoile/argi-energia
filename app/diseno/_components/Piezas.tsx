import type { ReactNode } from "react";

export type Tipo = "evidencia" | "derivado" | "interpretacion" | "pendiente";

const rotulo: Record<Tipo, string> = {
  evidencia: "Evidencia",
  derivado: "Derivado",
  interpretacion: "Interpretación",
  pendiente: "Pendiente",
};

// La forma del borde distingue las etiquetas además del color y del texto
const forma: Record<Tipo, string> = {
  evidencia: "border-solid font-bold",
  derivado: "border-solid",
  interpretacion: "border-dotted italic",
  pendiente: "border-dashed",
};

export function Etiqueta({ tipo, oscuro = false, children }: { tipo: Tipo; oscuro?: boolean; children?: ReactNode }) {
  const color = oscuro ? "border-lima text-lima" : "border-tinta text-tinta";
  const fondo = tipo === "evidencia" ? (oscuro ? "bg-lima/15" : "bg-tinta/10") : "";
  return (
    <span className={`inline-block whitespace-nowrap rounded-full border-2 px-2 py-0.5 align-middle text-[0.7rem] uppercase leading-tight tracking-wider ${color} ${fondo} ${forma[tipo]}`}>
      {rotulo[tipo]}
      {children ? <span className="normal-case tracking-normal"> · {children}</span> : null}
    </span>
  );
}

// Limitación documental: se muestra de forma discreta, sin tono de aviso
export function Limitacion({ oscuro = false, children }: { oscuro?: boolean; children: ReactNode }) {
  return (
    <p className={`mt-5 border-l-2 border-dashed pl-3 text-sm leading-relaxed ${oscuro ? "border-lima/60 text-niebla/80" : "border-tinta/50 text-tinta/80"}`}>
      <Etiqueta tipo="pendiente" oscuro={oscuro}>limitación documental</Etiqueta> {children}
    </p>
  );
}

export function MarcoPendiente({ archivo, tamano, oscuro = false, className = "" }: { archivo: string; tamano: string; oscuro?: boolean; className?: string }) {
  return (
    <div className={`flex min-h-44 flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed p-4 text-center text-sm ${oscuro ? "border-lima/60 text-niebla/80" : "border-tinta/50 text-tinta/80"} ${className}`}>
      <Etiqueta tipo="pendiente" oscuro={oscuro}>captura pendiente</Etiqueta>
      <span className="mt-1">Tamaño esperado: {tamano}</span>
      <code className="break-all text-xs">public/diseno/screenshots/{archivo}</code>
    </div>
  );
}

function Rayo({ oscuro }: { oscuro: boolean }) {
  // Trazado del travesaño-rayo del isotipo, usado como único marcador gráfico de capítulo
  return (
    <svg aria-hidden="true" viewBox="28 48 42 28" className="h-4 w-6" fill={oscuro ? "#1FCBB8" : "#0E8F82"}>
      <path d="M31.2 67.2 L51.2 52 L50 60.8 L66.4 56 L46.4 72 L47.6 63.2 Z" />
    </svg>
  );
}

export function Capitulo({ id, n, titulo, oscuro, children }: { id: string; n: string; titulo: string; oscuro: boolean; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={`scroll-mt-12 ${oscuro ? "bg-bosque text-niebla" : "bg-niebla text-tinta"}`}>
      <div className="mx-auto max-w-4xl px-5 py-16 md:px-8 md:py-24 min-[1400px]:max-w-5xl">
        <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest">
          <Rayo oscuro={oscuro} /> Capítulo {n}
        </p>
        <h2 id={`${id}-titulo`} className="mt-3 text-3xl font-bold md:text-4xl">{titulo}</h2>
        <div className="mt-8 space-y-10">{children}</div>
      </div>
    </section>
  );
}

export function Subtitulo({ children }: { children: ReactNode }) {
  return <h3 className="text-xl font-semibold">{children}</h3>;
}

export function Parrafo({ children, oscuro = false }: { children: ReactNode; oscuro?: boolean }) {
  return <p className={`max-w-prose leading-relaxed ${oscuro ? "text-niebla/90" : "text-tinta/90"}`}>{children}</p>;
}
