import Link from "next/link";
import { PlugZap, CalendarDays, Lightbulb } from "lucide-react";
import { AlertasInicio, EvolucionInicio, TarjetasSimuladas } from "@/components/InicioSimulado";
import StatCard from "@/components/StatCard";
import ResumenFactura from "@/components/ResumenFactura";
import { Card } from "@/components/ui/Card";
import { suministro, titular } from "@/lib/data";
import { numero } from "@/lib/calculos";

const accesos = [
  { href: "/consumo", texto: "Analizar consumo" },
  { href: "/comparador", texto: "Comparar tarifas" },
  { href: "/facturas", texto: "Ver facturas" },
  { href: "/cuenta", texto: "Editar mis datos" },
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden rounded-2xl bg-bosque text-white">
        <img src="/brand/hero.webp" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="relative bg-linear-to-r from-black/70 via-black/30 to-transparent p-8">
          <h1 className="text-3xl font-semibold">Hola, {titular.nombre.split(" ")[0]}</h1>
          <p>Este es el resumen de tu energía.</p>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <TarjetasSimuladas />
        <StatCard label="Potencia contratada" valor={`${numero(suministro.potencia)} kW`} Icon={PlugZap} />
        <StatCard label="Próxima facturación" valor={suministro.proximaFactura} Icon={CalendarDays} />
        <ResumenFactura />
      </div>

      <EvolucionInicio />

      <div className="grid gap-4 md:grid-cols-2">
        <AlertasInicio />
        <Card>
          <h2 className="flex items-center gap-2 font-semibold"><Lightbulb size={18} aria-hidden /> Recomendación</h2>
          <p className="mt-2">Programa lavadora y lavavajillas en horas valle.</p>
          <Link href="/eficiencia" className="underline">Ver más consejos</Link>
        </Card>
      </div>

      <nav aria-label="Accesos rápidos" className="grid gap-3 sm:grid-cols-4">
        {accesos.map((a) => (
          <Link key={a.href} href={a.href} className="rounded-xl bg-bosque p-4 text-center text-white transition hover:-translate-y-0.5">{a.texto}</Link>
        ))}
      </nav>
    </>
  );
}
