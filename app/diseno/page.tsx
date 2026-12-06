import Link from "next/link";
import Cabecera from "./_components/Cabecera";
import Indice, { type Item } from "./_components/Indice";
import { Etiqueta } from "./_components/Piezas";
import { Origen, Referencia, Logotipo, Identidad } from "./_components/Capitulos1a4";
import { Hero, Interfaz, Sistema, Resultado } from "./_components/Capitulos5a8";

const capitulos: Item[] = [
  { id: "origen", n: "01", corto: "Origen", titulo: "Origen" },
  { id: "referencia", n: "02", corto: "Referencia", titulo: "Referencia sectorial y cromática" },
  { id: "logotipo", n: "03", corto: "Logotipo", titulo: "Exploración del logotipo" },
  { id: "identidad", n: "04", corto: "Identidad", titulo: "Identidad visual" },
  { id: "hero", n: "05", corto: "Hero", titulo: "Creación y revisión del hero" },
  { id: "interfaz", n: "06", corto: "Experiencia", titulo: "Del diseño a la experiencia" },
  { id: "sistema", n: "07", corto: "Sistema", titulo: "Sistema visual y componentes" },
  { id: "resultado", n: "08", corto: "Resultado", titulo: "Resultado final" },
];

export default function Diseno() {
  return (
    <div>
      <a href="#portada-titulo" className="saltar">Saltar al contenido</a>
      <Cabecera />
      <Indice items={capitulos} portada="portada" />

      <section id="portada" aria-labelledby="portada-titulo" className="relative overflow-hidden bg-bosque text-niebla">
        <img
          src="/diseno/logo/isotipo.svg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/2 hidden h-[34rem] w-[34rem] -translate-y-1/2 opacity-20 md:block"
        />
        <div className="relative mx-auto max-w-4xl px-5 pb-20 pt-14 md:px-8 md:pb-28 md:pt-20 min-[1400px]:max-w-5xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-lima">Caso de estudio</p>
          <h1 id="portada-titulo" tabIndex={-1} className="mt-3 max-w-3xl text-4xl font-bold leading-tight outline-none md:text-6xl">
            Proceso de diseño e identidad de marca
          </h1>
          <p className="mt-4 max-w-2xl text-xl text-niebla/90 md:text-2xl">
            De la idea inicial a la experiencia digital de Argi Energia.
          </p>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-niebla/80">
            Argi Energia es una marca conceptual de un proyecto de portfolio, con datos ficticios. No es una empresa real y no pertenece a Swap Energía, que aparece solo como referencia del sector.
          </p>

          <nav aria-label="Índice de capítulos" className="mt-10">
            <ol className="grid gap-2 sm:grid-cols-2">
              {capitulos.map((c) => (
                <li key={c.id}>
                  <a href={`#${c.id}`} className="flex gap-3 rounded-lg border border-lima/40 px-4 py-3 text-niebla hover:border-lima focus-visible:outline-lima">
                    <span className="tabular-nums text-lima">{c.n}</span>
                    <span>{c.titulo}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-10 max-w-2xl rounded-xl border border-white/15 p-4 text-sm leading-relaxed">
            <p className="font-semibold">Cómo leer este documento</p>
            <p className="mt-1 text-niebla/80">Cada imagen y cada afirmación indica de dónde sale:</p>
            <ul className="mt-2 space-y-2">
              <li><Etiqueta tipo="evidencia" oscuro /> archivo o dato comprobable, o lo declarado por el autor.</li>
              <li><Etiqueta tipo="derivado" oscuro /> recorte, exportación o composición hecha a partir de un original.</li>
              <li><Etiqueta tipo="interpretacion" oscuro /> explicación, regla o diagrama redactado al cerrar el caso, no un registro de lo que se pensó entonces.</li>
              <li><Etiqueta tipo="pendiente" oscuro /> material que no se conserva: se indica y no se inventa.</li>
            </ul>
            <p className="mt-3 text-niebla/80">Los capítulos pasan del fondo oscuro al claro como recurso editorial, para separar la creación de la identidad (01 a 04) de su materialización (05 a 08).</p>
          </div>
        </div>
      </section>

      <Origen />
      <Referencia />
      <Logotipo />
      <Identidad />
      <Hero />
      <Interfaz />
      <Sistema />
      <Resultado />

      <footer className="bg-bosque px-5 py-10 text-center text-sm text-niebla/80">
        <p>Proyecto personal de demostración. Marca y datos ficticios.</p>
        <p className="mt-2">
          <Link href="/" className="font-semibold text-lima underline focus-visible:outline-lima">Volver al portal</Link>
        </p>
      </footer>
    </div>
  );
}
