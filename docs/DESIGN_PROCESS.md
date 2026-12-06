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
| **[Retrospectiva]** | Justificación redactada ahora para explicar una decisión ya tomada. Es una lectura de diseño, **no** un relato de lo que se pensó en su momento. |
| **[Pendiente]** | No hay material. Se indica y no se inventa. |

Este caso de estudio **no** afirma que hubiera entrevistas, pruebas con usuarios, sesiones de ideación, bocetos en papel ni iteraciones en herramientas, porque no existe evidencia de ninguna de ellas.

El mismo recorrido está presentado de forma visual en la página [`/diseno`](../app/diseno/page.tsx) de la aplicación. El detalle de cada archivo, con su procedencia, está en [`docs/design-process/`](design-process/).

## Resumen del material disponible

| Etapa | Evidencia en el repositorio | Estado |
|---|---|---|
| 1. Concepto inicial | Nombre y concepto declarados por el autor ([`brand-origin.md`](design-process/brand-origin.md)); datos y textos de la aplicación | Parcial |
| 2. Exploración de identidad | Lámina `public/diseno/logo/propuestas.png` y recortes A, B y C | Documentado |
| 3. Logotipo | `public/brand/logo.svg`; cuatro variantes y el isotipo en `public/diseno/logo/` | Documentado |
| 4. Paleta y lenguaje visual | Tokens en `app/globals.css`; contrastes calculados; referencia sectorial ([`visual-research.md`](design-process/visual-research.md)) | Documentado |
| 5. Fotografía del hero | `public/diseno/hero/photopea-b-01-fotografia-original.png`; licencia Pexels | Documentado; justificación conceptual en el apartado 5 |
| 6. Edición en Photopea | Registro técnico, tres PSD analizados y capturas ([`hero-process.md`](design-process/hero-process.md)) | Documentado |
| 7. Versiones del hero | Exportaciones `psd-01`, `psd-02` y `psd-03` | Documentado |
| 8. Aplicación a la interfaz | Código de `app/` y `components/` | Documentado |
| 9. Decisiones de UX | Código de `app/` y `components/` | Documentado; sin pruebas con usuarios |
| 10. Resultado final | `public/brand/hero.webp`, `public/brand/logo.svg`, `app/icon.svg` | Documentado |

---

## 1. Concepto inicial

### El problema

Una factura eléctrica combina energía, potencia, impuestos y franjas horarias, conceptos que a menudo cuesta distinguir (un kW no es un kWh).

**[Retrospectiva]** Ese es el punto de partida que se propone para el caso: una factura que se siente opaca. Es una lectura del producto, no un hallazgo de investigación. Argi se plantea como respuesta a esa opacidad: una comercializadora energética digital para el mercado español cuyo objetivo es facilitar la comprensión y la gestión de la energía desde una experiencia más clara, accesible y visual. La aplicación es el producto que materializa esa promesa: el área de cliente de una comercializadora ficticia para un hogar en España.

**[Hecho]** El código respalda que esa preocupación está en el producto: existe un glosario que explica kW, kWh, tarifa y franjas horarias ([`Glosario`](../components/Glosario.tsx)) y una tarjeta de recomendación que separa «qué ocurre» de «qué hacer» ([`TarjetaRecomendacion`](../components/TarjetaRecomendacion.tsx)).

**[Hecho]** No hay investigación de usuarios ni de mercado: el problema anterior es la lectura del producto, no el resultado de un estudio.

### El nombre y el concepto

- **[Decisión confirmada]** «Argi» procede del término vasco *argi*, que significa «luz».
- **[Decisión confirmada]** «La energía, más clara» es el concepto creativo de la marca.

**[Retrospectiva]** Los dos se refuerzan. La luz es a la vez el producto (electricidad) y una metáfora de lo que la marca promete: claridad, transparencia y comprensión. El eslogan convierte esa metáfora en un compromiso: la energía no solo se suministra, también se entiende. La luz es además la posibilidad de hacer visible lo que suele resultar confuso: consumos, facturas, tarifas y gastos pasan a presentarse como una experiencia clara, transparente y accesible.

**[Hecho]** Los datos ficticios del cliente demo incluyen un nombre y una localidad vascos (Ane Etxeberria, Donostia; [`lib/data.ts`](../lib/data.ts)). No hay constancia de que fuera una decisión vinculada al nombre de la marca, por lo que se anota solo como observación.

### Posicionamiento

**[Retrospectiva]** El posicionamiento que se desprende del producto es el de una comercializadora que se presenta por su claridad: explica, muestra y deja el control en manos del cliente, además de permitir comparar tarifas. Todo lo demás del caso (logotipo, color, imagen y experiencia) se lee mejor como consecuencia de esa idea.

**[Pendiente]** El origen del nombre más allá de su significado, y cualquier documento de posicionamiento original. No se cuenta ninguna otra historia.

---

## 2. Exploración de propuestas de identidad

Se exploraron tres direcciones para el símbolo y el nombre. Las tres comparten el mismo planteamiento (un símbolo turquesa sobre fondo oscuro, junto al nombre «argi energia») y difieren en qué idea ponen en el centro.

![Lámina comparativa de las propuestas A, B y C](../public/diseno/logo/propuestas.png)

**[Hecho]** La lámina es un archivo generado con un script de Python (`gen.py`, 4 de diciembre de 2026), que dibuja las tres propuestas como vectores. **No es una captura de ninguna herramienta.** Los recortes por propuesta están en `public/diseno/logo/`.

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

**[Hecho]** No se conservan capturas ni archivos de Scissor Studio. La lámina de propuestas y los SVG finales se generaron con `gen.py`, no con esa herramienta. Más detalle en [`tools-and-methods.md`](design-process/tools-and-methods.md).

---

## 3. Logotipo

![Logotipo principal de Argi Energia](../public/diseno/logo/logo-principal.svg)

### La lógica de la propuesta B

**[Hecho]** El logotipo final es `public/brand/logo.svg` (436 × 96 px de lienzo). Es idéntico, salvo un salto de línea final, a `public/diseno/logo/logo-principal.svg`. Se compone de:

- **Isotipo:** una letra A en turquesa (`#1FCBB8`) atravesada por un travesaño con forma de rayo en gris niebla (`#F4F7F7`). Son dos trazados independientes: `letra-a` y `travesano-rayo`.
- **Nombre:** «argi» en peso 700 y «energia» en peso 400, convertidos a curvas.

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

**[Pendiente]** No se conservan reglas originales de zona de respeto ni de tamaño mínimo del logotipo. No se inventan.

---

## 4. Paleta cromática y lenguaje visual

La paleta se define como cuatro tokens de Tailwind con `@theme` en `app/globals.css`.

| Token | Valor | Papel **[Hecho]** | Lectura de diseño **[Retrospectiva]** |
|---|---|---|---|
| `bosque` | `#0b1417` | Barra lateral, botones principales, fondo del logotipo y base del degradado del hero | El «negro» de la marca, con un matiz azul verdoso en lugar de un negro puro. Transmite estabilidad y confianza y sirve de fondo en el que el turquesa se lee. |
| `lima` | `#1fcbb8` | Color de acento: navegación activa, avances y resaltados | La luz: representa la energía y el dinamismo. Se reserva para lo que debe verse primero. |
| `niebla` | `#f4f7f7` | Fondo de página y texto sobre superficies oscuras | Un blanco suavizado que favorece la legibilidad: descansa la vista y evita el contraste duro del blanco puro. |
| `tinta` | `#162023` | Texto principal | Un casi negro con el mismo matiz de la marca, para que el texto pertenezca a la misma familia. |

**[Hecho]** Los estados del producto (alertas, avisos, confirmaciones y errores) usan colores semánticos fuera de la paleta de marca (rojo, ámbar y verde en `TarjetaRecomendacion` y `EstadoError`). La paleta de marca da identidad; el color semántico informa del estado.

### La referencia sectorial y cromática

**[Decisión confirmada]** Antes de definir la paleta se observó una empresa real del sector, Swap Energía, por su comunicación, su lenguaje visual y, en especial, el uso de fondos oscuros con acentos turquesa. Esa referencia orientó la dirección cromática de Argi.

**[Hecho]** En la consulta del 6 de diciembre de 2026 (ventana a 1440 px) se leyeron estos valores de su web: fondo `#000000` y acento `#1FCCBA`. La paleta de Argi es propia: `#0B1417` y `#1FCBB8` (1 y 2 unidades de diferencia en dos canales). La comparación completa, con las capturas, está en [`visual-research.md`](design-process/visual-research.md).

**[Retrospectiva]** La referencia sirvió para validar una dirección razonable en el sector, no para copiarla. Lo que Argi añade es lo propio: un fondo con matiz, una superficie y un texto propios, una variante de logo para fondo claro y un logotipo y un hero propios. Argi no reutiliza ningún recurso de identidad de Swap Energía y no tiene relación con ella.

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
| Turquesa sobre niebla | 1,89 : 1 | **No válido para texto** |

**[Retrospectiva]** Esta tabla explica la estructura de color del producto: el turquesa solo funciona como color de texto o de detalle sobre fondos oscuros. Por eso la barra lateral es oscura y el acento vive en ella, el texto sobre claro es siempre tinta, y existe una variante de logo para fondo claro con un turquesa más oscuro. La regla de contraste es la que ordena dónde va cada color.

**[Hecho]** La tipografía de la interfaz es `system-ui`, sin fuentes web. **[Retrospectiva]** Es coherente con una promesa de claridad y rapidez: no hay nada que cargar ni que distraiga entre la persona y el dato.

---

## 5. Fotografía del hero

![Fotografía original](../public/diseno/01-fotografia-original.png)

**[Hecho]** La imagen es obra de **cottonbro studio** en Pexels (identificador `6183904`): *Close-Up Shot of a Person Holding a Smartphone*, 3000 × 2000 px. La licencia Pexels permite usarla y editarla, no obliga a atribuir y prohíbe sugerir que la persona retratada respalda el producto ([`licencia-fotografia.md`](design-process/source/licencia-fotografia.md)). Fuente: <https://www.pexels.com/photo/close-up-shot-of-a-person-holding-a-smartphone-6183904/>

### El criterio de elegir una persona con un móvil

**[Retrospectiva]** El hero de una comercializadora eléctrica suele ilustrarse con instalaciones: torres, paneles, cables, contadores. La fotografía elegida hace lo contrario: muestra la mano de una persona con un teléfono, es decir, **al usuario y a la tecnología con la que va a gestionar su energía**. Es coherente con el producto, que no vende infraestructura sino una experiencia digital, y con el concepto: lo claro es lo cercano y lo que está en la palma de la mano.

**[Hecho]** En la imagen el móvil se ve de canto, por lo que no hay pantalla visible. Eso condicionó la composición (ver apartado 6).

**[Retrospectiva]** Los tonos oscuros de la fotografía encajan con la paleta, y el gráfico que flota junto al móvil pone en imagen el concepto: la información de la energía, visible y al alcance de la mano. Es la justificación conceptual de la elección, no el registro de cómo se eligió.

---

## 6. Edición y composición en Photopea

**[Hecho]** La composición se automatizó en Photopea. Cada operación se hizo con una herramienta nativa de Photopea accionada por automatización del navegador («Interfaz») o con un script ejecutado en el editor («Script»). **Ninguna operación fue manual.** El registro completo, con parámetros, está en [`source/proceso-hero.md`](design-process/source/proceso-hero.md).

**[Hecho]** Los tres PSD de trabajo (`hero-01-base.psd`, `hero-02-tratamiento.psd`, `hero-03-final.psd`) son de 2400 × 720 px, RGB de 8 bits, y se conservan fuera del repositorio. Sus capas se analizaron y están resumidas en `public/diseno/hero/capas-psd.json`.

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

**[Hecho]** El resultado final, `hero.webp`, coincide visualmente con el PSD final.

---

## 7. Evolución del hero

La imagen se construye en tres pasos, cada uno con su archivo.

| Paso | Qué ocurre | Imagen |
|---|---|---|
| 1. Base | La fotografía se encuadra en un lienzo panorámico de 2400 × 720 px sobre el fondo de marca. | ![Base](../public/diseno/hero/psd-01-base.webp) |
| 2. Tratamiento | Se corrigen tono y contraste, se añade el degradado con máscara y el tinte turquesa. | ![Tratamiento](../public/diseno/hero/psd-02-tratamiento.webp) |
| 3. Composición final | Se añade el gráfico de consumo con los datos de demostración. | ![Composición final](../public/diseno/hero/psd-03-final.webp) |

**[Hecho]** Estas tres imágenes son exportaciones del compuesto de cada PSD. `public/brand/hero.webp`, el archivo que usa la aplicación, coincide con la exportación final (diferencia media inferior a 1 sobre 255).

**[Retrospectiva]** La progresión va de lo documental a lo de marca: primero una fotografía neutra, después una imagen que ya pertenece a la paleta y, al final, una imagen que además explica el producto. Cada paso añade una capa de sentido sin quitar la anterior.

La comparativa siguiente muestra el hero sin y con el grupo `04 — Color y degradados`:

![Comparativa con y sin el grupo de color y degradados](../public/diseno/06-hero-comparativa.png)

**[Hecho]** Con la capa negra al 70 % que la aplicación superpone, el gráfico y casi toda la fotografía se pierden. **[Retrospectiva]** En Inicio el hero funciona sobre todo como atmósfera: el saludo se lee sobre el lado oscuro y la imagen aporta marca, no datos. El gráfico es más visible en el archivo original que en la aplicación.

---

## 8. Aplicación de la identidad a la interfaz

**[Hecho]** El resultado exportado es `public/brand/hero.webp` (2400 × 720 px).

| Dónde | Cómo se aplica **[Hecho]** | Qué consigue **[Retrospectiva]** |
|---|---|---|
| **Navegación** (barra lateral) | Fondo `bosque`, logotipo y acento `lima` en la página activa, con `aria-current` | La marca está siempre presente y el acento marca dónde está la persona. |
| **Acceso** (`/entrar`) | `hero.webp` a pantalla completa al 40 % de opacidad, degradado vertical en `bosque`, logotipo y botón `lima` sobre el panel | La primera pantalla es la más cercana a la identidad: oscura, con el hero y un solo botón de acción. |
| **Inicio** | `hero.webp` como fondo del saludo, con un degradado negro de izquierda a derecha | La imagen da calidez al saludo sin comprometer la lectura del texto. |
| **Facturación** | Documento con cabecera `bosque` y logotipo, una franja `lima` y las zonas de color forzadas para impresión | La factura impresa sigue siendo reconocible como Argi. |
| **Favicon** | `app/icon.svg`, el isotipo | La marca sigue visible en la pestaña. |

**[Retrospectiva]** La identidad se concentra en los puntos de entrada (acceso, navegación y factura) y se retira en las pantallas de trabajo, donde manda el contenido: tarjetas claras con bordes suaves y sombra ligera, iconografía lineal de Lucide siempre acompañada de texto y un único color de acento. Es lo que permite que la marca sea reconocible sin competir con los datos.

**[Hecho]** Las capturas de la aplicación a 1440, 1024, 768 y 390 px se tomaron el 6 de diciembre de 2026 y están en la página `/diseno` (capítulos 6 a 8).

---

## 9. Decisiones de diseño y UX

Los principios que ordenan la experiencia se pueden leer en el código. **[Retrospectiva]** Se formulan aquí como principios para explicar por qué estas decisiones forman un conjunto; **[Hecho]** cada una se puede comprobar en el archivo indicado.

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

**[Pendiente]** No hay pruebas con usuarios ni auditoría formal de accesibilidad. Estos principios describen lo que el código hace, no resultados medidos.

---

## 10. Resultado

Argi se resuelve en una sola idea: **la energía, más clara**.

1. **Estrategia.** Una comercializadora digital que compite por la comprensión. Su nombre significa «luz» y su concepto lo convierte en una promesa. **[Decisión confirmada]**
2. **Identidad.** Un logotipo cuya inicial y cuyo rayo son una misma figura; una paleta de cuatro colores ordenada por el contraste; y una imagen hecha de una persona, un móvil y un gráfico, en lugar de instalaciones. **[Hecho / Retrospectiva]**
3. **Experiencia.** Un portal que explica, rotula lo que es simulado, deja decidir y tiene en el código enlace para saltar al contenido, foco visible, etiquetas ARIA y alternativas de texto para los gráficos. No se probó con lectores de pantalla ni con usuarios. **[Hecho]**

**[Retrospectiva]** Los tres niveles dicen lo mismo con medios distintos: el nombre habla de luz, el logotipo pone un rayo donde iría el travesaño, el hero muestra el consumo y la interfaz explica cada cifra. Esa coherencia es el resultado del caso.

Argi Energia es una marca conceptual de un proyecto de portfolio, con datos ficticios. No es una empresa real y no pertenece a Swap Energía, que figura solo como referencia sectorial.

---

## Limitaciones documentales

Lo que no se conserva y, por tanto, no se cuenta. Las justificaciones de logotipo, color y fotografía no están aquí porque se desarrollan como justificación conceptual del proyecto (etiqueta **[Retrospectiva]**):

- Origen del nombre más allá de su significado.
- Wireframes, bocetos y pruebas con usuarios.
- Reglas originales de zona de respeto y tamaño mínimo del logotipo.

Ver [`pending-evidence.md`](design-process/pending-evidence.md).
