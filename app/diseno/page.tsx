import { Card } from "@/components/ui/Card";

const colores = [["Noche", "#0b1417"], ["Turquesa", "#1fcbb8"], ["Niebla", "#f4f7f7"], ["Tinta", "#162023"]];

const proceso = [
  { archivo: "01-fotografia-original", titulo: "1. Fotografía original", texto: "Foto de cottonbro studio (Pexels), sin modificar." },
  { archivo: "02-hero-base", titulo: "2. Recorte y composición", texto: "Lienzo de 2400 × 720 px, pensado para la franja visible del Hero." },
  { archivo: "03-hero-tratamiento", titulo: "3. Tratamiento", texto: "Ajustes de brillo, contraste y saturación, tinte turquesa y degradado con máscara." },
  { archivo: "04-hero-final", titulo: "4. Composición final", texto: "Gráfico de consumo con los datos de junio a noviembre de la demo." },
  { archivo: "05-hero-estructura-capas", titulo: "Estructura de capas", texto: "Grupos separados y sin acoplar." },
  { archivo: "06-hero-comparativa", titulo: "Comparativa", texto: "Sin y con el grupo de color y degradados." },
];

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
        <h2 className="mb-3 font-semibold">Logo</h2>
        <div className="rounded-xl bg-bosque p-6">
          <img src="/brand/logo.svg" alt="Logotipo de Argi Energia" className="h-12" />
        </div>
      </Card>
      <Card>
        <h2 className="font-semibold">Imagen del Hero</h2>
        <p className="mb-4 mt-1 text-sm">Compuesta en Photopea, con operaciones hechas desde la interfaz y mediante scripts. Pulsa una captura para verla completa.</p>
        <div className="grid gap-6 md:grid-cols-2">
          {proceso.map((p) => (
            <figure key={p.archivo}>
              <a href={`/diseno/${p.archivo}.png`} target="_blank" rel="noreferrer">
                <img src={`/diseno/${p.archivo}.png`} alt={`Captura de Photopea: ${p.titulo}`} loading="lazy" className="w-full rounded-xl border" />
              </a>
              <figcaption className="mt-2 text-sm"><strong>{p.titulo}.</strong> {p.texto}</figcaption>
            </figure>
          ))}
        </div>
      </Card>
      <Card>
        <h2 className="font-semibold">Herramientas</h2>
        <p>Next.js, TypeScript, Tailwind CSS, iconos Lucide, Recharts, Motion y Photopea.</p>
      </Card>
    </>
  );
}
