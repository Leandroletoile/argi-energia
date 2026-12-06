import Figura from "./Figura";
import { Aclaracion, Capitulo, Etiqueta, Parrafo, Subtitulo } from "./Piezas";
import GuiaIdentidad from "./Guia";

const L = "/diseno/logo";
const R = "/diseno/references";

export function Origen() {
  return (
    <Capitulo id="origen" n="01" titulo="Origen" oscuro>
      <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
        <div className="space-y-6">
          <p className="text-4xl font-bold leading-tight md:text-5xl">
            «Argi» significa <span className="text-lima">luz</span> en euskera.
          </p>
          <p><Etiqueta tipo="evidencia" oscuro>declarado por el autor</Etiqueta></p>
          <Parrafo oscuro>
            El nombre procede del término vasco <i>argi</i>. El concepto creativo que lo acompaña es <b>«La energía, más clara»</b>.
          </Parrafo>
          <p><Etiqueta tipo="evidencia" oscuro>declarado por el autor</Etiqueta></p>
          <Parrafo oscuro>
            La luz es a la vez la energía y la posibilidad de hacer visible lo que suele resultar confuso. De ahí el concepto: transformar información que suele ser compleja (consumos, facturas, tarifas y gastos) en una experiencia clara, transparente y accesible.
          </Parrafo>
          <p><Etiqueta tipo="interpretacion" oscuro>justificación conceptual del proyecto</Etiqueta></p>
        </div>
        <img src={`${L}/isotipo.svg`} alt="Isotipo de Argi Energia: una letra A turquesa con un rayo claro como travesaño" width={160} height={160} className="h-32 w-32 md:h-40 md:w-40" />
      </div>

      <div className="space-y-3">
        <Subtitulo>Cómo se conecta el concepto con el producto</Subtitulo>
        <p><Etiqueta tipo="interpretacion" oscuro>lectura redactada ahora</Etiqueta></p>
        <Parrafo oscuro>
          «Más clara» se puede leer en lo que el portal hace, no solo en lo que dice la marca. La aplicación muestra el consumo, una factura estimada con una barra de progreso y recomendaciones personalizadas, y explica kW, kWh y tarifa con un glosario en toda la interfaz.
        </Parrafo>
        <Parrafo oscuro>
          Esa claridad es el hilo de todo el caso: el logotipo la expresa con un destello, la paleta con un orden de tonos y la interfaz con la forma de organizar la información.
        </Parrafo>
        <Parrafo oscuro>
          Es una justificación redactada para explicar el proyecto, no el registro de lo que se pensó en cada decisión.
        </Parrafo>
      </div>
      <div className="space-y-3">
        <Subtitulo>Por qué «Argi»</Subtitulo>
        <p><Etiqueta tipo="interpretacion" oscuro>justificación conceptual del proyecto</Etiqueta></p>
        <Parrafo oscuro>
          Un nombre en euskera da raíz y carácter propio a una marca de energía, y su significado ya contiene la promesa: la luz como imagen de lo que se entiende de un vistazo. Es corto, de dos sílabas, fácil de pronunciar y de recordar, y empieza por A, la letra con la que se construirá el símbolo. El nombre y la identidad visual salen así de la misma idea.
        </Parrafo>
        <Parrafo oscuro>
          La aplicación mantiene esa raíz en un detalle comprobable: la clienta de demostración, Ane Etxeberria, vive en Donostia.
        </Parrafo>
      </div>
    </Capitulo>
  );
}

export function Referencia() {
  const filas = [
    ["Fondo oscuro", "#000000", "#0B1417 («bosque»): un negro con matiz azul verdoso"],
    ["Acento", "#1FCCBA", "#1FCBB8 («lima», mostrado como Turquesa): valor propio, 1 y 2 unidades de diferencia en los canales verde y azul"],
    ["Superficie y texto", "Blanco y #454545", "#F4F7F7 («niebla») y #162023 («tinta»)"],
    ["Tipografía", "Source Sans Pro y Helvetica Neue LT", "system-ui en la interfaz; nombre del logo en Inter, en minúsculas"],
    ["Marca", "Símbolo en zigzag y «SWAP» en mayúsculas", "Letra A con travesaño-rayo y «argi energia»"],
    ["Imagen principal", "Fotografía oscurecida a ancho completo", "Hero propio compuesto en Photopea (capítulo 05)"],
  ];
  return (
    <Capitulo id="referencia" n="02" titulo="Referencia sectorial y cromática" oscuro={false}>
      <div className="space-y-3">
        <p><Etiqueta tipo="evidencia">declarado por el autor</Etiqueta></p>
        <Parrafo>
          Antes de definir la identidad se observó una empresa real del sector, <b>Swap Energía</b>, por su comunicación, su lenguaje visual y, sobre todo, el uso de fondos oscuros con acentos turquesa. Esa referencia orientó una dirección cromática. Argi definió después sus propios valores, su logotipo y su hero.
        </Parrafo>
        <p className="text-sm text-tinta/80">
          Fuente: <a href="https://www.swapenergia.com/" className="underline" rel="noreferrer">swapenergia.com</a>, consulta del 6 de diciembre de 2026 con la ventana a 1440 px.
        </p>
      </div>

      <div className="space-y-3">
        <Subtitulo>Lo observado frente a las decisiones de Argi</Subtitulo>
        <p><Etiqueta tipo="evidencia">valores leídos de la página y del código</Etiqueta></p>
        <div className="overflow-x-auto rounded-xl border border-black/10 bg-white">
          <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
            <caption className="sr-only">Comparación entre lo observado en la referencia y lo implementado en Argi</caption>
            <thead>
              <tr className="border-b border-black/10 bg-tinta text-niebla">
                <th scope="col" className="p-3">Aspecto</th>
                <th scope="col" className="p-3">Referencia observada</th>
                <th scope="col" className="p-3">Argi</th>
              </tr>
            </thead>
            <tbody>
              {filas.map(([a, r, g]) => (
                <tr key={a} className="border-b border-black/10 align-top last:border-0">
                  <th scope="row" className="p-3 font-semibold">{a}</th>
                  <td className="p-3">{r}</td>
                  <td className="p-3">{g}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p><Etiqueta tipo="interpretacion">decisión verificable</Etiqueta></p>
        <Parrafo>
          El turquesa solo alcanza contraste suficiente sobre fondos oscuros: 9,14:1 sobre #0B1417 frente a 1,89:1 sobre #F4F7F7. Por eso Argi usa el turquesa como acento sobre oscuro, tinta para el texto sobre claro y una variante del logo para fondo claro con un turquesa más oscuro (#0E8F82).
        </Parrafo>
      </div>

      <div className="space-y-3">
        <Subtitulo>Recortes de la referencia</Subtitulo>
        <div className="grid gap-4 md:grid-cols-3">
          <Figura src={`${R}/swap-01-cabecera-y-hero.webp`} alt="Recorte de la cabecera y la imagen principal de la web de la referencia, con fondo oscuro y un botón turquesa" ancho={1200} alto={510} pie={<><Etiqueta tipo="derivado">recorte</Etiqueta> Cabecera e imagen principal.</>} />
          <Figura src={`${R}/swap-02-llamada-a-enviar-factura.webp`} alt="Recorte de la llamada a enviar la factura en la web de la referencia" ancho={1200} alto={255} pie={<><Etiqueta tipo="derivado">recorte</Etiqueta> Llamada a enviar la factura.</>} />
          <Figura src={`${R}/swap-03-productos.webp`} alt="Recorte de la sección de productos de la web de la referencia" ancho={1200} alto={416} pie={<><Etiqueta tipo="derivado">recorte</Etiqueta> Productos.</>} />
        </div>
        <p className="text-sm text-tinta/80">Recortes reducidos de capturas del 6 de diciembre de 2026, mostrados como referencia con la fuente indicada.</p>
      </div>

      <p className="max-w-prose text-sm leading-relaxed text-tinta/80">
        <b>Límites.</b> Argi no reutiliza ningún recurso de identidad de Swap Energía (logotipo, textos o imágenes), no pertenece a esa empresa y no tiene relación con ella.
      </p>
    </Capitulo>
  );
}

export function Logotipo() {
  const filas = [
    ["A · Órbita", "Un arco circular abierto en turquesa con un rayo claro en el centro. Nombre en una tipografía geométrica ancha."],
    ["C · Pulso", "Un punto claro y tres barras redondeadas ascendentes en tres tonos de turquesa. Nombre en una sans-serif geométrica."],
  ];
  return (
    <Capitulo id="logotipo" n="03" titulo="Exploración del logotipo" oscuro>
      <Parrafo oscuro>
        Se exploraron tres direcciones, A, B y C. Solo la B es el logotipo del producto; A y C quedaron como alternativas exploradas.
      </Parrafo>

      <Figura
        oscuro
        src={`${L}/propuestas.png`}
        alt="Lámina comparativa con las tres propuestas de logotipo: A Órbita, B Travesaño de luz y C Pulso, sobre fondo oscuro"
        ancho={1600}
        alto={1200}
        pie={<><Etiqueta tipo="evidencia" oscuro>la lámina existe</Etiqueta> Lámina comparativa de las tres propuestas, generada con un script de Python. No es una captura de ninguna herramienta.</>}
      />

      <div className="space-y-4">
        <p className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-lima px-3 py-1 text-sm font-bold uppercase tracking-wider text-bosque">Elegida</span>
          <Etiqueta tipo="evidencia" oscuro>declarado por el autor</Etiqueta>
        </p>
        <h3 className="text-2xl font-bold md:text-3xl">B · Travesaño de luz</h3>
        <div className="rounded-2xl border-2 border-lima p-2 md:p-3">
          <Figura oscuro src={`${L}/propuesta-b-travesano-de-luz.webp`} alt="Propuesta B: la letra A en turquesa con un rayo claro como travesaño, junto al nombre argi energia" ancho={1600} alto={400} pie={<><Etiqueta tipo="derivado" oscuro>recorte de la lámina</Etiqueta> La letra A en turquesa, con un travesaño en forma de rayo en tono claro. Nombre en una sans-serif neutra.</>} />
        </div>
        <Etiqueta tipo="interpretacion" oscuro>características observables</Etiqueta>
        <ul className="max-w-prose list-disc space-y-1 pl-5 text-niebla/90">
          <li>La inicial es el propio símbolo.</li>
          <li>Está construida con dos formas y dos colores: la letra y el travesaño-rayo.</li>
          <li>El isotipo funciona aislado como favicon y se lee a 16 px (capítulo 04).</li>
        </ul>
        <div className="space-y-2 pt-2">
          <h4 className="font-semibold">Por qué B encaja con el concepto</h4>
          <Etiqueta tipo="interpretacion" oscuro>justificación conceptual del proyecto</Etiqueta>
          <Parrafo oscuro>
            En A y en C la energía se resuelve con una imagen conocida: un círculo con un rayo y un gráfico de barras. B parte del nombre: «argi» empieza por A, y esa A lleva dentro el destello. La inicial y el símbolo son la misma figura.
          </Parrafo>
          <Parrafo oscuro>
            El travesaño en forma de rayo dice «electricidad»; al ocupar el lugar del trazo que une las dos patas, también dice «luz», el significado de <i>argi</i>. El turquesa de la letra y el tono claro del rayo separan lo que se ve de un vistazo de lo que se descubre al mirar. Es la única de las tres propuestas en la que nombre y símbolo no se pueden separar.
          </Parrafo>
          <Parrafo oscuro>
            La construcción refuerza esa lectura. La A es una figura de base ancha y vértice estrecho, estable y reconocible, y el rayo ocupa el lugar del travesaño sin añadir ningún trazo ajeno a la letra, así que la A sigue leyéndose como A. El nombre en minúsculas, con «argi» en negrita y «energia» en peso normal, pone primero la marca y después la categoría.
          </Parrafo>
        </div>
      </div>

      <div className="space-y-3">
        <Subtitulo>Alternativas exploradas</Subtitulo>
        <div className="grid gap-6 md:grid-cols-2">
          <Figura oscuro src={`${L}/propuesta-a-orbita.webp`} alt="Propuesta A: un arco circular abierto en turquesa con un rayo claro en el centro" ancho={1600} alto={400} pie={<><Etiqueta tipo="derivado" oscuro>recorte</Etiqueta> <b>{filas[0][0]}.</b> {filas[0][1]}</>} />
          <Figura oscuro src={`${L}/propuesta-c-pulso.webp`} alt="Propuesta C: un punto claro y tres barras redondeadas ascendentes en tonos de turquesa" ancho={1600} alto={400} pie={<><Etiqueta tipo="derivado" oscuro>recorte</Etiqueta> <b>{filas[1][0]}.</b> {filas[1][1]}</>} />
        </div>
      </div>

      <div className="space-y-2 text-sm text-niebla/80">
        <p><Etiqueta tipo="evidencia" oscuro>declarado por el autor</Etiqueta> Scissor Studio fue la herramienta de la exploración de identidad: propuestas A, B y C, desarrollo de alternativas y selección del logotipo.</p>
        <Aclaracion oscuro>No se conservan capturas ni archivos de Scissor Studio. La lámina de propuestas y los SVG finales se generaron con el script de Python <code>gen.py</code>, no con esa herramienta.</Aclaracion>
      </div>
    </Capitulo>
  );
}

const A = "M41.6 16 L54.4 16 L81.6 80 L64 80 L48 40 L32 80 L14.4 80 Z";
const RAYO = "M31.2 67.2 L51.2 52 L50 60.8 L66.4 56 L46.4 72 L47.6 63.2 Z";

function Isotipo({ capas, titulo }: { capas: ("a" | "rayo")[]; titulo: string }) {
  return (
    <svg viewBox="0 0 96 96" role="img" aria-label={titulo} className="h-28 w-28">
      <rect width="96" height="96" rx="21" fill="#0B1417" />
      {capas.includes("a") && <path d={A} fill="#1FCBB8" />}
      {capas.includes("rayo") && <path d={RAYO} fill="#F4F7F7" />}
    </svg>
  );
}

export function Identidad() {
  const variantes = [
    { f: "logo-principal.svg", fondo: "bg-bosque", w: 436, h: 96, t: "Logotipo principal", d: "Fondos oscuros. Letra A #1FCBB8; travesaño y nombre #F4F7F7. Idéntico a public/brand/logo.svg, el que usa la aplicación.", alt: "Logotipo principal de Argi Energia sobre fondo oscuro" },
    { f: "logo-fondo-claro.svg", fondo: "bg-white border border-black/10", w: 436, h: 96, t: "Fondo claro", d: "Letra A #0E8F82; travesaño y nombre #162023. Un turquesa más oscuro para que se lea sobre claro.", alt: "Logotipo de Argi Energia para fondo claro" },
    { f: "logo-monocromatico.svg", fondo: "bg-white border border-black/10", w: 436, h: 96, t: "Monocromático", d: "Una sola tinta, #162023, para usos de una tinta.", alt: "Logotipo monocromático de Argi Energia" },
  ];
  const contrastes = [
    ["Niebla sobre bosque", "17,3", "Válido para texto"],
    ["Turquesa sobre bosque", "9,14", "Válido para texto"],
    ["Turquesa sobre tinta", "8,14", "Válido para texto"],
    ["Tinta sobre niebla", "15,41", "Válido para texto"],
    ["Tinta sobre blanco", "16,6", "Válido para texto"],
    ["#0E8F82 sobre niebla", "3,7", "Solo títulos grandes y elementos gráficos"],
    ["Turquesa sobre blanco", "2,04", "No válido para texto"],
    ["Turquesa sobre niebla", "1,89", "No válido para texto"],
  ];
  const tokens = [["bosque", "Noche", "#0B1417", "#F4F7F7", "Estabilidad y confianza"], ["lima", "Turquesa", "#1FCBB8", "#0B1417", "Energía y dinamismo"], ["niebla", "Niebla", "#F4F7F7", "#162023", "Legibilidad y claridad"], ["tinta", "Tinta", "#162023", "#F4F7F7", "Texto de la misma familia"]];
  return (
    <Capitulo id="identidad" n="04" titulo="Identidad visual" oscuro={false}>
      <Parrafo>
        La identidad se concreta en cuatro variantes del logotipo, un isotipo construido con dos formas, una paleta de cuatro colores y la tipografía del sistema. Los archivos del paquete de marca se generaron con un script el 4 de diciembre de 2026.
      </Parrafo>

      <div className="space-y-4">
        <Subtitulo>Variantes del logotipo</Subtitulo>
        <div className="grid gap-5 md:grid-cols-2">
          {variantes.map((v) => (
            <figure key={v.f}>
              <div className={`flex items-center justify-center rounded-xl p-6 ${v.fondo}`}>
                <img src={`${L}/${v.f}`} alt={v.alt} width={v.w} height={v.h} loading="lazy" className="h-12 w-auto" />
              </div>
              <figcaption className="mt-2 text-sm leading-relaxed text-tinta/80"><Etiqueta tipo="evidencia">valores leídos del SVG</Etiqueta> <b>{v.t}.</b> {v.d}</figcaption>
            </figure>
          ))}
          <figure>
            <div className="flex items-center justify-center rounded-xl bg-niebla p-6 ring-1 ring-black/10">
              <img src={`${L}/isotipo.svg`} alt="Isotipo de Argi Energia sobre fondo oscuro con esquinas redondeadas" width={96} height={96} loading="lazy" className="h-14 w-14" />
            </div>
            <figcaption className="mt-2 text-sm leading-relaxed text-tinta/80"><Etiqueta tipo="evidencia">valores leídos del SVG</Etiqueta> <b>Isotipo.</b> Favicon y usos pequeños. Fondo #0B1417 con esquinas de radio 21. Idéntico a app/icon.svg.</figcaption>
          </figure>
        </div>
      </div>

      <div className="space-y-4">
        <Subtitulo>Construcción del isotipo</Subtitulo>
        <p><Etiqueta tipo="derivado">trazados reales del SVG, separados</Etiqueta></p>
        <div className="flex flex-wrap items-end gap-6">
          <figure className="text-center text-sm"><Isotipo capas={["a"]} titulo="Capa letra-a: la letra A en turquesa" /><figcaption className="mt-1">1 · <code>letra-a</code></figcaption></figure>
          <span aria-hidden="true" className="pb-10 text-2xl">+</span>
          <figure className="text-center text-sm"><Isotipo capas={["rayo"]} titulo="Capa travesano-rayo: el rayo claro" /><figcaption className="mt-1">2 · <code>travesano-rayo</code></figcaption></figure>
          <span aria-hidden="true" className="pb-10 text-2xl">=</span>
          <figure className="text-center text-sm"><Isotipo capas={["a", "rayo"]} titulo="Isotipo completo" /><figcaption className="mt-1">Isotipo</figcaption></figure>
        </div>
        <Parrafo>El nombre «argi energia» está convertido a curvas: «argi» en peso 700 y «energia» en peso 400, con Inter según el script de generación.</Parrafo>
      </div>

      <div className="space-y-4">
        <Subtitulo>El isotipo como favicon</Subtitulo>
        <div className="flex flex-wrap items-end gap-6 rounded-xl bg-white p-5 ring-1 ring-black/10">
          {[128, 64, 48, 32, 16].map((t) => (
            <figure key={t} className="text-center text-sm">
              <img src={`${L}/isotipo.svg`} alt={`Isotipo a ${t} píxeles`} width={t} height={t} loading="lazy" className="mx-auto" />
              <figcaption className="mt-1 tabular-nums">{t} px</figcaption>
            </figure>
          ))}
        </div>
        <Figura src={`${L}/preview.png`} alt="Lámina de presentación con las variantes del logotipo sobre fondos oscuro, claro y blanco, y el isotipo a cinco tamaños" ancho={1800} alto={1350} pie={<><Etiqueta tipo="evidencia">lámina generada con el script</Etiqueta> No es una captura de pantalla.</>} />
      </div>

      <div className="space-y-4">
        <Subtitulo>Paleta</Subtitulo>
        <p><Etiqueta tipo="evidencia">cuatro tokens de app/globals.css</Etiqueta></p>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {tokens.map(([t, n, hex, texto, sig]) => (
            <li key={t} className="rounded-xl border border-black/10 p-4" style={{ background: hex, color: texto }}>
              <b className="block">{n}</b>
              <code className="text-xs">{t}</code>
              <span className="block text-sm">{hex}</span>
              <span className="mt-2 block text-sm font-semibold">{sig}</span>
            </li>
          ))}
        </ul>
        <Parrafo>
          Los tonos oscuros transmiten estabilidad y confianza, los turquesas representan la energía y el dinamismo, y los tonos claros favorecen la lectura. El turquesa es el único color vivo y se reserva para lo que debe verse primero: la luz de la marca.
        </Parrafo>
        <p><Etiqueta tipo="interpretacion">justificación conceptual del proyecto</Etiqueta></p>
        <div className="overflow-x-auto rounded-xl border border-black/10 bg-white">
          <table className="w-full min-w-[30rem] border-collapse text-left text-sm">
            <caption className="sr-only">Contrastes de color según WCAG</caption>
            <thead><tr className="bg-tinta text-niebla"><th scope="col" className="p-3">Combinación</th><th scope="col" className="p-3">Contraste</th><th scope="col" className="p-3">Uso</th></tr></thead>
            <tbody>
              {contrastes.map(([c, r, u]) => (
                <tr key={c} className="border-b border-black/10 last:border-0"><th scope="row" className="p-3 font-semibold">{c}</th><td className="p-3 tabular-nums">{r}:1</td><td className="p-3">{u}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-tinta/80"><Etiqueta tipo="evidencia">calculado</Etiqueta> Contrastes WCAG calculados con los valores hexadecimales. El turquesa se usa como texto solo sobre fondos oscuros. #0E8F82 aparece únicamente en la variante de logo para fondo claro; no es un token de la aplicación.</p>
      </div>

      <div className="space-y-3">
        <Subtitulo>Tipografía</Subtitulo>
        <Parrafo>La interfaz usa <code>system-ui, sans-serif</code>: no carga ninguna fuente propia, así que la letra concreta depende del sistema del lector. El nombre del logotipo está dibujado con Inter.</Parrafo>
        <p className="text-2xl" style={{ fontFamily: "system-ui, sans-serif" }}>La energía, más clara.</p>
      </div>
      <GuiaIdentidad />
    </Capitulo>
  );
}
