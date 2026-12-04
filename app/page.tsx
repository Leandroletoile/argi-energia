import Link from "next/link";
import { Zap, Euro, PlugZap, CalendarDays, PiggyBank, ReceiptText, TriangleAlert, Lightbulb } from "lucide-react";
import ConsumoChart from "@/components/ConsumoChart";
import StatCard from "@/components/StatCard";
import { Card } from "@/components/ui/Card";
import { consumo, diario, facturas, suministro, tarifas, titular } from "@/lib/data";
import { calcularFactura, diasInusuales, euros, numero, variacion } from "@/lib/calculos";

const accesos = [
  { href: "/consumo", texto: "Analizar consumo" },
  { href: "/comparador", texto: "Comparar tarifas" },
  { href: "/facturas", texto: "Ver facturas" },
  { href: "/cuenta", texto: "Editar mis datos" },
];

export default function Home() {
  const actual = consumo[consumo.length - 1].kwh;
  const cambio = variacion(actual, consumo[consumo.length - 2].kwh);
  const estimado = calcularFactura(tarifas[0], actual, suministro.potencia).total;
  const mejor = Math.min(...tarifas.map((t) => calcularFactura(t, actual, suministro.potencia).total));
  const alertas = diasInusuales(diario);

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
        <StatCard label="Consumo en noviembre" valor={`${actual} kWh`} detalle={`${cambio > 0 ? "▲" : "▼"} ${Math.abs(cambio)} % frente a octubre`} Icon={Zap} />
        <StatCard label="Próxima factura estimada" valor={euros(estimado)} detalle="Con impuestos de ejemplo" Icon={Euro} />
        <StatCard label="Potencia contratada" valor={`${numero(suministro.potencia)} kW`} Icon={PlugZap} />
        <StatCard label="Próxima facturación" valor={suministro.proximaFactura} Icon={CalendarDays} />
        <StatCard label="Última factura" valor={facturas[0].estado} detalle={euros(facturas[0].importe)} Icon={ReceiptText} />
        <StatCard label="Ahorro posible al mes" valor={euros(estimado - mejor)} detalle="Cambiando de tarifa (simulado)" Icon={PiggyBank} />
      </div>

      <Card>
        <h2 className="mb-4 font-semibold">Evolución del consumo</h2>
        <ConsumoChart data={consumo} x="mes" series={[{ key: "kwh", nombre: "Consumo", color: "#1fcbb8" }]} />
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <h2 className="flex items-center gap-2 font-semibold"><TriangleAlert size={18} aria-hidden /> Alertas</h2>
          <p className="mt-2">{alertas.length ? `${alertas.length} días de noviembre superaron tu media en más de un 25 %: ${alertas.map((d) => d.dia).join(", ")}.` : "Sin consumos inusuales."}</p>
        </Card>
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
