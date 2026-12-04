import { Card } from "@/components/ui/Card";

const colores = [["Noche", "#0b1417"], ["Turquesa", "#1fcbb8"], ["Niebla", "#f4f7f7"], ["Tinta", "#162023"]];

export default function Diseno() {
  return (
    <>
      <h1 className="text-3xl font-bold text-bosque">Guía de estilo</h1>
      <Card>
        <h2 className="mb-3 font-semibold">Paleta</h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {colores.map(([n, c]) => (
            <li key={c}><div className="h-20 rounded-xl border" style={{ background: c }} />{n} · {c}</li>
          ))}
        </ul>
      </Card>
      <Card>
        <h2 className="font-semibold">Logo e imágenes</h2>
        <p>Pendiente: proceso del logo y foto antes y después.</p>
      </Card>
      <Card>
        <h2 className="font-semibold">Herramientas y apoyos</h2>
        <p>Next.js, TypeScript, Tailwind CSS, iconos Lucide, Recharts y Motion.</p>
      </Card>
    </>
  );
}
