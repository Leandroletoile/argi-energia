# Arquitectura

[← Volver al README](../README.md)

Argi Energia es una única aplicación Next.js (App Router). No hay servicios separados ni base de datos. Este documento describe cómo está organizado el código, qué responsabilidad tiene cada parte y cómo circula la información.

## Principio de diseño

La dependencia entre capas es **unidireccional**:

```text
páginas  →  componentes y hooks  →  lógica de dominio (lib/*.ts)
```

La lógica de dominio no importa React ni APIs del navegador. Por eso se puede probar directamente con Node (ver [TESTING.md](TESTING.md)) y la interfaz no puede contener reglas de precios o fechas por accidente.

## Estructura de carpetas

```text
argi-energia/
├── app/                      Rutas (Next.js App Router)
│   ├── page.tsx              Inicio
│   ├── consumo/              Análisis de consumo
│   ├── lecturas/             Contador, lecturas y solicitud de potencia
│   ├── eficiencia/           Recomendaciones y objetivo de ahorro
│   ├── comparador/           Comparación de tarifas
│   ├── contratar/            Contratación (página de servidor + formulario cliente)
│   ├── facturas/             Listado, detalle, pago, impresión y CSV
│   ├── averias/              Incidencias
│   ├── cuenta/               Datos de contacto, contrato e historial
│   ├── diseno/               Guía de estilo
│   ├── entrar/               Acceso de demostración
│   ├── api/consumo/          GET: meses cerrados, noviembre por días, reparto por franjas
│   ├── api/facturas/         GET: facturas históricas cerradas
│   ├── layout.tsx            Layout raíz y plantilla de título
│   └── globals.css           Tailwind, tokens de marca, estilos de impresión y foco
├── components/               Piezas de presentación y secciones de pantalla
├── lib/                      Lógica de dominio y hooks que la conectan con React
├── tests/                    17 archivos, 104 tests
├── docs/                     Documentación técnica y de diseño
├── public/                   brand/ (logotipo, hero) y diseno/ (imágenes de la guía de estilo)
├── middleware.ts             Protección de páginas con la sesión de demostración
├── next.config.mjs           Cabeceras de seguridad y ajuste de lint en el build
└── .eslintrc.json            next/core-web-vitals
```

## Responsabilidades

### `app/`

Cada carpeta es una ruta. Las páginas componen la pantalla, mantienen el estado local de interfaz (filtros, pestañas, campos de formulario) y llaman a hooks. Casi todas son Client Components porque sus datos proceden del estado del navegador; `contratar/page.tsx` es una página de servidor que lee los parámetros de la URL y entrega el formulario cliente. Cada ruta secundaria tiene un `layout.tsx` mínimo que solo declara su título.

### `components/`

| Componente | Responsabilidad |
|---|---|
| `ConsumoChart` | Único archivo que importa Recharts. Recibe arreglos y definición de series; ofrece barras, líneas y áreas, tooltips con unidades, estado vacío y tabla de datos plegable. |
| `Card`, `StatCard` | Contenedor base e indicador de un valor. |
| `TarjetaRecomendacion` | Presenta una recomendación con problema, acción, ahorro, período, supuestos y enlace. |
| `InicioSimulado` | Secciones de Inicio: panel de factura estimada, indicadores, recomendaciones, alertas y evolución. |
| `FormularioContrato` | Formulario de contratación en cuatro pasos. |
| `FacturaDocumento`, `PagoSimulado`, `ResumenFactura` | Documento de factura, pago simulado y resumen de la última factura. |
| `Nav`, `Estructura` | Barra lateral agrupada, enlace para saltar al contenido y marco de página. |
| `Glosario`, `Esqueleto`, `EstadoError` | Guía de kW/kWh, estado de carga y estado de error con reintento. |

### `lib/`

| Módulo | Responsabilidad |
|---|---|
| `historico.ts` | Consumo mensual cerrado (enero de 2025 a noviembre de 2026) y noviembre día a día. Única fuente de esos datos. |
| `simulacion.ts` | Generador determinista del contador: consumo por hora, lecturas acumuladas, franjas, avisos del día. |
| `consumo.ts` | Serie mensual unificada (histórico + contador), comparativas mensual y anual, acumulado del mes, lecturas por mes. |
| `fechas.ts` | Utilidades de fechas ISO en UTC. |
| `calculos.ts`, `tarifas.ts`, `data.ts` | Precios, impuestos, catálogo de tarifas y reparto por franjas. |
| `potencia.ts` | Picos de potencia estimados y recomendación de potencia. |
| `contrato.ts` | Solicitudes, contrato vigente por fecha, permanencia e historial. |
| `facturacion.ts` | Facturas derivadas, fechas de emisión y vencimiento, estados. |
| `recomendaciones.ts`, `resumen.ts`, `eficiencia.ts` | Recomendaciones estructuradas, proyección del mes y objetivo de ahorro. |
| `contratacion.ts`, `perfil.ts`, `lecturas.ts`, `averias.ts`, `texto.ts` | Validación y saneamiento de formularios y de datos guardados. |
| `pagos.ts`, `sesion.ts`, `api.ts` | Totales de pagos, reglas de sesión y utilidades de la API simulada. |
| `useSimulacion`, `useContrato`, `useFacturas`, `useEscenario`, `useApi` | **Únicos archivos que tocan `localStorage`, eventos y `fetch`.** Conectan la lógica con React. |

## Diagrama de capas

```mermaid
flowchart TB
  subgraph UI["Presentación: app/ y components/"]
    Pags["Páginas<br/>Inicio, Consumo, Contador,<br/>Eficiencia, Tarifas, Contratar,<br/>Facturas, Averías, Cuenta"]
    Comps["Componentes<br/>ConsumoChart, StatCard, Card,<br/>TarjetaRecomendacion, Nav"]
  end

  subgraph Estado["Estado del navegador: lib/use*.ts"]
    Esc["useEscenario"]
    Con["useContrato"]
    Fac["useFacturas"]
    Sim["useSimulacion"]
    Api["useApi"]
  end

  subgraph Dominio["Lógica de dominio: lib/*.ts, sin React"]
    Hist["historico<br/>meses cerrados"]
    Gen["simulacion<br/>contador simulado"]
    Ser["consumo<br/>serie mensual"]
    Precio["calculos, tarifas<br/>precios e impuestos"]
    Ctr["contrato<br/>solicitudes"]
    Bill["facturacion<br/>facturas"]
    Rec["recomendaciones"]
  end

  Almacen[("localStorage<br/>y cookie demo")]
  Handlers["Route Handlers<br/>/api/consumo, /api/facturas"]
  MW["middleware.ts"]

  Pags --> Comps
  Pags --> Estado
  Esc --> Sim
  Esc --> Con
  Fac --> Con
  Fac --> Sim
  Sim --> Almacen
  Con --> Almacen
  Fac --> Almacen
  Esc --> Ser
  Esc --> Rec
  Con --> Ctr
  Fac --> Bill
  Api --> Handlers
  Handlers --> Hist
  Handlers --> Bill
  Hist --> Ser
  Gen --> Ser
  Gen --> Bill
  Precio --> Bill
  Precio --> Rec
  Ctr --> Bill
  Ctr --> Rec
  Ser --> Rec
  MW -.-> Pags
```

## Flujo de información

Un cambio de estado llega a todas las pantallas sin sincronización manual: los hooks escriben en `localStorage`, emiten un evento del navegador y todos los componentes suscritos recalculan desde los mismos datos.

```mermaid
sequenceDiagram
  participant U as Usuario
  participant P as Página
  participant H as Hooks
  participant L as Lógica de dominio
  participant S as localStorage

  U->>P: Pulsa "Simular 7 días"
  P->>H: avanzar(7)
  H->>S: Guarda los días simulados
  S-->>H: Evento de cambio
  H->>L: generarDias, serieMensual
  H->>L: contratoEn(solicitudes, fecha)
  H->>L: facturasSimuladas, recomendaciones
  L-->>H: Series, facturas y consejos
  H-->>P: Nuevos valores
  P-->>U: Inicio, Facturas y Tarifas se actualizan
```

## Estado y persistencia

No hay librería de estado global ni proveedores de contexto. El estado compartido vive en el navegador y se expone con hooks que usan `useSyncExternalStore`.

| Clave de `localStorage` | Hook / página | Contenido |
|---|---|---|
| `argi-simulacion` | `useSimulacion` | Número de días simulados |
| `argi-solicitudes` | `useContrato` | Solicitudes de cambio de contrato |
| `argi-pagos` | `useFacturas` | Identificadores de facturas pagadas |
| `argi-perfil` | Mi cuenta, Contratar | Email, teléfono y preferencia de avisos |
| `argi-lecturas` | Contador y potencia | Lecturas manuales enviadas |
| `argi-averias` | Averías | Incidencias registradas |

Además, la cookie `argi-sesion` (24 h) marca la sesión de demostración. Si el almacenamiento no está disponible, los hooks mantienen una copia en memoria. Todo dato leído se valida y se descarta si tiene una forma inesperada.

Composición: `useEscenario` combina el simulador, el contrato y las recomendaciones una vez por pantalla; `useFacturas` mezcla las facturas históricas de la API con las que genera el contador.

## API simulada y sesión

| Endpoint | Devuelve | Notas |
|---|---|---|
| `GET /api/consumo` | `{ historico, diario, franjas }` | Meses cerrados, noviembre por días y reparto por franjas. |
| `GET /api/facturas` | Facturas cerradas de enero de 2025 a noviembre de 2026 | Sin estado: depende de la fecha simulada y de los pagos, que el cliente conoce. |

Ambos esperan 500 ms para imitar la latencia y responden con error si se añade `?fallo=1`, lo que permite mostrar los estados de carga y de error.

`middleware.ts` redirige a `/entrar` toda ruta salvo `/entrar` y `/api` cuando falta la cookie `argi-sesion`. `next.config.mjs` añade cabeceras `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` y `Permissions-Policy`.

## Decisiones arquitectónicas

| Decisión | Motivo |
|---|---|
| Lógica de dominio sin React | Se prueba con Node y la interfaz no contiene reglas de negocio. |
| Facturas derivadas, no almacenadas | Una factura que no coincide con el contador rompería la coherencia del producto. |
| Una sola fuente del histórico (`historico.ts`) | Elimina números duplicados entre gráficos, facturas y comparativas. |
| Cambios de contrato como solicitudes con fecha | El contrato vigente depende de la fecha, así el historial y las facturas pasadas siguen correctos. |
| `localStorage` con `useSyncExternalStore` | Suscripción correcta a estado externo sin añadir una librería de estado. |
| Simulador determinista con semilla | Demos y tests reproducibles. |
| Fechas en UTC (`fechas.ts`) | Sin desfases horarios al cruzar meses y años. |
| Validadores propios con saneamiento | Los formularios son pequeños; el dato guardado se revalida al leerlo. |
| Un único wrapper de gráficos | Comportamiento y accesibilidad coherentes en un solo lugar. |
| Lint fuera del build | Un aviso de estilo no debe impedir un despliegue; se ejecuta con `npm run lint`. |
| Animación de entrada con CSS | El contenido es visible antes de la hidratación y respeta `prefers-reduced-motion`. |
