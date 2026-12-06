import datos from "../_datos/capas-psd.json";

type Capa = { tipo: "grupo" | "capa"; nombre: string; nivel: number; visible: boolean; opacidad: number; modo?: string; mascara?: boolean };
const modos: Record<string, string> = { norm: "Normal", sLit: "Luz suave" };

// Árbol de capas de hero-03-final.psd, leído del propio archivo (12 capas en 5 grupos)
export default function ArbolCapas() {
  const capas = (datos as unknown as Record<string, { capas: Capa[] }>)["hero-03-final.psd"].capas;
  return (
    <ul className="rounded-xl border border-white/15 bg-white/5 p-3 font-mono text-[0.8rem] leading-relaxed">
      {capas.map((c, i) => {
        const detalles = [
          c.tipo === "capa" && c.modo ? modos[c.modo] ?? c.modo : null,
          c.tipo === "capa" ? `${c.opacidad} %` : null,
          c.mascara ? "con máscara" : null,
          !c.visible ? "oculta" : null,
        ].filter(Boolean).join(" · ");
        return (
          <li key={i} style={{ paddingLeft: `${c.nivel * 1.25}rem` }} className={c.tipo === "grupo" ? "mt-1 font-bold text-lima" : "text-niebla/90"}>
            <span aria-hidden="true">{c.tipo === "grupo" ? "▾ " : "▫ "}</span>
            {c.tipo === "grupo" ? <span className="sr-only">Grupo: </span> : null}
            {c.nombre}
            {detalles ? <span className="text-niebla/70"> ({detalles})</span> : null}
          </li>
        );
      })}
    </ul>
  );
}
