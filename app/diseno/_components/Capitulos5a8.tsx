import Figura from "./Figura";
import ArbolCapas from "./ArbolCapas";
import VisorHero, { type Etapa } from "./VisorHero";
import SelectorVista from "./SelectorVista";
import { Capitulo, Etiqueta, Limitacion, MarcoPendiente, Parrafo, Subtitulo } from "./Piezas";
import { rutaCaptura } from "../_datos/capturas";

const H = "/diseno/hero";

const etapas: Etapa[] = [
  {
    id: "base",
    titulo: "Base",
    src: `${H}/psd-01-base.webp`,
    alt: "Base del hero: una persona sostiene un teléfono sobre un fondo oscuro, sin tratamiento",
    ancho: 2400,
    alto: 720,
    origen: <Etiqueta tipo="derivado" oscuro>exportación de hero-01-base.psd</Etiqueta>,
    resumen: "Lienzo de 2400 × 720 px con la fotografía encuadrada y el fondo oscuro.",
    pasos: [
      { metodo: "URL", texto: "Apertura de la fotografía original (3000 × 2000 px) mediante la dirección de Photopea." },
      { metodo: "Script", texto: "Documento nuevo de 2400 × 720 px a 72 ppp y duplicado de la capa." },
      { metodo: "Script", texto: "Mover la fotografía a x = 0, y = −992, sin escalar, para encuadrar el móvil." },
      { metodo: "Script", texto: "Capa de fondo con relleno #0B1417." },
      { metodo: "Script", texto: "Grupo con una guía oculta de la zona visible: franja y 223–497, turquesa al 20 %." },
    ],
  },
  {
    id: "tratamiento",
    titulo: "Tratamiento",
    src: `${H}/psd-02-tratamiento.webp`,
    alt: "El hero tras el tratamiento: foto más contrastada y neutra, con un degradado oscuro a la izquierda y un tinte turquesa suave",
    ancho: 2400,
    alto: 720,
    origen: <Etiqueta tipo="derivado" oscuro>exportación de hero-02-tratamiento.psd</Etiqueta>,
    resumen: "Correcciones, degradado con máscara y tinte turquesa.",
    pasos: [
      { metodo: "Interfaz", texto: "Capa de ajuste Brillo/Contraste: brillo 12, contraste 22." },
      { metodo: "Interfaz", texto: "Capa de ajuste Tono/Saturación: saturación −28." },
      { metodo: "Interfaz", texto: "Relleno de color #0B1417 con una máscara de degradado lineal, de derecha a izquierda: oscuro a la izquierda para el texto, foto visible a la derecha." },
      { metodo: "Script", texto: "Opacidad de la capa de degradado al 90 %, para conservar detalle." },
      { metodo: "Script", texto: "Capa de color #1FCBB8 en modo Luz suave al 18 %, para unificar con la marca." },
    ],
  },
  {
    id: "final",
    titulo: "Composición final",
    src: `${H}/psd-03-final.webp`,
    alt: "Hero final: la fotografía tratada con un gráfico de barras y una curva de consumo en turquesa junto al teléfono",
    ancho: 2400,
    alto: 720,
    origen: <Etiqueta tipo="derivado" oscuro>exportación de hero-03-final.psd</Etiqueta>,
    resumen: "Gráfico de consumo con datos de demostración, de junio a noviembre.",
    pasos: [
      { metodo: "Script", texto: "Seis barras al 55 % con el consumo de demostración: 210, 248, 265, 224, 238 y 290 kWh." },
      { metodo: "Script", texto: "Curva #1FCBB8, puntos #F4F7F7 y línea base al 35 %, como píxeles en capas separadas." },
      { metodo: "Interfaz", texto: "Resplandor exterior en la curva: #1FCBB8, 14 px, 75 %, modo Trama." },
      { metodo: "Script", texto: "Capa negra al 70 %, oculta, para simular la capa que la aplicación superpone." },
    ],
  },
  {
    id: "prueba",
    titulo: "Prueba con capa negra",
    src: `${H}/photopea-a-04-prueba-capa-negra-70.png`,
    alt: "Captura de Photopea con la capa negra al 70 % activada: el gráfico y casi toda la fotografía se pierden",
    ancho: 1228,
    alto: 730,
    origen: <Etiqueta tipo="evidencia" oscuro>captura de Photopea</Etiqueta>,
    resumen: "Con la capa negra al 70 % el gráfico y casi toda la fotografía se pierden.",
    pasos: [
      { metodo: "Script", texto: "Se activa la capa negra de vista previa para comprobar cómo se verá bajo la capa de la aplicación." },
    ],
  },
];

export function Hero() {
  const capturas = [
    ["a-01-base", "Tanda A · base", 1228, 730],
    ["a-02-tratamiento", "Tanda A · tratamiento", 1228, 730],
    ["a-03-composicion-final", "Tanda A · composición final", 1228, 730],
    ["b-01-fotografia-original", "Tanda B · fotografía original", 1228, 674],
    ["b-02-base", "Tanda B · base", 1228, 674],
    ["b-03-tratamiento", "Tanda B · tratamiento", 1228, 674],
    ["b-04-final", "Tanda B · final", 1228, 674],
    ["b-05-estructura-capas", "Tanda B · estructura de capas", 1508, 674],
    ["b-06-comparativa", "Tanda B · comparativa", 1228, 1428],
  ] as const;
  return (
    <Capitulo id="hero" n="05" titulo="Creación del hero en Photopea" oscuro>
      <div className="rounded-2xl border-2 border-lima p-5">
        <p className="mb-2"><Etiqueta tipo="evidencia" oscuro>registro técnico</Etiqueta></p>
        <p className="text-xl font-bold md:text-2xl">Composición automatizada. Ninguna operación fue manual.</p>
        <p className="mt-2 max-w-prose text-niebla/90">
          Cada operación se hizo con una herramienta nativa de Photopea accionada por automatización del navegador (<b>Interfaz</b>) o con un script ejecutado en el editor (<b>Script</b>). La fotografía es de cottonbro studio, en Pexels.
        </p>
      </div>

      <div className="space-y-3">
        <Subtitulo>Secuencia, etapa por etapa</Subtitulo>
        <VisorHero etapas={etapas} />
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-3">
          <Subtitulo>Estructura de capas</Subtitulo>
          <p><Etiqueta tipo="derivado" oscuro>leído de hero-03-final.psd</Etiqueta></p>
          <ArbolCapas />
          <p className="text-sm text-niebla/80">12 capas en 5 grupos. Los PSD (tres archivos de 2400 × 720 px, RGB de 8 bits) se conservan fuera del repositorio.</p>
        </div>
        <div className="space-y-6">
          <Figura oscuro src={`${H}/capa-mascara-degradado.webp`} alt="Máscara del degradado: blanca y opaca a la izquierda, que pasa a negro y transparente a la derecha" ancho={2400} alto={720} pie={<><Etiqueta tipo="derivado" oscuro>máscara real exportada</Etiqueta> Opaca a la izquierda y transparente a la derecha.</>} />
          <Figura oscuro src={`${H}/capa-graficos-aislados.webp`} alt="Las cuatro capas del gráfico de consumo aisladas sobre el color de fondo" ancho={430} alto={289} pie={<><Etiqueta tipo="derivado" oscuro>capas aisladas</Etiqueta> Barras, curva, puntos y línea base sobre #0B1417.</>} />
        </div>
      </div>

      <div className="space-y-3">
        <Subtitulo>El resultado en la aplicación</Subtitulo>
        <Figura oscuro src="/brand/hero.webp" alt="Imagen final del hero tal como la usa la aplicación" ancho={2400} alto={720} pie={<><Etiqueta tipo="evidencia" oscuro>public/brand/hero.webp</Etiqueta> Se usa como fondo del banner de Inicio y, al 40 % de opacidad, en la pantalla de acceso.</>} />
        <Parrafo oscuro>
          Su diferencia media con la exportación del PSD final es inferior a 1 sobre 255: es el mismo resultado visual, recomprimido. Sobre la imagen, Inicio superpone un degradado de negro al 70 % a transparente, de izquierda a derecha, que es la capa que la vista previa del PSD simula.
        </Parrafo>
      </div>

      <div className="space-y-2">
        <Subtitulo>Límites</Subtitulo>
        <ul className="max-w-prose list-disc space-y-1 pl-5 text-niebla/90">
          <li>El móvil se ve de canto: no hay pantalla donde insertar el gráfico, que flota a su lado.</li>
          <li>La escala de las barras empieza en 150 kWh y es decorativa: no sirve para leer datos.</li>
          <li>Barras, curva y puntos son píxeles en capas separadas, no vectores.</li>
        </ul>
        <Limitacion oscuro>No se conserva el criterio para elegir la fotografía ni el paso de exportación del PSD a hero.webp, que coincide visualmente con el PSD final.</Limitacion>
        <p className="text-sm text-niebla/80"><Etiqueta tipo="evidencia" oscuro>licencia Pexels</Etiqueta> Se puede usar y editar, la atribución no es obligatoria y no se puede sugerir que la persona retratada respalda el producto.</p>
      </div>

      <details className="rounded-xl border border-white/15 p-4">
        <summary className="cursor-pointer font-semibold focus-visible:outline-lima">Capturas de Photopea ({capturas.length})</summary>
        <p className="mt-3 text-sm text-niebla/80"><Etiqueta tipo="evidencia" oscuro>capturas originales</Etiqueta> Dos tandas: la A, con una sola pestaña de PSD abierta, y la B, con las cuatro pestañas abiertas.</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {capturas.map(([f, t, w, h]) => (
            <Figura key={f} oscuro src={`${H}/photopea-${f}.png`} alt={`Captura de Photopea: ${t}`} ancho={w} alto={h} pie={t} />
          ))}
        </div>
      </details>
    </Capitulo>
  );
}

function Captura({ archivo, alt, tamano, oscuro = false, pie }: { archivo: string; alt: string; tamano: string; oscuro?: boolean; pie: string }) {
  const src = rutaCaptura(archivo);
  return src ? <Figura src={src} alt={alt} oscuro={oscuro} pie={<><Etiqueta tipo="evidencia" oscuro={oscuro}>captura de la aplicación</Etiqueta> {pie}</>} /> : (
    <div>
      <MarcoPendiente archivo={archivo} tamano={tamano} oscuro={oscuro} />
      <p className={`mt-2 text-sm ${oscuro ? "text-niebla/80" : "text-tinta/80"}`}>{pie}</p>
    </div>
  );
}

export function Interfaz() {
  const usos = [
    ["Logotipo en la barra lateral", "140 × 36 px"],
    ["Logotipo en la pantalla de acceso", "170 × 44 px"],
    ["Logotipo en el documento de factura", "150 × 39 px"],
  ];
  return (
    <Capitulo id="interfaz" n="06" titulo="Del diseño a la interfaz" oscuro={false}>
      <Parrafo>
        No hay wireframes ni maquetas previas a la aplicación. El caso de estudio muestra la identidad donde ya está implementada.
      </Parrafo>
      <div className="space-y-3">
        <Subtitulo>Dónde aparece la identidad</Subtitulo>
        <p><Etiqueta tipo="evidencia">comprobado en el código de la aplicación</Etiqueta></p>
        <div className="grid gap-4 md:grid-cols-3">
          {usos.map(([t, d]) => (
            <figure key={t}>
              <div className="flex items-center justify-center rounded-xl bg-bosque p-5">
                <img src="/brand/logo.svg" alt="Logotipo de Argi Energia" loading="lazy" className="h-9 w-auto" />
              </div>
              <figcaption className="mt-2 text-sm text-tinta/80"><b>{t}.</b> {d}.</figcaption>
            </figure>
          ))}
        </div>
        <ul className="max-w-prose list-disc space-y-1 pl-5 text-tinta/90">
          <li>El isotipo es el favicon de la aplicación.</li>
          <li>El hero es la imagen de fondo del banner de Inicio y, al 40 %, de la pantalla de acceso.</li>
          <li>El elemento activo de la barra lateral usa el turquesa con texto oscuro.</li>
        </ul>
      </div>

      <div className="space-y-3">
        <Subtitulo>Capturas de la aplicación</Subtitulo>
        <div className="grid gap-6 md:grid-cols-2">
          <Captura archivo="inicio-escritorio-1440.png" alt="Inicio del portal en escritorio, con la barra lateral y el banner de bienvenida" tamano="1440 px de ancho" pie="Inicio en escritorio." />
          <Captura archivo="inicio-movil-390.png" alt="Inicio del portal en móvil" tamano="390 px de ancho" pie="Inicio en móvil." />
          <Captura archivo="barra-lateral.png" alt="Barra lateral de navegación con el logotipo" tamano="240 px de ancho" pie="Barra lateral." />
          <Captura archivo="cabecera-movil.png" alt="Cabecera de la versión móvil con el logotipo y el botón de menú" tamano="390 × 70 px" pie="Cabecera móvil." />
        </div>
      </div>
    </Capitulo>
  );
}

export function Sistema() {
  const tokens = [["bosque", "#0B1417", "#F4F7F7"], ["lima", "#1FCBB8", "#0B1417"], ["niebla", "#F4F7F7", "#162023"], ["tinta", "#162023", "#F4F7F7"]];
  const radios = [["lg", "0,5 rem", "rounded-lg"], ["xl", "0,75 rem", "rounded-xl"], ["2xl", "1 rem", "rounded-2xl"]];
  const piezas = [
    ["banner-bienvenida", "Banner de bienvenida"],
    ["tarjeta-indicador", "Tarjeta de indicador"],
    ["grafico-consumo", "Gráfico de consumo"],
    ["tabla-facturas", "Tabla de facturas"],
    ["dialogo-factura", "Diálogo de detalle de factura"],
  ];
  return (
    <Capitulo id="sistema" n="07" titulo="Sistema visual y componentes" oscuro>
      <div className="space-y-3">
        <Subtitulo>Tokens de color</Subtitulo>
        <p><Etiqueta tipo="evidencia" oscuro>app/globals.css</Etiqueta></p>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {tokens.map(([t, hex, texto]) => (
            <li key={t} className="rounded-xl border border-white/20 p-4" style={{ background: hex, color: texto }}>
              <code className="block text-sm font-bold">{t}</code>
              <span className="text-sm">{hex}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-3">
          <Subtitulo>Radios</Subtitulo>
          <p><Etiqueta tipo="evidencia" oscuro>valores usados en el código</Etiqueta></p>
          <ul className="flex gap-4">
            {radios.map(([n, v, c]) => (
              <li key={n} className="text-center text-sm">
                <div className={`mx-auto h-16 w-16 border-2 border-lima ${c}`} />
                <code>{n}</code><span className="block text-niebla/80">{v}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-3">
          <Subtitulo>Puntos de ruptura y bibliotecas</Subtitulo>
          <p><Etiqueta tipo="evidencia" oscuro>consultas CSS del código</Etiqueta></p>
          <ul className="list-disc space-y-1 pl-5 text-niebla/90">
            <li>Consultas CSS a 40, 48, 64 y 96 rem; la barra lateral aparece desde 768 px.</li>
            <li>Iconos Lucide y gráficos Recharts.</li>
            <li>Tipografía: <code>system-ui, sans-serif</code>.</li>
          </ul>
        </div>
      </div>
      <div className="space-y-3">
        <Subtitulo>Componentes</Subtitulo>
        <p className="max-w-prose text-niebla/90">Dieciséis piezas de interfaz están recortadas de capturas reales. Estas son las que se mostrarán aquí:</p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {piezas.map(([f, t]) => (
            <Captura key={f} archivo={`componentes/${f}.png`} alt={`Componente de la aplicación: ${t}`} tamano="recorte de la pieza" oscuro pie={t} />
          ))}
        </div>
        <Limitacion oscuro>Los estados de hover, foco, validación, vacío y error no están documentados y no se muestran.</Limitacion>
      </div>
    </Capitulo>
  );
}

export function Resultado() {
  const vistas = [
    { ancho: 1440, etiqueta: "Escritorio", archivo: "inicio-escritorio-1440.png" },
    { ancho: 1024, etiqueta: "Tablet", archivo: "inicio-tablet-1024.png" },
    { ancho: 390, etiqueta: "Móvil", archivo: "inicio-movil-390.png" },
  ].map((v) => ({ ...v, src: rutaCaptura(v.archivo) }));
  const identidad = ["Scissor Studio, declarado: exploración de conceptos y selección del logotipo", "Script de Python con fontTools: lámina de propuestas, variantes del logotipo e isotipo", "Photopea, con automatización del navegador y scripts: composición del hero", "Pexels: fotografía de cottonbro studio"];
  const aplicacion = ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS 4", "Recharts 3", "Iconos Lucide"];
  const alcance = [
    ["Implementado", ["Portal de cliente con datos ficticios: inicio, consumo, contador y potencia, eficiencia, tarifas, facturas, averías y cuenta.", "La identidad aplicada: logotipo, favicon, paleta y hero."]],
    ["Documentado", ["El proceso del logotipo y sus variantes.", "La composición del hero, con parámetros.", "La referencia sectorial y el sistema visual."]],
    ["No desarrollado", ["Reglas de uso del logotipo.", "Estados de hover, foco, validación, vacío y error.", "Verificación del ancho de 768 px.", "Capturas de Scissor Studio y motivos de la elección del nombre, de B y de la fotografía."]],
  ] as const;
  return (
    <Capitulo id="resultado" n="08" titulo="Resultado final" oscuro={false}>
      <div className="space-y-3">
        <Subtitulo>El portal en tres anchos</Subtitulo>
        <SelectorVista vistas={vistas} />
      </div>

      <div className="space-y-3">
        <Subtitulo>Antes y después del hero</Subtitulo>
        <div className="grid gap-6 md:grid-cols-2">
          <Figura src={`${H}/psd-01-base.webp`} alt="El hero antes del tratamiento: la fotografía encuadrada sobre fondo oscuro" ancho={2400} alto={720} pie={<><Etiqueta tipo="derivado">exportación del PSD base</Etiqueta> Antes.</>} />
          <Figura src={`${H}/psd-03-final.webp`} alt="El hero después del tratamiento y la composición del gráfico" ancho={2400} alto={720} pie={<><Etiqueta tipo="derivado">exportación del PSD final</Etiqueta> Después.</>} />
        </div>
      </div>

      <div className="space-y-3">
        <Subtitulo>Herramientas</Subtitulo>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-black/10 bg-white p-4">
            <h4 className="font-semibold">Identidad y diseño</h4>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">{identidad.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <div className="rounded-xl border border-black/10 bg-white p-4">
            <h4 className="font-semibold">Aplicación</h4>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">{aplicacion.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </div>
      </div>

      <div className="space-y-3 border-t border-tinta/20 pt-8">
        <Subtitulo>Alcance y límites</Subtitulo>
        <div className="grid gap-6 md:grid-cols-3">
          {alcance.map(([t, items]) => (
            <div key={t}>
              <h4 className="text-sm font-semibold uppercase tracking-wider">{t}</h4>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-tinta/90">{items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </Capitulo>
  );
}
