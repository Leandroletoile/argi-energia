import Link from "next/link";
import { AlertasInicio, EvolucionInicio, PanelFactura, RecomendacionesInicio, TarjetasSecundarias } from "@/components/InicioSimulado";
import ResumenFactura from "@/components/ResumenFactura";
import { titular } from "@/lib/data";

const accesos = [
  { href: "/consumo", texto: "Analizar consumo" },
  { href: "/comparador", texto: "Comparar tarifas" },
  { href: "/facturas", texto: "Ver facturas" },
  { href: "/cuenta", texto: "Mi contrato" },
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden rounded-2xl bg-bosque text-white">
        <img src="/brand/hero.webp" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="relative bg-linear-to-r from-black/80 via-black/65 to-black/40 p-8 xl:from-black/75 xl:via-black/60 xl:to-transparent">
          <h1 className="text-3xl font-semibold">Hola, {titular.nombre.split(" ")[0]}</h1>
          <p>Este es el resumen de tu energía. Los datos del contador, los precios y los importes son simulados.</p>
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-3">
        <PanelFactura />
        <ResumenFactura />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <TarjetasSecundarias />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <RecomendacionesInicio />
        <AlertasInicio />
      </div>

      <EvolucionInicio />

      <nav aria-label="Accesos rápidos" className="grid gap-3 sm:grid-cols-4">
        {accesos.map((a) => (
          <Link key={a.href} href={a.href} className="rounded-xl bg-bosque p-4 text-center text-white transition hover:-translate-y-0.5">{a.texto}</Link>
        ))}
      </nav>
    </>
  );
}
