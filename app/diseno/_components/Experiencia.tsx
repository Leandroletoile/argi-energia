import { Etiqueta, Parrafo, Subtitulo } from "./Piezas";

const marca = <Etiqueta tipo="interpretacion">reconstrucción retrospectiva a partir del código</Etiqueta>;

function Flecha({ id }: { id: string }) {
  return (
    <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0 L10 5 L0 10 z" fill="#162023" />
    </marker>
  );
}

function Nodo({ x, y, t, d, fuerte = false }: { x: number; y: number; t: string; d: string; fuerte?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width="200" height="50" rx="10" fill={fuerte ? "#0B1417" : "#FFFFFF"} stroke="#162023" strokeWidth="1.5" />
      <text x={x + 100} y={y + 22} textAnchor="middle" fontSize="14" fontWeight="700" fill={fuerte ? "#F4F7F7" : "#162023"} fontFamily="system-ui, sans-serif">{t}</text>
      <text x={x + 100} y={y + 39} textAnchor="middle" fontSize="11" fill={fuerte ? "#1FCBB8" : "#162023"} fontFamily="system-ui, sans-serif">{d}</text>
    </g>
  );
}

function MapaRelaciones() {
  const f = "url(#flecha)";
  const lab = { fontSize: 11, fill: "#162023", fontFamily: "system-ui, sans-serif" } as const;
  return (
    <svg viewBox="0 0 780 300" role="img" aria-label="Relaciones entre secciones: el contador alimenta el consumo; el consumo alimenta las facturas, las tarifas y la eficiencia; las tarifas llevan a contratar; contratar crea una solicitud en la cuenta, y el contrato vigente determina la factura" className="w-full rounded-xl border border-black/10 bg-white">
      <defs><Flecha id="flecha" /></defs>
      <Nodo x={10} y={10} t="Contador y potencia" d="lecturas simuladas" fuerte />
      <Nodo x={290} y={10} t="Mi consumo" d="series por día, mes y año" />
      <Nodo x={570} y={10} t="Facturas" d="derivadas de las series" />
      <Nodo x={10} y={125} t="Eficiencia" d="recomendaciones explicadas" />
      <Nodo x={290} y={125} t="Tarifas" d="comparador con tu perfil" />
      <Nodo x={570} y={125} t="Mi cuenta" d="contrato y solicitudes" />
      <Nodo x={290} y={240} t="Contratar" d="cambio en cuatro pasos" />
      <path d="M210 35 L288 35" stroke="#162023" strokeWidth="1.5" markerEnd={f} />
      <text x="249" y="28" textAnchor="middle" {...lab}>lecturas</text>
      <path d="M490 35 L568 35" stroke="#162023" strokeWidth="1.5" markerEnd={f} />
      <text x="529" y="28" textAnchor="middle" {...lab}>mes cerrado</text>
      <path d="M390 60 L390 123" stroke="#162023" strokeWidth="1.5" markerEnd={f} />
      <text x="396" y="96" {...lab}>perfil horario</text>
      <path d="M288 150 L212 150" stroke="#162023" strokeWidth="1.5" markerEnd={f} />
      <text x="250" y="143" textAnchor="middle" {...lab}>ahorro</text>
      <path d="M390 175 L390 238" stroke="#162023" strokeWidth="1.5" markerEnd={f} />
      <text x="396" y="210" {...lab}>elegir</text>
      <path d="M490 258 L640 177" stroke="#162023" strokeWidth="1.5" markerEnd={f} />
      <text x="590" y="232" {...lab}>solicitud</text>
      <path d="M670 123 L670 62" stroke="#162023" strokeWidth="1.5" markerEnd={f} />
      <text x="676" y="96" {...lab}>contrato vigente</text>
      <path d="M110 125 L110 62" stroke="#162023" strokeWidth="1.5" strokeDasharray="4 3" markerEnd={f} />
      <text x="116" y="98" {...lab}>potencia</text>
    </svg>
  );
}

function Inicio() {
  const caja = (x: number, y: number, w: number, h: number, n: string, t: string, dark = false) => (
    <g key={n}>
      <rect x={x} y={y} width={w} height={h} rx="6" fill={dark ? "#0B1417" : "#FFFFFF"} stroke="#162023" strokeWidth="1.2" />
      <text x={x + 8} y={y + 15} fontSize="11" fontWeight="700" fill={dark ? "#1FCBB8" : "#162023"} fontFamily="system-ui, sans-serif">{n}</text>
      <text x={x + 22} y={y + 15} fontSize="10" fill={dark ? "#F4F7F7" : "#162023"} fontFamily="system-ui, sans-serif">{t}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 360 308" role="img" aria-label="Esquema de la jerarquía de Inicio, de arriba abajo: saludo, factura estimada con su resumen, cuatro indicadores, recomendaciones y alertas, evolución de doce meses y accesos rápidos" className="w-full max-w-md rounded-xl border border-black/10 bg-niebla">
      {caja(10, 10, 340, 38, "1", "Saludo y aviso de datos simulados", true)}
      {caja(10, 56, 222, 70, "2", "Factura estimada")}
      {caja(240, 56, 110, 70, "3", "Última factura")}
      {[0, 1, 2, 3].map((i) => caja(10 + i * 86, 134, 80, 36, `${4}`, i === 0 ? "Consumo" : i === 1 ? "Potencia" : i === 2 ? "Ahorro" : "Próxima"))}
      {caja(10, 178, 166, 52, "5", "Recomendaciones")}
      {caja(184, 178, 166, 52, "5", "Alertas")}
      {caja(10, 238, 340, 30, "6", "Evolución de 12 meses")}
      {caja(10, 274, 340, 24, "7", "Accesos rápidos")}
    </svg>
  );
}

const recorridos = [
  { t: "¿Por qué subió mi factura?", p: ["Inicio: factura estimada frente a la anterior", "Mi consumo: día, mes o año", "Eficiencia: recomendación con sus supuestos"] },
  { t: "¿Me conviene otra tarifa?", p: ["Tarifas: coste de cada una con tu perfil", "Contratar: cuatro pasos, con la tarifa elegida", "Mi cuenta: solicitud con estado y fecha", "Contador y potencia: la solicitud avanza al simular días"] },
  { t: "¿Pago potencia que no uso?", p: ["Inicio o Eficiencia: aviso de potencia", "Contador y potencia: picos frente a la potencia contratada", "Solicitud de cambio de potencia", "Mi cuenta: seguimiento"] },
  { t: "Revisar y pagar una factura", p: ["Facturas: filtrar por estado y año", "Detalle de la factura", "Pago simulado, PDF o CSV"] },
];

const decisiones = [
  ["Explicar antes que mostrar", "Un glosario plegable define kW, kWh, tarifa y franjas; cada recomendación separa «Qué ocurre» de «Qué hacer» y declara sus supuestos.", "Glosario, Eficiencia"],
  ["Una sola cifra protagonista", "Inicio da el mayor peso a la factura estimada, con su comparación y una barra de avance del mes.", "Inicio"],
  ["Los números coinciden", "La factura, el consumo, el comparador y las recomendaciones salen de las mismas series.", "Todo el portal"],
  ["Decir qué es simulado", "Cada dato de demostración se rotula como tal junto a la cifra.", "Inicio, Consumo, Tarifas, Facturas"],
  ["Los cambios son procesos", "Cambiar de tarifa o potencia crea una solicitud con estado y fecha efectiva, no un interruptor.", "Contratar, Mi cuenta"],
  ["Los datos se pueden leer de dos formas", "Cada gráfico tiene una tabla equivalente.", "Gráficos"],
] as const;

export default function Experiencia() {
  return (
    <div className="space-y-12 border-t border-tinta/20 pt-10">
      <div className="space-y-3">
        <Subtitulo>Experiencia de producto</Subtitulo>
        <Parrafo>
          Argi no es solo una identidad: es un portal de cliente. Esta parte explica cómo está organizado y por qué, con diagramas reconstruidos a partir de la aplicación existente. No son bocetos originales ni se presentan como tales.
        </Parrafo>
        <p>{marca}</p>
      </div>

      <div className="space-y-4">
        <h4 className="text-lg font-semibold">Arquitectura de navegación</h4>
        <Parrafo>
          Ocho secciones en dos grupos que responden a dos preguntas: «cómo va mi energía» y «cómo está mi contrato». La navegación es una barra lateral fija en escritorio y un menú desplegable en móvil, con el mismo orden y los mismos grupos en los dos.
        </Parrafo>
        <div className="grid gap-4 md:grid-cols-2">
          {[
            ["Mi energía", ["Inicio", "Mi consumo", "Contador y potencia", "Eficiencia"], "Entender el uso: cuánto, cuándo y qué hacer con ello."],
            ["Mi contrato", ["Tarifas", "Facturas", "Averías", "Mi cuenta"], "Gestionar lo contratado: precio, facturas, incidencias y datos."],
          ].map(([g, l, d]) => (
            <div key={g as string} className="rounded-xl border border-black/10 bg-white p-4">
              <h5 className="font-semibold">{g as string}</h5>
              <p className="mt-1 text-sm">{d as string}</p>
              <ol className="mt-3 flex flex-wrap gap-2 text-sm">
                {(l as string[]).map((x) => <li key={x} className="rounded-lg bg-bosque px-3 py-1 text-niebla">{x}</li>)}
              </ol>
            </div>
          ))}
        </div>
        <ul className="max-w-prose list-disc space-y-1 pl-5">
          <li><b>Contratar</b> no tiene entrada propia en el menú: se llega desde Tarifas, con la tarifa y el consumo elegidos, o desde una recomendación.</li>
          <li><b>Entrar</b> es la única pantalla sin menú, y <b>Proceso de diseño</b> es pública y enlazada desde el pie de página.</li>
          <li><b>Salir</b> cierra la sesión de demostración desde el propio menú.</li>
        </ul>
        <p><Etiqueta tipo="evidencia">código de Nav.tsx</Etiqueta></p>
      </div>

      <div className="space-y-4">
        <h4 className="text-lg font-semibold">Jerarquía de información en Inicio</h4>
        <div className="grid items-start gap-6 md:grid-cols-[minmax(0,26rem)_1fr]">
          <Inicio />
          <ol className="max-w-prose list-decimal space-y-2 pl-5">
            <li><b>Saludo.</b> Sitúa a la persona y avisa de que los datos son simulados.</li>
            <li><b>Factura estimada.</b> La cifra más grande de la pantalla, con su comparación y el avance del mes.</li>
            <li><b>Última factura.</b> Su estado y su importe, junto a la estimación.</li>
            <li><b>Cuatro indicadores.</b> Consumo del mes, potencia contratada, mayor ahorro posible y próxima facturación, con un icono decorativo cada uno.</li>
            <li><b>Recomendaciones y alertas.</b> Lo accionable, con enlace a la pantalla donde se actúa.</li>
            <li><b>Evolución de 12 meses.</b> La tendencia, después de lo inmediato.</li>
            <li><b>Accesos rápidos.</b> Cuatro atajos al final.</li>
          </ol>
        </div>
        <p>{marca} <Etiqueta tipo="evidencia">orden leído en app/page.tsx</Etiqueta></p>
        <Parrafo>
          El criterio es ir de lo inmediato («cuánto voy a pagar») a lo explicativo («por qué») y a lo accionable («qué hago»). El color de acento se reserva para el elemento activo y las acciones.
        </Parrafo>
      </div>

      <div className="space-y-4">
        <h4 className="text-lg font-semibold">Recorridos principales</h4>
        <div className="grid gap-4 md:grid-cols-2">
          {recorridos.map((r) => (
            <div key={r.t} className="rounded-xl border border-black/10 bg-white p-4">
              <h5 className="font-semibold">{r.t}</h5>
              <ol className="mt-3 space-y-2 text-sm">
                {r.p.map((x, i) => (
                  <li key={x} className="flex gap-3"><span aria-hidden className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-bosque text-xs font-bold text-niebla">{i + 1}</span>{x}</li>
                ))}
              </ol>
            </div>
          ))}
        </div>
        <p>{marca} <Etiqueta tipo="evidencia">enlaces comprobados en el código</Etiqueta></p>
      </div>

      <div className="space-y-4">
        <h4 className="text-lg font-semibold">Consumo, contador, tarifas y facturación</h4>
        <Parrafo>
          La idea que organiza el producto es que estas cuatro cosas son la misma información vista desde cuatro ángulos. El contador genera las lecturas; las lecturas forman las series de consumo; la factura sale de esas series y del contrato vigente al cierre del mes; el comparador usa el mismo perfil horario para calcular cada tarifa, y las recomendaciones se calculan con las mismas series que alimentan los gráficos.
        </Parrafo>
        <MapaRelaciones />
        <p>{marca} <Etiqueta tipo="evidencia">relaciones descritas en la lógica de negocio</Etiqueta></p>
      </div>

      <div className="space-y-4">
        <h4 className="text-lg font-semibold">Criterios de diseño responsive</h4>
        <ul className="max-w-prose list-disc space-y-1 pl-5">
          <li>Desde 768 px la navegación es una barra lateral fija de 240 px. Por debajo, una cabecera con el logotipo y un botón de menú.</li>
          <li>Las tarjetas de indicador pasan de cuatro columnas a dos y a una.</li>
          <li>Las tablas largas se desplazan dentro de su propio contenedor, sin ensanchar la página.</li>
          <li>Los gráficos se adaptan al ancho y reducen las etiquetas del eje; cada uno tiene su tabla de datos.</li>
          <li>El texto más pequeño mide 12 px.</li>
        </ul>
        <p><Etiqueta tipo="evidencia">comprobado a 1440, 1024, 768 y 390 px</Etiqueta> El detalle de la comprobación está en el capítulo 08.</p>
      </div>

      <div className="space-y-4">
        <h4 className="text-lg font-semibold">Cómo se traduce la claridad en decisiones de interfaz</h4>
        <div className="overflow-x-auto rounded-xl border border-black/10 bg-white">
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <caption className="sr-only">Principios de claridad y su traducción en la interfaz</caption>
            <thead><tr className="bg-tinta text-niebla"><th scope="col" className="p-3">Principio</th><th scope="col" className="p-3">Decisión concreta</th><th scope="col" className="p-3">Dónde</th></tr></thead>
            <tbody>
              {decisiones.map(([p, d, w]) => (
                <tr key={p} className="border-b border-black/10 align-top last:border-0">
                  <th scope="row" className="p-3 font-semibold">{p}</th>
                  <td className="p-3">{d}</td>
                  <td className="p-3">{w}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Parrafo>
          La consistencia sale de un conjunto pequeño de piezas repetidas: una sola tarjeta contenedora, una tarjeta de indicador, cuatro colores de marca, tres radios y una familia tipográfica. Los componentes que lo muestran están en el capítulo 07.
        </Parrafo>
      </div>
    </div>
  );
}
