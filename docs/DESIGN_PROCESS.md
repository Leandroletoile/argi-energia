# Proceso de identidad visual y diseño

[← Volver al README](../README.md)

> **Argi Energia. La energía, más clara.**
> Caso de estudio del proceso de diseño de una comercializadora eléctrica digital: de la idea de marca a la experiencia del portal de cliente.

Este documento cuenta por qué Argi tiene la identidad y la experiencia digital que tiene. Combina lo que se puede comprobar en el repositorio con una lectura de diseño escrita después, y distingue siempre una cosa de la otra.

## Cómo leer este documento

Cada afirmación relevante lleva una de estas etiquetas:

| Etiqueta | Significa |
|---|---|
| **[Hecho]** | Se puede comprobar en el repositorio, en un archivo conservado o en el código de la aplicación. |
| **[Decisión confirmada]** | La declaró el autor del proyecto. No hay un archivo que la respalde, pero tampoco se pone en duda. |
| **[Retrospectiva]** | Justificación, regla o diagrama redactado ahora (incluido el cierre del caso) para explicar el resultado que existe. Es una lectura de diseño, **no** un relato de lo que se pensó en su momento. |
| **[Pendiente]** | No hay material. Se indica y no se inventa. |

Este caso de estudio **no** afirma que hubiera entrevistas, pruebas con usuarios, sesiones de ideación, bocetos en papel ni iteraciones en herramientas, porque no existe evidencia de ninguna de ellas.

El mismo recorrido está presentado de forma visual en la página [`/diseno`](../app/diseno/page.tsx) de la aplicación. Este es el documento de referencia del proceso de diseño. Reúne el relato, las evidencias y las herramientas (Apéndice A); los dos registros primarios, el registro técnico del hero en Photopea ([`proceso-hero.md`](design-process/proceso-hero.md)) y la procedencia de la fotografía ([`licencia-fotografia.md`](design-process/licencia-fotografia.md)), están en [`design-process/`](design-process/).

## Resumen del material disponible

| Etapa | Evidencia en el repositorio | Estado |
|---|---|---|
| 1. Concepto inicial | Nombre y concepto declarados por el autor (apartado 1); datos y textos de la aplicación | Parcial |
| 2. Exploración de identidad | Lámina `public/diseno/logo/propuestas.png` y recortes A, B y C | Documentado |
| 3. Logotipo | `public/brand/logo.svg`; cuatro variantes y el isotipo en `public/diseno/logo/` | Documentado |
| 4. Paleta y lenguaje visual | Tokens en `app/globals.css`; contrastes calculados; referencia sectorial (apartado 4) | Documentado |
| 5. Fotografía del hero | `public/diseno/hero/photopea-b-01-fotografia-original.png`; licencia Pexels | Documentado; justificación conceptual en el apartado 5 |
| 6. Edición en Photopea | Registro técnico ([`proceso-hero.md`](design-process/proceso-hero.md)), tres PSD analizados y capturas | Documentado |
| 7. Versiones del hero | Exportaciones `psd-01`, `psd-02` y `psd-03`; el hero final es la etapa 2 | Documentado |
| 8. Aplicación a la interfaz | Código de `app/` y `components/` | Documentado |
| 9. Decisiones de UX | Código de `app/` y `components/` | Documentado; sin pruebas con usuarios |
| 10. Resultado final | `public/brand/hero.webp`, `public/brand/logo.svg`, `app/icon.svg` | Documentado |

---

## 1. Concepto inicial

### El problema

Una factura eléctrica combina energía, potencia, impuestos y franjas horarias, conceptos que a menudo cuesta distinguir (un kW no es un kWh).

**[Retrospectiva]** Ese es el punto de partida que se propone para el caso: una factura que se siente opaca. Es una lectura del producto, no un hallazgo de investigación. Argi se plantea como respuesta a esa opacidad: una comercializadora energética digital para el mercado español cuyo objetivo es facilitar la comprensión y la gestión de la energía desde una experiencia más clara, accesible y visual. La aplicación es el producto que materializa esa promesa: el área de cliente de una comercializadora ficticia para un hogar en España.

**[Hecho]** El código respalda que esa preocupación está en el producto: existe un glosario que explica kW, kWh, tarifa y franjas horarias ([`Glosario`](../components/Glosario.tsx); PR #19, «explica kW, kWh y tarifa en toda la aplicacion») y una tarjeta de recomendación que separa «qué ocurre» de «qué hacer» ([`TarjetaRecomendacion`](../components/TarjetaRecomendacion.tsx)).

**[Hecho]** No hay investigación de usuarios ni de mercado: el problema anterior es la lectura del producto, no el resultado de un estudio.

### El nombre y el concepto

- **[Decisión confirmada]** «Argi» procede del término vasco *argi*, que significa «luz».
- **[Decisión confirmada]** «La energía, más clara» es el concepto creativo de la marca.

**[Retrospectiva]** Los dos se refuerzan. La luz es a la vez el producto (electricidad) y una metáfora de lo que la marca promete: claridad, transparencia y comprensión. El eslogan convierte esa metáfora en un compromiso: la energía no solo se suministra, también se entiende. La luz es además la posibilidad de hacer visible lo que suele resultar confuso: consumos, facturas, tarifas y gastos pasan a presentarse como una experiencia clara, transparente y accesible.

**[Hecho]** Los datos ficticios del cliente demo incluyen un nombre y una localidad vascos (Ane Etxeberria, Donostia; [`lib/data.ts`](../lib/data.ts)). No hay constancia de que fuera una decisión vinculada al nombre de la marca, por lo que se anota solo como observación.

### Posicionamiento

**[Retrospectiva]** El posicionamiento que se desprende del producto es el de una comercializadora que se presenta por su claridad: explica, muestra y deja el control en manos del cliente, además de permitir comparar tarifas. Todo lo demás del caso (logotipo, color, imagen y experiencia) se lee mejor como consecuencia de esa idea.

### Por qué «Argi»

**[Retrospectiva]** Un nombre en euskera da raíz y carácter propio a una marca de energía, y su significado ya contiene la promesa: la luz como imagen de lo que se entiende de un vistazo. Es corto, de dos sílabas, fácil de pronunciar y de recordar, y empieza por A, la letra con la que se construye el símbolo. Nombre e identidad visual salen así de la misma idea. **[Hecho]** La clienta de demostración, Ane Etxeberria, vive en Donostia. No se atribuye al nombre ninguna otra historia de origen.

---

## 2. Exploración de propuestas de identidad

Se exploraron tres direcciones para el símbolo y el nombre. Las tres comparten el mismo planteamiento (un símbolo turquesa sobre fondo oscuro, junto al nombre «argi energia») y difieren en qué idea ponen en el centro.

![Lámina comparativa de las propuestas A, B y C](../public/diseno/logo/propuestas.png)

**[Hecho]** La lámina es un archivo generado con un script de Python (`gen.py`, 4 de diciembre de 2026), que dibuja las tres propuestas como vectores. **No es una captura de ninguna herramienta.** La lámina mide 1600 × 1200 px. Los recortes por propuesta están en `public/diseno/logo/` (`propuesta-a-orbita.webp`, `propuesta-b-travesano-de-luz.webp` y `propuesta-c-pulso.webp`).

| Propuesta | Qué se ve **[Hecho]** | Lo que podría comunicar **[Retrospectiva]** |
|---|---|---|
| **A · Órbita** | Un arco circular abierto en turquesa con un rayo claro en el centro. Nombre en una tipografía geométrica ancha (Montserrat). | La energía como algo que fluye y se renueva. Un símbolo genérico de energía, cercano a lo que ya se ve en el sector. |
| **B · Travesaño de luz** | La letra A en turquesa cuyo travesaño es un rayo en tono claro. Nombre en una sans-serif neutra (Inter). | La inicial convertida en símbolo. Identidad propia y reconocible a partir del nombre. |
| **C · Pulso** | Un punto claro y tres barras redondeadas ascendentes en tres tonos de turquesa. Nombre en una sans-serif geométrica (DM Sans). | Medición y consumo: el lenguaje del dato. Apunta a una marca de analítica más que de energía. |

**[Decisión confirmada]** La propuesta B fue la elegida. A y C quedaron como alternativas exploradas.

**[Retrospectiva]** Leídas con el concepto «La energía, más clara», A y C resuelven la energía desde una imagen conocida (un círculo con rayo, un gráfico de barras), mientras que B parte del nombre: «argi» empieza por A, y esa A lleva dentro el rayo. Es la única de las tres en la que el símbolo y el nombre son la misma cosa.

**[Retrospectiva]** Esta es la justificación conceptual de la elección de B dentro del proyecto. Explica por qué B encaja con el concepto; no reconstruye cómo se decidió en su momento.

### Herramienta de exploración

**[Decisión confirmada]** Scissor Studio fue la herramienta de la exploración de identidad: propuestas A, B y C, desarrollo de alternativas y selección del logotipo.

**[Hecho]** No se conservan capturas ni archivos de Scissor Studio. La lámina de propuestas y los SVG finales se generaron con `gen.py`, no con esa herramienta. Más detalle en el [Apéndice A](#apéndice-a-herramientas-y-procedencia-de-los-archivos).

---

## 3. Logotipo

![Logotipo principal de Argi Energia](../public/diseno/logo/logo-principal.svg)

### La lógica de la propuesta B

**[Hecho]** El logotipo final es `public/brand/logo.svg` (436 × 96 px de lienzo). Es idéntico, salvo un salto de línea final, a `public/diseno/logo/logo-principal.svg`. Se compone de:

- **Isotipo:** una letra A en turquesa (`#1FCBB8`) atravesada por un travesaño con forma de rayo en gris niebla (`#F4F7F7`). Son dos trazados independientes: `letra-a` y `travesano-rayo`.
- **Nombre:** «argi» en peso 700 y «energia» en peso 400, convertidos a curvas. La tipografía es Inter, según el script de generación (`Inter-Bold`, `Inter-Regular`); las versiones editables de los SVG declaran Inter como `font-family`.

**[Retrospectiva]** La idea de B es que **la A y el rayo sean una sola figura**. La A es la inicial del nombre, y el rayo ocupa el lugar del travesaño, el trazo que une las dos patas. El rayo dice «electricidad»; al sustituir el trazo horizontal por una línea quebrada y clara, también dice «luz», que es el significado de *argi*. El contraste de color separa lo que se ve de un vistazo (la A) de lo que se descubre al mirar (el rayo).

**[Retrospectiva]** La diferencia de peso en el nombre (negrita para «argi», regular para «energia») pone primero el nombre propio y deja la categoría en segundo plano, lo habitual en una marca que quiere ser reconocida por su nombre.

### Versatilidad

**[Hecho]** El paquete de marca contiene cuatro piezas, todas generadas con el mismo script:

| Pieza | Uso | Colores |
|---|---|---|
| `logo-principal.svg` | Fondos oscuros | A `#1FCBB8`; travesaño y nombre `#F4F7F7` |
| `logo-fondo-claro.svg` | Fondos claros | A `#0E8F82`; travesaño y nombre `#162023` |
| `logo-monocromatico.svg` | Una sola tinta | Todo `#162023` |
| `isotipo.svg` (96 × 96 px) | Favicon y usos pequeños | Fondo `#0B1417` con esquinas redondeadas |

**[Hecho]** El isotipo es idéntico a `app/icon.svg`, el favicon de la aplicación, y se muestra a 128, 64, 48, 32 y 16 px en `public/diseno/logo/preview.png` (también generada con el script).

**[Retrospectiva]** Que el símbolo funcione aislado es consecuencia de que la inicial sea el símbolo: no hace falta añadir ningún elemento para que la marca se reconozca en una pestaña del navegador. La variante de fondo claro responde a un límite de color (el turquesa no tiene contraste suficiente sobre claro, ver apartado 4) y por eso usa un turquesa más oscuro.

### Guía de uso de la identidad

**[Retrospectiva]** El proyecto no conserva reglas de uso originales. Las siguientes se definieron al cerrar el caso, a partir de los archivos reales del logotipo y del comportamiento de la aplicación. La versión visual, con diagramas y ejemplos, está en el capítulo 04 de `/diseno`.

- **[Hecho]** Construcción, medida en `logo-principal.svg` (lienzo de 436 × 96 unidades): la marca ocupa 418 × 80; la A mide 84 × 80; entre la A y el nombre hay 21 unidades; el nombre mide 313 de ancho. La marca es unas 5,2 veces más ancha que alta.
- **Zona de seguridad:** x = 20 unidades, un cuarto de la altura de la A y casi la separación entre isotipo y nombre. Se mide desde el borde de la marca en los cuatro lados; no debe invadirla ningún texto, borde ni imagen.
- **Tamaños mínimos:** el logotipo completo, 110 px de ancho; el isotipo, 16 px. Por debajo de 110 px se usa solo el isotipo. **[Hecho]** Se renderizó el SVG a 90, 110, 130 y 150 px y se revisó la legibilidad; en la aplicación se usa a 140, 150 y 170 px.
- **Variantes:** `logo-principal.svg` sobre oscuro (y sobre fotografía solo en zonas oscurecidas); `logo-fondo-claro.svg` sobre claro; `logo-monocromatico.svg` para una sola tinta.
- **Función de cada color:** `bosque`, superficie oscura que da estabilidad y confianza; `lima` (turquesa), acento de energía, solo sobre oscuro o como relleno con texto oscuro; `niebla`, superficie clara y texto sobre oscuro, que favorece la legibilidad; `tinta`, texto sobre claro. Rojo, ámbar y verde se reservan para estados.
- **Jerarquía tipográfica** (tamaños del código): título de página 30 px en negrita; título de tarjeta 16 px en seminegrita; texto 16 px; apoyo 14 px; etiquetas y notas 12 px, el mínimo. Familia `system-ui`; Inter solo en el nombre del logotipo, convertido a curvas.
- **Iconografía:** Lucide, trazo lineal; 18 px en navegación y tarjetas, 22 px en el menú móvil, 16 px en acciones secundarias. El icono acompaña al texto, es decorativo y hereda su color; el turquesa se reserva para el elemento activo.
- **Usos incorrectos:** logotipo principal sobre claro, deformarlo, cambiar sus colores, ponerlo sobre una fotografía sin oscurecer, girarlo o añadirle sombras, y pegarlo a otros elementos dentro de la zona de seguridad.

**[Retrospectiva]** La construcción del símbolo apoya la idea de B: la A es una figura de base ancha y vértice estrecho, estable y reconocible, y el rayo ocupa el lugar del travesaño sin añadir ningún trazo ajeno a la letra, así que la A sigue leyéndose como A.

---

## 4. Paleta cromática y lenguaje visual

La paleta se define como cuatro tokens de Tailwind con `@theme` en `app/globals.css`. La página `/diseno` los llama Noche (`bosque`), Turquesa (`lima`), Niebla (`niebla`) y Tinta (`tinta`). `#0E8F82` solo aparece en la variante de logo para fondo claro y no es un token de la aplicación.

| Token | Valor | Papel **[Hecho]** | Lectura de diseño **[Retrospectiva]** |
|---|---|---|---|
| `bosque` | `#0b1417` | Barra lateral, botones principales, fondo del logotipo y base del degradado del hero | El «negro» de la marca, con un matiz azul verdoso en lugar de un negro puro. Transmite estabilidad y confianza y sirve de fondo en el que el turquesa se lee. |
| `lima` | `#1fcbb8` | Color de acento: navegación activa, avances y resaltados | La luz: representa la energía y el dinamismo. Se reserva para lo que debe verse primero. |
| `niebla` | `#f4f7f7` | Fondo de página y texto sobre superficies oscuras | Un blanco suavizado que favorece la legibilidad: descansa la vista y evita el contraste duro del blanco puro. |
| `tinta` | `#162023` | Texto principal | Un casi negro con el mismo matiz de la marca, para que el texto pertenezca a la misma familia. |

**[Hecho]** Los estados del producto (alertas, avisos, confirmaciones y errores) usan colores semánticos fuera de la paleta de marca (rojo, ámbar y verde en `TarjetaRecomendacion` y `EstadoError`). La paleta de marca da identidad; el color semántico informa del estado.

### La referencia sectorial y cromática

**[Decisión confirmada]** Antes de definir la paleta se observó una empresa real del sector, Swap Energía, por su comunicación, su lenguaje visual y, en especial, el uso de fondos oscuros con acentos turquesa. Esa referencia orientó la dirección cromática de Argi.

**[Hecho]** La paleta de Argi es propia: `#0B1417` y `#1FCBB8` frente a los `#000000` y `#1FCCBA` leídos en la web de la referencia (1 y 2 unidades de diferencia en dos canales del acento). Lo observado y la comparación completa, con los recortes, están a continuación.

**[Retrospectiva]** La referencia sirvió para validar una dirección razonable en el sector, no para copiarla. Lo que Argi añade es lo propio: un fondo con matiz, una superficie y un texto propios, una variante de logo para fondo claro y un logotipo y un hero propios. Argi no reutiliza ningún recurso de identidad de Swap Energía (ni su logotipo, ni sus textos, ni sus imágenes) y no tiene relación con ella. La decisión propia verificable es de contraste: el turquesa solo alcanza contraste suficiente sobre fondos oscuros.

**[Hecho]** Fuente: <https://www.swapenergia.com/>, consulta del 6 de diciembre de 2026 con la ventana del navegador a 1440 px. Lo observado, a partir de los estilos calculados de la página:

- Fondo de cabecera y color del tema `#000000`, y acento turquesa `#1FCCBA` en enlaces, botones y filetes.
- Cuerpo en gris `#454545` sobre blanco, con titulares en mayúsculas. Tipografías: Source Sans Pro en el cuerpo y Helvetica Neue LT en navegación y titulares.
- Una fotografía oscurecida a ancho completo con titular centrado y un botón turquesa.
- Contenido de sector: tarifas por segmento (hogares, negocios y empresas), área virtual de clientes y una llamada a enviar la factura.
- Marca: un símbolo de líneas en zigzag, «SWAP» en negrita y «energía» debajo.

**[Hecho]** Valores implementados en Argi, frente a lo observado:

| Aspecto | Referencia observada | Argi |
|---|---|---|
| Fondo oscuro | `#000000` | `#0B1417` («bosque»): un negro con matiz azul verdoso |
| Acento | `#1FCCBA` | `#1FCBB8` («lima», mostrado como Turquesa): valor propio, 1 y 2 unidades de 255 por debajo en los canales verde y azul |
| Superficies y texto | Blanco y `#454545` | `#F4F7F7` («niebla») y `#162023` («tinta») |
| Tipografía | Source Sans Pro y Helvetica Neue LT | `system-ui` en la interfaz; nombre del logotipo en Inter, en minúsculas |
| Marca | Zigzag y «SWAP» en mayúsculas | Letra A con travesaño-rayo y «argi energia» |
| Imagen principal | Fotografía oscurecida | Hero propio compuesto en Photopea (apartados 5 a 7) |

**[Hecho]** Los recortes de la referencia están en `public/diseno/references/` (`swap-01-cabecera-y-hero.webp`, `swap-02-llamada-a-enviar-factura.webp` y `swap-03-productos.webp`), reducidos a partir de capturas del 6 de diciembre de 2026 y mostrados solo como referencia, con la fuente indicada.

**[Hecho]** La dirección declarada es «fondos oscuros con acento turquesa»; la paleta se documenta tal como está en el código.

### Criterios de contraste

**[Hecho]** Contrastes calculados (WCAG), con los valores hexadecimales:

| Combinación | Contraste | Uso |
|---|---|---|
| Niebla sobre bosque | 17,3 : 1 | Válido para texto |
| Turquesa sobre bosque | 9,14 : 1 | Válido para texto |
| Turquesa sobre tinta | 8,14 : 1 | Válido para texto |
| Tinta sobre niebla | 15,41 : 1 | Válido para texto |
| `#0E8F82` sobre niebla | 3,7 : 1 | Solo títulos grandes y elementos gráficos |
| Tinta sobre blanco | 16,6 : 1 | Válido para texto |
| Turquesa sobre blanco | 2,04 : 1 | **No válido para texto** |
| Turquesa sobre niebla | 1,89 : 1 | **No válido para texto** |

**[Retrospectiva]** Esta tabla explica la estructura de color del producto: el turquesa solo funciona como color de texto o de detalle sobre fondos oscuros. Por eso la barra lateral es oscura y el acento vive en ella, el texto sobre claro es siempre tinta, y existe una variante de logo para fondo claro con un turquesa más oscuro. La regla de contraste es la que ordena dónde va cada color.

**[Hecho]** La tipografía de la interfaz es `system-ui`, sin fuentes web. **[Retrospectiva]** Es coherente con una promesa de claridad y rapidez: no hay nada que cargar ni que distraiga entre la persona y el dato.

---

## 5. Fotografía del hero

![Fotografía original](../public/diseno/01-fotografia-original.png)

**[Hecho]** La imagen es obra de **cottonbro studio** en Pexels (identificador `6183904`): *Close-Up Shot of a Person Holding a Smartphone*, 3000 × 2000 px. La licencia Pexels permite usarla y editarla, no obliga a atribuir y prohíbe sugerir que la persona retratada respalda el producto, presentarla de forma ofensiva, redistribuir la foto sin cambios como stock y usarla como marca; fecha de acceso: 4 de diciembre de 2026 ([`licencia-fotografia.md`](design-process/licencia-fotografia.md)). Fuente: <https://www.pexels.com/photo/close-up-shot-of-a-person-holding-a-smartphone-6183904/>

### El criterio de elegir una persona con un móvil

**[Retrospectiva]** El hero de una comercializadora eléctrica suele ilustrarse con instalaciones: torres, paneles, cables, contadores. La fotografía elegida hace lo contrario: muestra la mano de una persona con un teléfono, es decir, **al usuario y a la tecnología con la que va a gestionar su energía**. Es coherente con el producto, que no vende infraestructura sino una experiencia digital, y con el concepto: lo claro es lo cercano y lo que está en la palma de la mano.

**[Hecho]** En la imagen el móvil se ve de canto, por lo que no hay pantalla visible. Eso condicionó la composición (ver apartado 6).

**[Retrospectiva]** Los tonos oscuros de la fotografía encajan con la paleta y dejan una zona libre para el saludo; los datos los muestra la interfaz, no la imagen. Es la justificación conceptual de la elección, no el registro de cómo se eligió.

---

## 6. Edición y composición en Photopea

**[Hecho]** La composición se automatizó en Photopea. Cada operación se hizo con una herramienta nativa de Photopea accionada por automatización del navegador («Interfaz») o con un script ejecutado en el editor («Script»). **Ninguna operación fue manual.** El registro completo, con parámetros, está en [`source/proceso-hero.md`](design-process/proceso-hero.md).

**[Hecho]** Los tres PSD de trabajo (`hero-01-base.psd`, `hero-02-tratamiento.psd`, `hero-03-final.psd`) son de 2400 × 720 px, RGB de 8 bits, y se conservan fuera del repositorio. Sus capas se analizaron y están resumidas en `public/diseno/hero/capas-psd.json`.

**[Hecho]** Además de las exportaciones del compuesto de cada PSD, se conservan `psd-01-base-guia-visible.webp` (con la guía oculta activada), `capa-mascara-degradado.webp` (la máscara real) y `capa-graficos-aislados.webp` (las cuatro capas del gráfico sobre `#0B1417`). Las capturas de Photopea están en dos tandas: `photopea-a-*` (4, con una sola pestaña de PSD abierta, anteriores a la otra según las marcas de tiempo de los archivos) y `photopea-b-*` (6, con las cuatro pestañas abiertas).

El registro técnico anota el objetivo de cada operación. Con esos objetivos, el tratamiento se lee así:

| Decisión | Parámetros **[Hecho]** | Objetivo registrado **[Hecho]** | Lectura **[Retrospectiva]** |
|---|---|---|---|
| Encuadre | Foto sin escalar, en x = 0, y = −992 | Encuadrar el móvil | La franja panorámica se centra en el dispositivo, que es el protagonista. |
| Brillo y contraste | Brillo 12, contraste 22 | Dar definición | Separa los tonos para que la imagen no se vea plana bajo el degradado. |
| Tono y saturación | Saturación −28 | Calmar los colores | Neutraliza los colores de la foto para que el único color intenso de la imagen sea el de la marca. |
| Degradado con máscara | `#0B1417` al 90 %, lineal, de derecha a izquierda | Zona de texto y transición | Crea un lado oscuro para el saludo y deja la foto visible a la derecha. |
| Tinte turquesa | `#1FCBB8` en Luz suave al 18 % | Unificar con la marca | Funde la fotografía con la paleta sin teñirla por completo. |
| Gráfico de consumo | Seis barras, curva, puntos y línea base | Sugerir análisis | Una imagen que ya cuenta de qué trata el producto: ver el consumo. |
| Resplandor en la curva | `#1FCBB8`, 14 px, 75 % | Destacar la curva | El elemento más importante del gráfico es también el más luminoso. |
| Capa negra al 70 % (oculta) | Opacidad del 70 % | Simular la capa de la app | Sirve para probar cómo se verá bajo el degradado que superpone la aplicación. |

**[Hecho]** Los datos del gráfico son de demostración (junio a noviembre: 210, 248, 265, 224, 238 y 290 kWh). La escala de las barras empieza en 150 kWh y es decorativa, no sirve para leer datos. Barras, curva y puntos son píxeles en capas separadas, no vectores.

![Estructura de capas en Photopea](../public/diseno/05-hero-estructura-capas.png)

**[Hecho]** El documento final tiene 12 capas en 5 grupos: `02 — Recorte y composición`, `03 — Correcciones fotográficas`, `04 — Color y degradados`, `06 — Gráficos y detalles` y `07 — Ajustes finales`, además de las capas `00 — Fondo #0B1417` y `01 — Fotografía original`.

**[Hecho]** La composición con gráfico (PSD final) se descartó en la revisión final, descrita en el apartado 7. El archivo `hero.webp` de la aplicación es la exportación de la etapa de tratamiento.

---

## 7. Evolución del hero

La imagen se construye en tres pasos, cada uno con su archivo.

| Paso | Qué ocurre | Imagen |
|---|---|---|
| 1. Base | La fotografía se encuadra en un lienzo panorámico de 2400 × 720 px sobre el fondo de marca. | ![Base](../public/diseno/hero/psd-01-base.webp) |
| 2. Tratamiento | Se corrigen tono y contraste, se añade el degradado con máscara y el tinte turquesa. | ![Tratamiento](../public/diseno/hero/psd-02-tratamiento.webp) |
| 3. Composición con gráfico (descartada) | Se añade el gráfico de consumo con los datos de demostración. | ![Composición final](../public/diseno/hero/psd-03-final.webp) |

**[Hecho]** Estas tres imágenes son exportaciones del compuesto de cada PSD. `public/brand/hero.webp`, el archivo que usa la aplicación, es la copia de la exportación de la etapa 2 (`psd-02-tratamiento.webp`).

### Revisión final del hero

**[Retrospectiva]** Al revisar la composición con criterio de producto aparecieron tres problemas: el móvil se ve de canto, sin pantalla, así que el gráfico flotaba a su lado sin apoyo en la imagen; la escala de las barras empezaba en 150 kWh y era decorativa, por lo que podía leerse como un dato real; y las barras, la curva y los puntos eran píxeles en capas separadas, sin integración con la fotografía.

**[Decisión de cierre]** Se retiró el gráfico. El hero final es la etapa 2: la fotografía con corrección de tono, degradado oscuro a la izquierda y tinte turquesa. La imagen aporta atmósfera y marca, y los datos los muestra la aplicación con sus cifras simuladas rotuladas. El hero ya no contiene ningún elemento que parezca una medición. La etapa 3 se conserva en la secuencia como parte del proceso.

**[Hecho]** El saludo de Inicio se leía sobre zonas claras de la fotografía. Sobre los píxeles de la imagen se estimó un contraste de entre 1,7:1 y 3,4:1 con el degradado anterior (negro del 70 % al 30 % y a transparente). Se reforzó la capa a un degradado del 80 % al 40 % de negro en pantallas pequeñas y medianas, y del 75 % a transparente desde 1280 px, con una estimación superior a 4,5:1 en los anchos probados. Es un cálculo sobre la luminancia de la imagen, no una medición sobre la página renderizada.

**[Retrospectiva]** La progresión va de lo documental a lo de marca: primero una fotografía neutra, después una imagen que ya pertenece a la paleta y, al final, una imagen que además explica el producto. Cada paso añade una capa de sentido sin quitar la anterior.

La comparativa siguiente muestra el hero sin y con el grupo `04 — Color y degradados`:

![Comparativa con y sin el grupo de color y degradados](../public/diseno/06-hero-comparativa.png)

**[Hecho]** El PSD incluye una capa negra oculta al 70 % que simulaba la superposición de la aplicación; con ella el gráfico y casi toda la fotografía se pierden (captura `photopea-a-04-prueba-capa-negra-70.png`). **[Retrospectiva]** En Inicio el hero funciona sobre todo como atmósfera: el saludo se lee sobre el lado oscuro y la imagen aporta marca, no datos.

---

## 8. Aplicación de la identidad a la interfaz

**[Hecho]** El resultado exportado es `public/brand/hero.webp` (2400 × 720 px), copia de la exportación de la etapa 2. Se usa como imagen de fondo en Inicio (`app/page.tsx`) y, al 40 % de opacidad, en `/entrar`. Sobre la imagen, Inicio superpone un degradado de negro: `from-black/80 via-black/65 to-black/40` en pantallas pequeñas y medianas y `xl:from-black/75 xl:via-black/60 xl:to-transparent` desde 1280 px.

| Dónde | Cómo se aplica **[Hecho]** | Qué consigue **[Retrospectiva]** |
|---|---|---|
| **Navegación** (barra lateral) | Fondo `bosque`, logotipo y acento `lima` en la página activa, con `aria-current` | La marca está siempre presente y el acento marca dónde está la persona. |
| **Acceso** (`/entrar`) | `hero.webp` a pantalla completa al 40 % de opacidad, degradado vertical en `bosque`, logotipo y botón `lima` sobre el panel | La primera pantalla es la más cercana a la identidad: oscura, con el hero y un solo botón de acción. |
| **Inicio** | `hero.webp` como fondo del saludo, con un degradado negro de izquierda a derecha, reforzado en pantallas pequeñas | La imagen da calidez al saludo sin comprometer la lectura del texto. |
| **Facturación** | Documento con cabecera `bosque` y logotipo, una franja `lima` y las zonas de color forzadas para impresión | La factura impresa sigue siendo reconocible como Argi. |
| **Favicon** | `app/icon.svg`, el isotipo | La marca sigue visible en la pestaña. |

**[Retrospectiva]** La identidad se concentra en los puntos de entrada (acceso, navegación y factura) y se retira en las pantallas de trabajo, donde manda el contenido: tarjetas claras con bordes suaves y sombra ligera, iconografía lineal de Lucide siempre acompañada de texto y un único color de acento. Es lo que permite que la marca sea reconocible sin competir con los datos.

**[Hecho]** Tamaños del logotipo en la aplicación: barra lateral 140 × 36 px, pantalla de acceso 170 × 44 px y documento de factura (`FacturaDocumento`) 150 × 39 px. El elemento activo de la barra lateral usa `bg-lima` con texto `text-bosque`.

### Sistema visual y capturas

**[Hecho]** Radios `lg` (0,5 rem), `xl` (0,75 rem) y `2xl` (1 rem); puntos de ruptura de las consultas CSS a 40, 48, 64 y 96 rem, con la barra lateral desde 768 px; iconos Lucide y gráficos Recharts.

**[Hecho]** Capturas de la aplicación desplegada, tomadas el 6 de diciembre de 2026 con Chrome y verificadas contra la versión de `main` de entonces, en `public/diseno/screenshots/`: Inicio a 1440, 1024, 768 y 390 px (página completa), acceso a 1440 px, barra lateral, cabecera móvil y siete piezas recortadas en `componentes/` (banner de bienvenida, factura estimada, tarjeta de indicador, tarjeta de recomendación, diálogo de detalle de factura, gráfico de consumo y tabla de facturas). Cada captura se tomó en un marco del ancho indicado, de modo que las consultas CSS responden a ese ancho.

### Comprobación responsive

**[Hecho]** Nueve pantallas del portal a 1440, 1024, 768 y 390 px: sin desbordamiento horizontal de la página; texto mínimo de 12 px; barra lateral fija de 240 px desde 768 px; menú móvil con `aria-expanded` que se cierra con Escape; tarjetas de 4 a 2 y a 1 columnas; la tabla de facturas se desplaza dentro de su contenedor a 768 y 390 px.

**[Hecho]** Observación: a 768 px el contenido mide unos 528 px y las tarjetas de Recomendaciones y Alertas quedan estrechas, con títulos en varias líneas.

**[Hecho]** Límites del método: solo Chrome, sin dispositivos físicos, sin lectores de pantalla y sin auditoría formal de accesibilidad.

**[Hecho]** Las capturas de la aplicación a 1440, 1024, 768 y 390 px se tomaron el 6 de diciembre de 2026 y están en la página `/diseno` (capítulos 6 a 8).

---

## 9. Decisiones de diseño y UX

Los principios que ordenan la experiencia se pueden leer en el código. **[Retrospectiva]** Se formulan aquí como principios para explicar por qué estas decisiones forman un conjunto; **[Hecho]** cada una se puede comprobar en el archivo indicado.

### Arquitectura, jerarquía y recorridos

**[Retrospectiva]** Los diagramas de la página `/diseno` (capítulo 06) son reconstrucciones hechas a partir del código; no son bocetos originales.

- **[Hecho]** Ocho secciones en dos grupos que responden a «cómo va mi energía» (Inicio, Mi consumo, Contador y potencia, Eficiencia) y «cómo está mi contrato» (Tarifas, Facturas, Averías, Mi cuenta), en una barra lateral fija desde 768 px y un menú desplegable por debajo. Contratar no tiene entrada en el menú: se llega desde Tarifas, con la tarifa y el consumo elegidos, o desde una recomendación.
- **[Hecho]** Inicio ordena la información de lo inmediato a lo accionable: saludo, factura estimada, última factura, cuatro indicadores, recomendaciones y alertas, evolución de 12 meses y accesos rápidos.
- **[Hecho]** Recorridos con enlaces reales: «¿por qué subió mi factura?» (Inicio, Mi consumo, Eficiencia); «¿me conviene otra tarifa?» (Tarifas, Contratar, Mi cuenta, Contador y potencia); «¿pago potencia que no uso?» (recomendación, Contador y potencia, solicitud, Mi cuenta); y revisar y pagar una factura.
- **[Hecho]** El contador genera las lecturas; las lecturas forman las series de consumo; la factura sale de esas series y del contrato vigente al cierre del mes; el comparador usa el mismo perfil horario y las recomendaciones se calculan con las mismas series que los gráficos.
- **[Hecho]** Dos correcciones de contraste hechas al cerrar el caso, calculadas con los valores hexadecimales: los pasos aún no alcanzados de Contratar pasaron de `text-slate-500` (4,42:1 sobre `niebla`) a `text-slate-600` (7,03:1), y la capa oscura sobre el hero de Inicio se reforzó (apartado 7).
- **[Hecho]** Criterios responsive: barra lateral de 240 px desde 768 px, tarjetas de cuatro a dos y a una columna, tablas con desplazamiento propio, gráficos con tabla equivalente y texto mínimo de 12 px.

### Claridad

La promesa de la marca se traduce en producto: explicar antes que mostrar.

- Un glosario plegable explica kW, kWh, tarifa y franjas (`Glosario`).
- Cada recomendación separa «Qué ocurre», «Qué hacer», «Ahorro estimado», «Período analizado» y «Supuestos» (`TarjetaRecomendacion`).
- Inicio da protagonismo a una sola tarjeta, la factura estimada, con la cifra grande, su comparación con la factura anterior y una barra de avance del mes (`InicioSimulado`).

### Transparencia

La marca no pide confianza: enseña de dónde sale cada cifra.

- Todo dato simulado se rotula como tal junto al número («simulados», «simulado», «de demostración») en Inicio, Consumo, Eficiencia, Tarifas, Cuenta y Facturas.
- El comparador aclara que los precios y los impuestos son de demostración y cómo se calcula el ahorro anual.
- La pantalla de acceso lo dice desde el primer momento: no hay usuarios ni contraseñas y los datos son ficticios.

### Control

La persona decide. Los cambios de contrato son solicitudes con estado, y la demostración se puede restablecer; no hay función de deshacer.

- Los cambios de contrato se presentan como solicitudes con estado y fecha de efecto («Tienes un cambio en curso»; `lecturas`).
- Hay botones para restablecer el contrato y la demo (`cuenta`, `facturas`).
- El consumo se puede ver por día, mes o año (`consumo`).
- Los errores ofrecen reintentar (`EstadoError`).

### Consistencia

Un conjunto pequeño de piezas repetidas.

- Un único componente de tarjeta (`Card`) y una tarjeta de indicador (`StatCard`) reutilizados en todas las pantallas.
- Cuatro tokens de color, tres radios (`lg`, `xl` y `2xl`) y una sola familia tipográfica.
- Navegación agrupada en «Mi energía» y «Mi contrato», y un título propio por página (`metadata`).

### Accesibilidad

Decisiones que se ven en el código, sin que haya una auditoría que las respalde.

- Enlace para saltar al contenido, anillo de foco visible de 3 px (con variante turquesa sobre fondo oscuro) y `aria-current` en la navegación; el menú móvil usa `aria-expanded`.
- Idioma de la página declarado en español, iconos decorativos ocultos a lectores de pantalla y siempre con texto.
- Cada gráfico tiene una descripción y una tabla equivalente (`ConsumoChart`); la barra de avance es un elemento `progress` con etiqueta; los errores usan `role="alert"`.
- Movimiento reducido: la animación de entrada se desactiva con `prefers-reduced-motion`.
- Impresión de facturas con estilos propios.

**[Hecho]** No hay pruebas con usuarios ni auditoría formal de accesibilidad. Estos principios describen lo que el código hace, no resultados medidos.

---

## 10. Resultado

Argi se resuelve en una sola idea: **la energía, más clara**.

1. **Estrategia.** Una comercializadora digital que compite por la comprensión. Su nombre significa «luz» y su concepto lo convierte en una promesa. **[Decisión confirmada]**
2. **Identidad.** Un logotipo cuya inicial y cuyo rayo son una misma figura; una paleta de cuatro colores ordenada por el contraste; y una imagen hecha de una persona, un móvil y un gráfico, en lugar de instalaciones. **[Hecho / Retrospectiva]**
3. **Experiencia.** Un portal que explica, rotula lo que es simulado, deja decidir y tiene en el código enlace para saltar al contenido, foco visible, etiquetas ARIA y alternativas de texto para los gráficos. No se probó con lectores de pantalla ni con usuarios. **[Hecho]**

**[Retrospectiva]** Los tres niveles dicen lo mismo con medios distintos: el nombre habla de luz, el logotipo pone un rayo donde iría el travesaño, el hero muestra el consumo y la interfaz explica cada cifra. Esa coherencia es el resultado del caso.

Argi Energia es una marca conceptual de un proyecto de portfolio, con datos ficticios. No es una empresa real, y la propia aplicación lo indica en el pie de página («Proyecto personal de demostración. Marca y datos ficticios») y no pertenece a Swap Energía, que figura solo como referencia sectorial.

---

## Alcance y metodología

- **Qué es el proyecto.** Un proyecto de portfolio con marca, clienta, precios y lecturas ficticios o simulados. No hay backend, base de datos ni autenticación reales; los pagos y las solicitudes no llegan a ningún servicio.
- **Qué se puede comprobar.** Los archivos de marca, las exportaciones de los PSD, el registro técnico de Photopea, las capturas del 6 de diciembre de 2026, el código y sus enlaces, la comprobación responsive y las 104 pruebas de la lógica.
- **Qué se redactó o definió al cerrar el caso** **[Retrospectiva]**. Las justificaciones del nombre, el logotipo B, la paleta, la fotografía y el tratamiento; la guía de uso de la identidad; los diagramas reconstruidos; y la decisión de retirar el gráfico del hero.
- **Qué no se hizo.** Pruebas con usuarios, pruebas con lectores de pantalla, auditoría formal de accesibilidad, wireframes y bocetos previos (no existieron o no se conservan), los archivos de Scissor Studio, pruebas en dispositivos físicos o en otros navegadores, y cualquier historia de origen del nombre más allá de su significado.

---

## Apéndice A. Herramientas y procedencia de los archivos

Separa qué herramienta intervino en cada etapa de cómo se produjo cada archivo final.

| Etapa | Herramienta o método | Estado |
|---|---|---|
| Exploración de identidad: propuestas A, B y C, alternativas y selección de B | Scissor Studio | **[Decisión confirmada]** No se conservan capturas ni archivos |
| Lámina comparativa (`propuestas.svg` y `propuestas.png`) | Script de Python `gen.py` (fontTools; tipografías Inter, Montserrat y DM Sans) | **[Hecho]** el script y el archivo de salida se conservan (4 de diciembre de 2026, 14:13) |
| Lámina de variantes y favicon (`preview.svg` y `preview.png`) | El mismo script | **[Hecho]** |
| `logo-principal.svg`, `logo-fondo-claro.svg`, `logo-monocromatico.svg`, `isotipo.svg` y versiones editables | El mismo script, a partir de la geometría de la propuesta B definida en él | **[Hecho]** |
| Fotografía | Pexels (cottonbro studio) | **[Hecho]** [`licencia-fotografia.md`](design-process/licencia-fotografia.md) |
| Composición del hero | Photopea: operaciones de interfaz accionadas por automatización del navegador y scripts ejecutados en el editor; ninguna operación manual | **[Hecho]** [`proceso-hero.md`](design-process/proceso-hero.md), tres PSD y diez capturas |
| Revisión final del hero (`hero.webp`) | Copia de la exportación de la etapa 2, `psd-02-tratamiento.webp`; sin script ni Photopea adicionales | **[Hecho]** decisión de cierre del caso, apartado 7 |
| Aplicación | Next.js 15, React 19, TypeScript, Tailwind CSS 4, Recharts 3 e iconos Lucide | **[Hecho]** |

`propuestas.png` y `preview.png` no son capturas de Scissor Studio ni se atribuye a esa herramienta su generación. La biblioteca Motion se declaraba como dependencia sin usarse en el código y se eliminó al cerrar el proyecto, por lo que no se lista como herramienta.
