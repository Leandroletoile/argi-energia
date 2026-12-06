import { Etiqueta, Parrafo, Subtitulo } from "./Piezas";

const L = "/diseno/logo";

// Medidas leídas de public/diseno/logo/logo-principal.svg (lienzo de 436 × 96 unidades)
const X = 20; // unidad de la zona de seguridad: ¼ de la altura de la A (80 u)
const MARCA = { x0: 6, y0: 8, x1: 423, y1: 87 };

function Construccion() {
  const { x0, y0, x1, y1 } = MARCA;
  return (
    <svg viewBox="-24 -16 484 140" role="img" aria-label="Construcción del logotipo: el área de la marca mide 418 por 80 unidades, la letra A mide 84 por 80 y la zona de seguridad es de 20 unidades por cada lado" className="w-full max-w-3xl rounded-xl bg-bosque">
      <rect x={x0 - X} y={y0 - X} width={x1 - x0 + 2 * X} height={y1 - y0 + 2 * X} fill="none" stroke="#1FCBB8" strokeWidth="1" strokeDasharray="4 3" />
      <image href={`${L}/logo-principal.svg`} x="0" y="0" width="436" height="96" />
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="none" stroke="#F4F7F7" strokeOpacity=".55" strokeWidth=".8" />
      <rect x={x0} y={y0} width="84" height="80" fill="none" stroke="#1FCBB8" strokeWidth=".8" />
      {[[x0 - X, y0 - X], [x1, y0 - X], [x0 - X, y1], [x1, y1]].map(([cx, cy]) => (
        <rect key={`${cx}-${cy}`} x={cx} y={cy} width={X} height={X} fill="#1FCBB8" fillOpacity=".22" />
      ))}
      <text x={x0 - X / 2} y={y0 - X / 2 + 4} textAnchor="middle" fontSize="11" fill="#F4F7F7" fontFamily="system-ui, sans-serif">x</text>
      <text x="48" y="121" textAnchor="middle" fontSize="9" fill="#F4F7F7" fontFamily="system-ui, sans-serif">A: 84 × 80</text>
      <text x="270" y="121" textAnchor="middle" fontSize="9" fill="#F4F7F7" fontFamily="system-ui, sans-serif">marca: 418 × 80 · x = 20</text>
    </svg>
  );
}

const colores = [
  ["bosque", "#0B1417", "#F4F7F7", "Superficie oscura", "Barra lateral, botones principales, fondo del acceso y del hero. Da estabilidad y confianza.", "Como texto sobre fondos claros: es el color del texto de los botones turquesa."],
  ["lima (turquesa)", "#1FCBB8", "#0B1417", "Acento de energía", "La A del logotipo, el elemento activo de la navegación, avances y resaltados.", "Como texto o filete sobre fondos claros: su contraste con niebla es 1,89:1."],
  ["niebla", "#F4F7F7", "#162023", "Superficie clara", "Fondo de página y texto sobre superficies oscuras. Favorece la legibilidad.", "Como fondo del logotipo principal, que lleva texto claro."],
  ["tinta", "#162023", "#F4F7F7", "Texto", "Texto principal sobre claro y logotipo de fondo claro y monocromático.", "Como acento: no aporta energía."],
] as const;

const jerarquia = [
  ["Título de página", "30 px · negrita", "text-3xl font-bold", "text-3xl font-bold"],
  ["Título de tarjeta", "16 px · seminegrita", "font-semibold", "font-semibold"],
  ["Texto", "16 px", "", ""],
  ["Texto de apoyo", "14 px", "text-sm", "text-sm"],
  ["Etiquetas y notas", "12 px · mínimo", "text-xs", "text-xs"],
] as const;

export default function GuiaIdentidad() {
  return (
    <div className="space-y-10 border-t border-tinta/20 pt-10">
      <div className="space-y-3">
        <Subtitulo>Guía de uso de la identidad</Subtitulo>
        <p><Etiqueta tipo="interpretacion">reglas definidas al cerrar el caso</Etiqueta></p>
        <Parrafo>
          El proyecto no conserva reglas de uso originales. Estas se definieron al cerrar el caso a partir de los archivos reales del logotipo y de lo que hace la aplicación. Son el sistema que la identidad necesita para usarse con coherencia, no una norma anterior al producto.
        </Parrafo>
      </div>

      <div className="space-y-4">
        <h4 className="text-lg font-semibold">Construcción y zona de seguridad</h4>
        <Construccion />
        <ul className="max-w-prose list-disc space-y-1 pl-5">
          <li><Etiqueta tipo="evidencia">medido en el SVG</Etiqueta> El lienzo mide 436 × 96 unidades y la marca ocupa 418 × 80. La A mide 84 × 80 y está separada del nombre por 21 unidades; el nombre mide 313 unidades de ancho. La marca es unas 5,2 veces más ancha que alta.</li>
          <li><Etiqueta tipo="interpretacion">regla definida</Etiqueta> La zona de seguridad es <b>x = 20 unidades</b>, un cuarto de la altura de la A y casi igual que la separación entre isotipo y nombre. Se mide desde el borde de la marca, en los cuatro lados, y no debe invadirla ningún texto, borde ni imagen.</li>
        </ul>
      </div>

      <div className="space-y-4">
        <h4 className="text-lg font-semibold">Tamaños mínimos</h4>
        <div className="flex flex-wrap items-end gap-8 rounded-xl bg-bosque p-6">
          {[110, 140, 170].map((w) => (
            <figure key={w} className="text-center text-sm text-niebla">
              <img src={`${L}/logo-principal.svg`} alt={`Logotipo a ${w} píxeles de ancho`} width={w} />
              <figcaption className="mt-2">{w} px{w === 110 ? " · mínimo" : w === 140 ? " · barra lateral" : " · acceso"}</figcaption>
            </figure>
          ))}
          {[16, 24, 32].map((w) => (
            <figure key={w} className="text-center text-sm text-niebla">
              <img src={`${L}/isotipo.svg`} alt={`Isotipo a ${w} píxeles`} width={w} height={w} className="mx-auto" />
              <figcaption className="mt-2">{w} px{w === 16 ? " · mínimo" : ""}</figcaption>
            </figure>
          ))}
        </div>
        <ul className="max-w-prose list-disc space-y-1 pl-5">
          <li><Etiqueta tipo="interpretacion">regla definida</Etiqueta> El logotipo completo no baja de <b>110 px de ancho</b> y el isotipo no baja de <b>16 px</b>. Por debajo de 110 px se usa solo el isotipo.</li>
          <li><Etiqueta tipo="evidencia">comprobado</Etiqueta> Se renderizó el SVG a 90, 110, 130 y 150 px y se revisó la legibilidad del nombre y del rayo. El isotipo a 16 px figura en la lámina <code>preview.png</code>. En la aplicación el logotipo se usa a 140, 150 y 170 px.</li>
        </ul>
      </div>

      <div className="space-y-4">
        <h4 className="text-lg font-semibold">Variantes y fondos</h4>
        <div className="overflow-x-auto rounded-xl border border-black/10 bg-white">
          <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
            <caption className="sr-only">Qué variante del logotipo usar según el fondo</caption>
            <thead><tr className="bg-tinta text-niebla"><th scope="col" className="p-3">Fondo</th><th scope="col" className="p-3">Variante</th><th scope="col" className="p-3">Nota</th></tr></thead>
            <tbody>
              {[
                ["Oscuro (bosque)", "logo-principal.svg", "Es la variante de la aplicación. La A turquesa necesita contraste: 9,14:1 sobre bosque."],
                ["Claro (niebla o blanco)", "logo-fondo-claro.svg", "La A usa #0E8F82 y el resto tinta. El turquesa de la marca no se lee sobre claro."],
                ["Una sola tinta", "logo-monocromatico.svg", "Todo en tinta. Para impresión en una tinta, sellos y documentos sin color."],
                ["Fotografía", "logo-principal.svg", "Solo sobre una zona oscurecida de la imagen, como en el acceso. Nunca sobre zonas claras o con detalle."],
              ].map(([f, v, n]) => (
                <tr key={f} className="border-b border-black/10 align-top last:border-0">
                  <th scope="row" className="p-3 font-semibold">{f}</th>
                  <td className="p-3"><code>{v}</code></td>
                  <td className="p-3">{n}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="text-lg font-semibold">Función de cada color</h4>
        <div className="overflow-x-auto rounded-xl border border-black/10 bg-white">
          <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
            <caption className="sr-only">Función de cada color de la paleta</caption>
            <thead><tr className="bg-tinta text-niebla"><th scope="col" className="p-3">Color</th><th scope="col" className="p-3">Función</th><th scope="col" className="p-3">Dónde</th><th scope="col" className="p-3">Evitar</th></tr></thead>
            <tbody>
              {colores.map(([t, hex, texto, f, d, e]) => (
                <tr key={t} className="border-b border-black/10 align-top last:border-0">
                  <th scope="row" className="p-3">
                    <span className="inline-block rounded-md border border-black/10 px-2 py-1 font-semibold" style={{ background: hex, color: texto }}>{t}</span>
                    <span className="mt-1 block text-xs font-normal">{hex}</span>
                  </th>
                  <td className="p-3 font-semibold">{f}</td>
                  <td className="p-3">{d}</td>
                  <td className="p-3">{e}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Parrafo>
          Además de los cuatro colores de marca, la interfaz usa rojo, ámbar y verde solo para estados (alertas, avisos, confirmaciones y errores). La marca da identidad; el color semántico informa.
        </Parrafo>
      </div>

      <div className="space-y-4">
        <h4 className="text-lg font-semibold">Jerarquía tipográfica</h4>
        <p><Etiqueta tipo="evidencia">tamaños del código de la aplicación</Etiqueta></p>
        <ul className="divide-y divide-black/10 rounded-xl border border-black/10 bg-white">
          {jerarquia.map(([n, t, , clase]) => (
            <li key={n} className="flex flex-wrap items-baseline justify-between gap-2 p-3">
              <span className={clase} style={{ fontFamily: "system-ui, sans-serif" }}>{n}</span>
              <span className="text-sm text-tinta/80">{t}</span>
            </li>
          ))}
        </ul>
        <Parrafo>
          La interfaz usa <code>system-ui, sans-serif</code>, sin fuentes web, con solo dos pesos: normal y seminegrita o negrita para los títulos. Inter se reserva para el nombre del logotipo, ya convertido a curvas. Ningún texto baja de 12 px.
        </Parrafo>
      </div>

      <div className="space-y-3">
        <h4 className="text-lg font-semibold">Iconografía</h4>
        <ul className="max-w-prose list-disc space-y-1 pl-5">
          <li><Etiqueta tipo="evidencia">código de la aplicación</Etiqueta> Iconos lineales de Lucide, de 18 px en la navegación y las tarjetas, 22 px en el botón de menú y 16 px en acciones secundarias.</li>
          <li><Etiqueta tipo="interpretacion">criterio</Etiqueta> El icono acompaña al texto y nunca lo sustituye: es decorativo y se oculta a los lectores de pantalla. Hereda el color del texto; el turquesa se reserva para el elemento activo. Un solo estilo de trazo en toda la interfaz.</li>
        </ul>
      </div>

      <div className="space-y-4">
        <h4 className="text-lg font-semibold">Aplicaciones correctas e incorrectas</h4>
        <p><Etiqueta tipo="derivado">ejemplos construidos con los SVG reales</Etiqueta></p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { ok: true, t: "Variante principal sobre bosque", fondo: "bg-bosque", el: <img src={`${L}/logo-principal.svg`} alt="Logotipo principal sobre fondo oscuro" width={170} /> },
            { ok: true, t: "Variante de fondo claro sobre niebla", fondo: "bg-niebla border border-black/10", el: <img src={`${L}/logo-fondo-claro.svg`} alt="Logotipo de fondo claro sobre fondo claro" width={170} /> },
            { ok: true, t: "Monocromático en una tinta", fondo: "bg-white border border-black/10", el: <img src={`${L}/logo-monocromatico.svg`} alt="Logotipo monocromático sobre blanco" width={170} /> },
            { ok: false, t: "Variante principal sobre claro: el nombre desaparece", fondo: "bg-niebla border border-black/10", el: <img src={`${L}/logo-principal.svg`} alt="Ejemplo incorrecto: logotipo principal sobre fondo claro" width={170} /> },
            { ok: false, t: "Deformarlo", fondo: "bg-bosque", el: <img src={`${L}/logo-principal.svg`} alt="Ejemplo incorrecto: logotipo estirado en horizontal" width={170} style={{ transform: "scaleX(1.35) scaleY(.8)" }} /> },
            { ok: false, t: "Cambiar los colores", fondo: "bg-bosque", el: <img src={`${L}/logo-principal.svg`} alt="Ejemplo incorrecto: logotipo con el color de la A cambiado" width={170} style={{ filter: "hue-rotate(110deg)" }} /> },
            { ok: false, t: "Sobre una fotografía sin oscurecer", fondo: "bg-[url('/diseno/01-fotografia-original.png')] bg-cover bg-[position:80%_40%]", el: <img src={`${L}/logo-principal.svg`} alt="Ejemplo incorrecto: logotipo sobre una fotografía con zonas claras" width={170} /> },
            { ok: false, t: "Rotarlo o añadir sombras", fondo: "bg-bosque", el: <img src={`${L}/logo-principal.svg`} alt="Ejemplo incorrecto: logotipo girado y con sombra" width={170} style={{ transform: "rotate(-8deg)", filter: "drop-shadow(4px 4px 3px #1FCBB8)" }} /> },
            { ok: false, t: "Invadir la zona de seguridad", fondo: "bg-bosque", el: <div className="flex items-center gap-1"><img src={`${L}/isotipo.svg`} alt="" width={36} height={36} /><img src={`${L}/logo-principal.svg`} alt="Ejemplo incorrecto: logotipo pegado a otro elemento" width={170} /></div> },
          ].map((e) => (
            <figure key={e.t} className="space-y-2">
              <div className={`flex h-28 items-center justify-center overflow-hidden rounded-xl ${e.fondo}`}>{e.el}</div>
              <figcaption className="text-sm">
                <span className={`mr-1 inline-block rounded-full border-2 px-2 text-xs font-bold ${e.ok ? "border-tinta" : "border-red-700 text-red-700"}`}>{e.ok ? "Correcto" : "Incorrecto"}</span>
                {e.t}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
