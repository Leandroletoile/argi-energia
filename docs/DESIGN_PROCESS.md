# Proceso de identidad visual y diseño

[← Volver al README](../README.md)

Este documento recoge el recorrido visual de Argi Energia: logotipo, paleta, fotografía del hero y su aplicación a la interfaz. Solo describe lo que se puede comprobar en el repositorio o en las capturas existentes. Donde falta evidencia, se indica como **pendiente** para que el autor la complete.

## Resumen del material disponible

| Etapa | Evidencia en el repositorio | Estado |
|---|---|---|
| 1. Concepto inicial | Ninguna | Pendiente |
| 2. Exploración de identidad | Ninguna | Pendiente |
| 3. Logotipo | `public/brand/logo.svg`; commit `feat: agrega logo y favicon` (4 de diciembre de 2026) | Parcial |
| 4. Paleta y lenguaje visual | Tokens en `app/globals.css`; página `/diseno` | Documentado |
| 5. Fotografía del hero | `public/diseno/01-fotografia-original.png`; crédito a cottonbro studio | Documentado |
| 6. Edición en Photopea | Capturas `02` a `06` en `public/diseno/` | Documentado |
| 7. Versiones del hero | Capturas `02`, `03`, `04`, `06` | Documentado |
| 8. Aplicación a la interfaz | Código de `app/` y `components/` | Documentado |
| 9. Decisiones de UX | Código de `app/` y `components/` | Documentado |
| 10. Resultado final | `public/brand/hero.webp`, `public/brand/logo.svg` | Documentado |

## 1. Concepto inicial

Argi Energia es el área de clientes de una comercializadora eléctrica ficticia para un hogar en España, con la que se quería presentar un producto de gestión energética y no un panel genérico.

**Pendiente:** el brief original, el origen del nombre «Argi» y las referencias o moodboard que guiaron el concepto. No hay material en el repositorio que los documente.

## 2. Exploración de propuestas de identidad

**Pendiente.** No existen en el repositorio propuestas alternativas de identidad, bocetos ni comparativas anteriores a la versión elegida. Evidencia a incorporar si se conserva: bocetos o capturas de las propuestas descartadas, con una nota breve del criterio de descarte.

## 3. Logotipo

El logotipo final es `public/brand/logo.svg` (436 × 96 px de lienzo), un archivo vectorial con tres partes que se leen en la estructura de sus capas:

- **Isotipo:** una letra «A» en turquesa (`#1FCBB8`) atravesada por un travesaño con forma de rayo en gris niebla (`#F4F7F7`), que une la inicial del nombre con la idea de electricidad.
- **Nombre:** las palabras «Argi» y «Energia» como trazados vectoriales en `#F4F7F7`, pensadas para fondo oscuro.
- Está construido para usarse sobre el color de marca oscuro (`#0b1417`).

Se introdujo en el repositorio junto con el favicon en el commit `feat: agrega logo y favicon`.

**Pendiente:** proceso de desarrollo del logotipo, herramienta utilizada, versiones intermedias y criterio de selección.

## 4. Paleta cromática y lenguaje visual

La paleta se define como tokens de Tailwind con `@theme` en `app/globals.css` y se muestra en la página `/diseno`.

| Token | Valor | Uso en la interfaz |
|---|---|---|
| `bosque` | `#0b1417` | Barra lateral, botones principales, fondo del logotipo y base del degradado del hero |
| `lima` | `#1fcbb8` | Único color de acento: navegación activa, avances, resaltados y series de gráficos |
| `niebla` | `#f4f7f7` | Fondo de página y texto sobre superficies oscuras |
| `tinta` | `#162023` | Texto principal |

**Lenguaje visual observable en la aplicación**

- Tonos oscuros azulados para la estructura y un único acento turquesa.
- Superficies claras en tarjetas con bordes suaves y sombra ligera.
- Tipografía del sistema (`system-ui`), sin fuentes web.
- Iconografía lineal de Lucide, siempre acompañada de texto.
- Gráficos con una paleta limitada: turquesa para el dato actual y gris para la referencia.

**Pendiente:** justificación de la elección cromática y, si existen, pruebas de contraste o alternativas descartadas.

## 5. Fotografía del hero

Fotografía de **cottonbro studio** en Pexels (identificador `6183904`), que muestra un teléfono móvil sostenido en una mano. Se descargó como `pexels-photo-6183904.jpg`, el archivo que aparece abierto en las capturas de Photopea.

![Fotografía original](../public/diseno/01-fotografia-original.png)

Fuente: <https://www.pexels.com/photo/close-up-shot-of-a-person-holding-a-smartphone-6183904/>

**Pendiente:** criterio de selección y otras fotografías consideradas.

## 6. Edición y composición en Photopea

La imagen se trabajó en Photopea con operaciones hechas desde la interfaz y mediante scripts, según indica la propia página `/diseno`. Las capturas muestran tres documentos de trabajo abiertos: `hero-01-base.psd`, `hero-02-tratamiento.psd` y `hero-03-final.psd`.

La estructura de capas del documento final, visible en la captura de estructura, es la siguiente:

| Grupo | Contenido |
|---|---|
| `00 — Fondo #0B1417` | Capa de fondo en el color de marca |
| `01 — Fotografía original` | Fotografía de Pexels |
| `02 — Recorte y composición` | Guía de la zona visible |
| `03 — Correcciones fotográficas` | Brillo/contraste y ajuste de tono-saturación (−28) |
| `04 — Color y degradados` | Tinte turquesa `#1FCBB8` y degradado `#0B1417` con máscara |
| `06 — Gráficos y detalles` | Línea base, puntos de datos, curva de consumo y barras de consumo de junio a noviembre |
| `07 — Ajustes finales` | Ajustes de cierre |

![Estructura de capas en Photopea](../public/diseno/05-hero-estructura-capas.png)

Los archivos `.psd` no están en el repositorio. Las capturas muestran los valores de brillo y contraste de forma truncada, por lo que no se reproducen aquí.

## 7. Evolución de las versiones del hero

| Paso | Captura | Qué muestra |
|---|---|---|
| 1. Base | ![Base](../public/diseno/02-hero-base.png) | Lienzo de 2400 × 720 px y recorte de la fotografía para la franja visible del hero |
| 2. Tratamiento | ![Tratamiento](../public/diseno/03-hero-tratamiento.png) | Corrección de brillo, contraste y saturación, tinte turquesa y degradado con máscara |
| 3. Composición final | ![Final](../public/diseno/04-hero-final.png) | Se añade el gráfico de consumo con los datos de junio a noviembre de la demostración |

**Comparativa.** La captura siguiente muestra el hero sin y con el grupo `04 — Color y degradados`: el grupo oscurece el lado izquierdo con un degradado y unifica el color con la marca, dejando espacio para el texto de bienvenida.

![Comparativa con y sin el grupo de color y degradados](../public/diseno/06-hero-comparativa.png)

**Pendiente:** versiones intermedias descartadas y la razón de los cambios entre ellas.

## 8. Aplicación de la identidad a la interfaz

El resultado exportado es `public/brand/hero.webp` (2400 × 720 px, unos 40 KB).

| Dónde | Cómo se aplica |
|---|---|
| Inicio | Cabecera con `hero.webp` como fondo y un degradado negro de izquierda a derecha para que el saludo se lea sobre la imagen |
| Entrar | `hero.webp` a pantalla completa con opacidad del 40 % y un degradado vertical en `bosque` |
| Barra lateral | Fondo `bosque` con el logotipo y acento `lima` en la página activa |
| Factura | Cabecera `bosque` con el logotipo y una franja `lima`, con las zonas de color forzadas para impresión |
| Gráficos | Turquesa y grises de la paleta |

El logotipo aparece en la barra lateral, la pantalla de acceso, la factura y la guía de estilo.

## 9. Decisiones de diseño y UX

Criterios que se pueden observar en el código:

| Decisión | Dónde se ve |
|---|---|
| Una sola tarjeta dominante en Inicio (la factura estimada) y varias secundarias | Jerarquía de Inicio |
| Navegación agrupada en «Mi energía» y «Mi contrato» | `Nav` |
| kWh y kW siempre diferenciados, con un glosario plegable | `Glosario`, etiquetas y tooltips |
| Todo dato simulado se rotula como tal junto al número | Tarjetas y textos de apoyo |
| Cada gráfico tiene una tabla equivalente | `ConsumoChart` |
| Los cambios de contrato se presentan como solicitudes con estado | Contador y potencia, Contratar |
| Estados de carga y de error con opción de reintento | `Esqueleto`, `EstadoError` |
| Enlace para saltar al contenido, foco visible y movimiento reducido | `Estructura`, `globals.css` |
| Impresión de facturas con estilos propios | `globals.css`, `FacturaDocumento` |

**Pendiente:** si hubo pruebas con usuarios o revisiones de usabilidad, incorporar sus conclusiones.

## 10. Resultado final aplicado al producto

La identidad final combina el logotipo vectorial, la paleta de cuatro colores y el hero compuesto, aplicados de forma coherente en Inicio, acceso, navegación y factura. La página `/diseno` de la aplicación reúne la paleta, el logotipo y las capturas del proceso del hero.

## Evidencia que falta

- Brief o concepto inicial y origen del nombre.
- Propuestas de identidad descartadas y criterio de selección.
- Proceso de creación del logotipo y herramienta utilizada.
- Otras fotografías consideradas para el hero.
- Versiones intermedias del hero y los archivos `.psd`, si se decide conservarlos fuera del repositorio.
- Capturas finales de la aplicación (ver README).
