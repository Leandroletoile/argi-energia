import Figura from "./Figura";
import ArbolCapas from "./ArbolCapas";
import VisorHero, { type Etapa } from "./VisorHero";
import SelectorVista from "./SelectorVista";
import { Capitulo, Etiqueta, Parrafo, Subtitulo } from "./Piezas";
import Experiencia from "./Experiencia";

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
    <Capitulo id="hero" n="05" titulo="Creación y revisión del hero" oscuro>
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
        <Subtitulo>Revisión final: el hero sin gráfico</Subtitulo>
        <p><Etiqueta tipo="interpretacion" oscuro>decisión de cierre del caso</Etiqueta></p>
        <Parrafo oscuro>
          Al revisar la composición con criterio de producto aparecieron tres problemas. El móvil se ve de canto, sin pantalla, así que el gráfico flotaba a su lado sin apoyo en la imagen. La escala de las barras empezaba en 150 kWh y era decorativa, de modo que podía leerse como un dato real. Y las barras, la curva y los puntos eran píxeles en capas separadas, sin integración con la fotografía.
        </Parrafo>
        <Parrafo oscuro>
          La decisión fue retirar el gráfico. El hero final es la etapa 2: la fotografía con corrección de tono, el degradado oscuro a la izquierda y el tinte turquesa. La imagen aporta atmósfera y marca, y los datos los muestra la propia aplicación, con sus cifras simuladas rotuladas como tales. Así el hero no contiene ningún elemento que parezca una medición.
        </Parrafo>
        <p className="text-sm text-niebla/80"><Etiqueta tipo="evidencia" oscuro>public/brand/hero.webp</Etiqueta> Es el mismo archivo que la exportación del PSD de tratamiento (<code>psd-02-tratamiento.webp</code>). La composición con gráfico (etapa 3) se conserva en la secuencia como parte del proceso, pero ya no se usa en la aplicación.</p>
      </div>

      <div className="space-y-3">
        <Subtitulo>El resultado en la aplicación</Subtitulo>
        <Figura oscuro src="/brand/hero.webp" alt="Imagen final del hero tal como la usa la aplicación" ancho={2400} alto={720} pie={<><Etiqueta tipo="evidencia" oscuro>public/brand/hero.webp</Etiqueta> Se usa como fondo del banner de Inicio y, al 40 % de opacidad, en la pantalla de acceso. Es la etapa 2 de la secuencia.</>} />
        <Parrafo oscuro>
          Sobre la imagen, Inicio superpone un degradado de negro, del 80 % al 40 % en pantallas pequeñas y medianas y del 75 % a transparente desde 1280 px de ancho. Sin esa capa, el saludo se leía sobre zonas claras de la fotografía; con ella, el contraste estimado entre el texto blanco y el fondo supera 4,5:1 en los anchos probados (cálculo sobre la luminancia de los píxeles de la imagen, no una medición sobre la página renderizada).
        </Parrafo>
      </div>

      <div className="space-y-2">
        <Subtitulo>Por qué una persona con un móvil</Subtitulo>
        <p><Etiqueta tipo="interpretacion" oscuro>justificación conceptual del proyecto</Etiqueta></p>
        <Parrafo oscuro>
          El hero de una comercializadora suele ilustrarse con instalaciones: torres, paneles, cables. Aquí se eligió lo contrario: la mano de una persona con un teléfono, es decir, el usuario y la herramienta con la que va a entender y gestionar su energía. Es coherente con un producto que no vende infraestructura sino una experiencia digital.
        </Parrafo>
        <Parrafo oscuro>
          Los tonos oscuros de la fotografía encajan con la paleta y dejan una zona libre para el saludo; los datos, en cambio, los muestra la interfaz, que es donde la energía se hace visible y se puede consultar.
        </Parrafo>
      </div>

      <div className="space-y-2">
        <Subtitulo>Licencia de la fotografía</Subtitulo>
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

const S = "/diseno/screenshots";

export function Interfaz() {
  return (
    <Capitulo id="interfaz" n="06" titulo="Del diseño a la experiencia" oscuro={false}>
      <Parrafo>
        La identidad llega al producto en los puntos donde la persona entra, navega y consulta su factura. Las imágenes de este capítulo y de los dos siguientes son capturas reales de la aplicación desplegada, tomadas el 6 de diciembre de 2026.
      </Parrafo>

      <div className="space-y-2">
        <Subtitulo>De la identidad a la experiencia</Subtitulo>
        <p><Etiqueta tipo="interpretacion">justificación conceptual del proyecto</Etiqueta></p>
        <Parrafo>
          La experiencia digital traslada los valores de la marca al producto: organizar la información, facilitar la comprensión del consumo y permitir gestionar facturas y tarifas con claridad. Los colores cumplen en la interfaz el papel que tienen en la identidad: el oscuro da estabilidad a la navegación y al acceso, el turquesa marca la página activa y las acciones principales, y los tonos claros dejan leer tarjetas, gráficos y tablas.
        </Parrafo>
        <Parrafo>
          La identidad se concentra donde la persona entra, navega y consulta su factura, y se retira en las pantallas de trabajo para no competir con los datos.
        </Parrafo>
      </div>

      <Figura
        src={`${S}/acceso-1440.webp`}
        alt="Pantalla de acceso del portal: el hero oscurecido de fondo, el logotipo, el título Área de cliente y un botón turquesa"
        ancho={1440}
        alto={730}
        pie={<><Etiqueta tipo="evidencia">captura de la aplicación</Etiqueta> <b>Acceso.</b> El hero a pantalla completa al 40 % de opacidad con un degradado en bosque, el logotipo y un único botón de acción en turquesa.</>}
      />

      <div className="space-y-4">
        <Subtitulo>Navegación y factura</Subtitulo>
        <div className="grid items-start gap-6 md:grid-cols-[15rem_1fr]">
          <Figura src={`${S}/barra-lateral.webp`} alt="Barra lateral de navegación con el logotipo y el elemento activo, Inicio, resaltado en turquesa" ancho={240} alto={500} pie={<><Etiqueta tipo="evidencia">captura de la aplicación</Etiqueta> <b>Barra lateral.</b> Fondo bosque, logotipo y acento turquesa en la página activa.</>} />
          <div className="space-y-6">
            <Figura src={`${S}/cabecera-movil.webp`} alt="Cabecera de la versión móvil con el logotipo y el botón de menú" ancho={390} alto={70} className="max-w-sm" pie={<><Etiqueta tipo="evidencia">captura de la aplicación</Etiqueta> <b>Cabecera móvil.</b> El logotipo y el botón de menú, a 390 px.</>} />
            <Figura src={`${S}/cabecera-factura.webp`} alt="Cabecera de la factura de demostración, con el logotipo sobre fondo oscuro y una franja turquesa" ancho={648} alto={130} className="max-w-xl" pie={<><Etiqueta tipo="derivado">recorte del diálogo de factura</Etiqueta> <b>Factura.</b> Cabecera bosque con el logotipo y una franja turquesa; las zonas de color se fuerzan para impresión.</>} />
          </div>
        </div>
        <ul className="max-w-prose list-disc space-y-1 pl-5 text-tinta/90">
          <li>El isotipo es el favicon de la aplicación.</li>
          <li>El hero es la imagen de fondo del banner de Inicio (capítulo 07) y de la pantalla de acceso.</li>
        </ul>
      </div>

      <Experiencia />
    </Capitulo>
  );
}

export function Sistema() {
  const tokens = [["bosque", "#0B1417", "#F4F7F7"], ["lima", "#1FCBB8", "#0B1417"], ["niebla", "#F4F7F7", "#162023"], ["tinta", "#162023", "#F4F7F7"]];
  const radios = [["lg", "0,5 rem", "rounded-lg"], ["xl", "0,75 rem", "rounded-xl"], ["2xl", "1 rem", "rounded-2xl"]];
  const pie = (t: string, d: string) => <><Etiqueta tipo="derivado" oscuro>recorte de captura</Etiqueta> <b>{t}.</b> {d}</>;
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
      <div className="space-y-4">
        <Subtitulo>Componentes</Subtitulo>
        <p className="max-w-prose text-niebla/90">Siete piezas de interfaz recortadas de capturas reales de la aplicación desplegada, a 1440 px de ancho.</p>
        <div className="grid items-start gap-6 md:grid-cols-2">
          <Figura oscuro className="md:col-span-2" src={`${S}/componentes/banner-bienvenida.webp`} alt="Banner de bienvenida: Hola, Ane, sobre el hero con el gráfico de consumo" ancho={1104} alto={140} pie={pie("Banner de bienvenida", "El hero con el saludo y el aviso de que los datos son simulados.")} />
          <Figura oscuro src={`${S}/componentes/factura-estimada.webp`} alt="Tarjeta de factura estimada de diciembre con el importe, la comparación con la anterior y una barra de avance del mes" ancho={736} alto={246} pie={pie("Factura estimada", "La tarjeta dominante de Inicio: importe, comparación y avance del mes.")} />
          <Figura oscuro src={`${S}/componentes/tarjeta-indicador.webp`} alt="Tarjeta de indicador: consumo en diciembre, 63,47 kWh, con un icono" ancho={276} alto={172} className="max-w-64" pie={pie("Tarjeta de indicador", "Etiqueta, valor y detalle, con un icono decorativo.")} />
          <Figura oscuro src={`${S}/componentes/tarjeta-recomendacion.webp`} alt="Tarjeta de recomendación con las secciones Qué ocurre, Qué hacer y Ahorro estimado" ancho={514} alto={203} pie={pie("Tarjeta de recomendación", "Qué ocurre, qué hacer y ahorro estimado, con color de estado.")} />
          <Figura oscuro src={`${S}/componentes/dialogo-factura.webp`} alt="Diálogo de detalle de factura con titular, período, conceptos, total y pago simulado" ancho={648} alto={969} className="max-w-md" pie={pie("Diálogo de detalle de factura", "Conceptos, total y pago simulado, con la marca en la cabecera.")} />
          <Figura oscuro className="md:col-span-2" src={`${S}/componentes/grafico-consumo.webp`} alt="Gráfico de barras del consumo mensual, con el último año frente al año anterior" ancho={1104} alto={398} pie={pie("Gráfico de consumo", "Barras mensuales del último año frente al anterior, con tabla equivalente.")} />
          <Figura oscuro className="md:col-span-2" src={`${S}/componentes/tabla-facturas.webp`} alt="Tabla de facturas con número, período, kWh, importe, vencimiento y estado" ancho={1104} alto={416} pie={pie("Tabla de facturas", "Estado como etiqueta y acciones por fila. Se muestran las primeras nueve filas.")} />
        </div>
      </div>
    </Capitulo>
  );
}

export function Resultado() {
  const vistas = [
    { ancho: 1440, etiqueta: "Escritorio", src: `${S}/inicio-escritorio-1440.webp`, w: 1440, h: 1555 },
    { ancho: 1024, etiqueta: "Tablet", src: `${S}/inicio-tablet-1024.webp`, w: 1024, h: 1730 },
    { ancho: 768, etiqueta: "Tablet vertical", src: `${S}/inicio-tablet-768.webp`, w: 768, h: 2282 },
    { ancho: 390, etiqueta: "Móvil", src: `${S}/inicio-movil-390.webp`, w: 390, h: 2762 },
  ];
  const comprobacion = [
    ["1440 px", "Barra lateral fija de 240 px.", "Cuatro tarjetas de indicador por fila.", "El gráfico muestra los doce meses en el eje."],
    ["1024 px", "Barra lateral fija de 240 px.", "Cuatro por fila; los textos de cada tarjeta se parten en dos líneas.", "El eje reduce etiquetas."],
    ["768 px", "La barra lateral aparece desde este ancho y deja unos 528 px de contenido.", "Dos por fila. Recomendaciones y Alertas quedan estrechas y los títulos se parten en varias líneas.", "El eje reduce etiquetas."],
    ["390 px", "Cabecera con botón de menú: se abre, marca aria-expanded y se cierra con Escape.", "Una por fila.", "El eje muestra cuatro etiquetas."],
  ];
  const identidad = ["Scissor Studio, declarado: exploración de la identidad, propuestas A, B y C y desarrollo de alternativas. No se conservan evidencias de la herramienta", "Script de Python con fontTools: lámina de propuestas, variantes del logotipo e isotipo", "Photopea, con automatización del navegador y scripts: composición del hero", "Pexels: fotografía de cottonbro studio"];
  const aplicacion = ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS 4", "Recharts 3", "Iconos Lucide"];
  const claridad = [
    "Un glosario plegable explica kW, kWh, tarifa y franjas horarias.",
    "Cada recomendación separa «Qué ocurre», «Qué hacer», el ahorro estimado y sus supuestos.",
    "Los datos simulados se rotulan como tales junto a la cifra.",
    "Los cambios de contrato se presentan como solicitudes con estado y fecha. Se puede restablecer la demostración; no existe una función de deshacer.",
  ];
  const accesibilidad = [
    "Enlace para saltar al contenido y anillo de foco visible de 3 px.",
    "Página en español, con título propio en cada ruta.",
    "Navegación con aria-current; el menú móvil usa aria-expanded y se cierra con Escape.",
    "Cada gráfico lleva una descripción y una tabla de datos equivalente.",
    "Barra de avance con etiqueta, errores con role alert y botón para reintentar.",
    "Iconos decorativos ocultos a lectores de pantalla y siempre acompañados de texto.",
    "La animación de entrada se desactiva con prefers-reduced-motion.",
    "El saludo de Inicio se lee sobre una capa oscura sobre la fotografía; se reforzó en el cierre del caso tras estimar que el contraste era insuficiente.",
    "Los pasos aún no alcanzados de Contratar usaban un gris con 4,42:1 de contraste sobre el fondo de página; se oscureció a 7,03:1 en el cierre del caso.",
  ];
  const alcance = [
    ["Qué es el proyecto", ["Un proyecto de portfolio con marca, clienta, precios y lecturas ficticios o simulados.", "No hay backend, base de datos ni autenticación reales: los datos de demostración viven en el navegador y los pagos y las solicitudes no llegan a ningún servicio.", "Las facturas no tienen validez fiscal y los ahorros son estimaciones bajo supuestos declarados."]],
    ["Qué se puede comprobar", ["Los archivos de marca, las exportaciones de los PSD, el registro técnico de Photopea y las capturas.", "El código de la aplicación y los enlaces entre pantallas.", "La comprobación responsive del 6 de diciembre de 2026 y las 104 pruebas de la lógica de negocio."]],
    ["Qué se redactó o definió al cerrar el caso", ["Las justificaciones conceptuales del nombre, el logotipo B, la paleta, la fotografía y el tratamiento del hero.", "La guía de uso de la identidad, con su zona de seguridad y sus tamaños mínimos.", "Los diagramas de navegación, jerarquía y recorridos, reconstruidos desde el código, y la decisión de retirar el gráfico del hero."]],
    ["Qué no se hizo", ["Pruebas con usuarios, pruebas con lectores de pantalla y una auditoría formal de accesibilidad.", "Wireframes y bocetos previos: no existieron o no se conservan, igual que los archivos de Scissor Studio.", "Pruebas en dispositivos físicos o en navegadores distintos de Chrome.", "El origen del nombre más allá de su significado."]],
  ] as const;
  return (
    <Capitulo id="resultado" n="08" titulo="Resultado final" oscuro={false}>
      <div className="space-y-3">
        <Subtitulo>El portal en cuatro anchos</Subtitulo>
        <p><Etiqueta tipo="evidencia">capturas de la aplicación desplegada, 6 de diciembre de 2026</Etiqueta></p>
        <SelectorVista vistas={vistas} />
      </div>

      <div className="space-y-4">
        <Subtitulo>Comprobación responsive</Subtitulo>
        <div className="overflow-x-auto rounded-xl border border-black/10 bg-white">
          <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
            <caption className="sr-only">Comportamiento de la aplicación en cuatro anchos</caption>
            <thead>
              <tr className="bg-tinta text-niebla">
                <th scope="col" className="p-3">Ancho</th>
                <th scope="col" className="p-3">Navegación</th>
                <th scope="col" className="p-3">Tarjetas</th>
                <th scope="col" className="p-3">Gráficos</th>
              </tr>
            </thead>
            <tbody>
              {comprobacion.map(([a, n, t, g]) => (
                <tr key={a} className="border-b border-black/10 align-top last:border-0">
                  <th scope="row" className="p-3 font-semibold">{a}</th>
                  <td className="p-3">{n}</td>
                  <td className="p-3">{t}</td>
                  <td className="p-3">{g}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Parrafo>
          En los cuatro anchos y en las nueve pantallas del portal no hay desbordamiento horizontal de la página y el texto más pequeño mide 12 px. La tabla de facturas se desplaza dentro de su propio contenedor a 768 y 390 px.
        </Parrafo>
        <p className="max-w-prose text-sm leading-relaxed text-tinta/80">
          <Etiqueta tipo="evidencia">comprobado el 6 de diciembre de 2026</Etiqueta> Cada pantalla se cargó en Chrome dentro de un marco del ancho indicado, de modo que las consultas CSS responden a ese ancho. No se probó en dispositivos físicos ni en otros navegadores.
        </p>
      </div>

      <div className="space-y-3">
        <Subtitulo>Antes y después del hero</Subtitulo>
        <div className="grid gap-6 md:grid-cols-2">
          <Figura src={`${H}/psd-01-base.webp`} alt="El hero antes del tratamiento: la fotografía encuadrada sobre fondo oscuro" ancho={2400} alto={720} pie={<><Etiqueta tipo="derivado">exportación del PSD base</Etiqueta> Antes.</>} />
          <Figura src="/brand/hero.webp" alt="El hero final: la fotografía tratada, con el lado izquierdo oscurecido y un tinte turquesa" ancho={2400} alto={720} pie={<><Etiqueta tipo="evidencia">public/brand/hero.webp</Etiqueta> Después: la etapa de tratamiento, sin gráfico.</>} />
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

      <div className="space-y-3">
        <Subtitulo>Claridad, transparencia y accesibilidad en el código</Subtitulo>
        <p><Etiqueta tipo="evidencia">comprobable en el código de la aplicación</Etiqueta></p>
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider">Claridad, transparencia y control</h4>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-tinta/90">{claridad.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider">Accesibilidad</h4>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-tinta/90">{accesibilidad.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </div>
        <Parrafo>
          Son consideraciones que se leen en el código. No se hicieron pruebas con usuarios ni con lectores de pantalla, ni una auditoría formal de accesibilidad, así que no se afirma una compatibilidad completa.
        </Parrafo>
      </div>

      <div className="space-y-3 border-t border-tinta/20 pt-8">
        <Subtitulo>Alcance y metodología</Subtitulo>
        <Parrafo>Para leer el caso con criterio: qué es real, qué se puede comprobar y qué es explicación escrita después.</Parrafo>
        <div className="grid gap-6 md:grid-cols-2">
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
