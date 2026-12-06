import Link from "next/link";
import { CircleCheck, Lightbulb, TriangleAlert } from "lucide-react";
import { euros } from "@/lib/calculos";
import type { Recomendacion } from "@/lib/recomendaciones";

const estilo = { alerta: "border-red-300 bg-red-50", aviso: "border-amber-300 bg-amber-50", ok: "border-emerald-300 bg-emerald-50" };
const etiqueta = { alerta: "Importante", aviso: "Sugerencia", ok: "Todo en orden" };

export default function TarjetaRecomendacion({ r, compacta = false }: { r: Recomendacion; compacta?: boolean }) {
  const Icono = r.nivel === "alerta" ? TriangleAlert : r.nivel === "ok" ? CircleCheck : Lightbulb;
  return (
    <article className={`rounded-xl border p-4 ${estilo[r.nivel]}`}>
      <h3 className="flex items-center gap-2 font-semibold"><Icono size={18} aria-hidden /> {r.titulo} <span className="ml-auto rounded-full bg-white/70 px-2 py-0.5 text-xs font-normal">{etiqueta[r.nivel]}</span></h3>
      <dl className="mt-2 space-y-1 text-sm">
        <div><dt className="inline font-semibold">Qué ocurre: </dt><dd className="inline">{r.problema}</dd></div>
        <div><dt className="inline font-semibold">Qué hacer: </dt><dd className="inline">{r.accion}</dd></div>
        {r.ahorroMensual !== null && <div><dt className="inline font-semibold">Ahorro estimado: </dt><dd className="inline">{euros(r.ahorroMensual)} al mes (simulado)</dd></div>}
        {!compacta && <div><dt className="inline font-semibold">Período analizado: </dt><dd className="inline">{r.periodo}</dd></div>}
        {!compacta && <div><dt className="inline font-semibold">Supuestos: </dt><dd className="inline">{r.supuestos}</dd></div>}
      </dl>
      {r.enlace && <Link href={r.enlace.href} className="mt-2 inline-block text-sm font-semibold underline">{r.enlace.texto}</Link>}
    </article>
  );
}
