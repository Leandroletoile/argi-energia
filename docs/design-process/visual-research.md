# Referencia sectorial y cromática

Esta referencia orientó una dirección, no un diseño. El protagonista del caso de estudio es Argi.

## Qué se tomó como referencia

- **[Declarado]** Se observó una empresa real del sector energético, Swap Energía (https://www.swapenergia.com/), por su comunicación, su lenguaje visual y, en especial, el uso de fondos oscuros con acentos turquesa. Esa referencia orientó la dirección cromática de Argi.
- **Fuente:** https://www.swapenergia.com/ · consulta del 6 de diciembre de 2026, con la ventana del navegador a 1440 px.

## Qué se observó

**[Evidencia]** Valores leídos de la página (estilos calculados) y capturas en `public/diseno/references/`:

- Fondo de cabecera y color del tema: `#000000`.
- Acento turquesa `#1FCCBA` (enlaces, botones y filetes).
- Cuerpo en gris `#454545` sobre blanco, titulares en mayúsculas.
- Tipografías: Source Sans Pro en el cuerpo; Helvetica Neue LT en navegación y titulares.
- Una fotografía oscurecida a ancho completo con titular centrado y un botón turquesa.
- Contenido de sector: tarifas por segmento (hogares, negocios, empresas), área virtual de clientes y una llamada a enviar la factura.
- Marca: un símbolo de líneas en zigzag, «SWAP» en negrita y «energía» debajo.

## Cómo se tradujo en decisiones propias de Argi

**[Interpretación]** La referencia orientó una dirección: fondos oscuros con acentos turquesa. A partir de ahí Argi definió sus propios valores y aplicaciones: un fondo con matiz propio, una superficie clara y un color de texto propios, una variante de logo para fondo claro, un logotipo y un hero propios. Argi no es una copia de la referencia.

**[Evidencia]** Valores implementados, frente a lo observado:

| Aspecto | Referencia observada | Argi |
|---|---|---|
| Fondo oscuro | `#000000` | `#0B1417` («bosque»): un negro con matiz azul verdoso |
| Acento | `#1FCCBA` | `#1FCBB8` («lima», mostrado como Turquesa): valor propio, que difiere en 1 y 2 unidades de 255 en los canales verde y azul |
| Superficies y texto | Blanco y `#454545` | `#F4F7F7` («niebla») y `#162023` («tinta») |
| Tipografía | Source Sans Pro y Helvetica Neue LT | `system-ui` en la interfaz; nombre del logo en Inter, en minúsculas |
| Marca | Zigzag y «SWAP» en mayúsculas | Letra A con travesaño-rayo y «argi energia» |
| Imagen principal | Fotografía oscurecida | Hero propio compuesto en Photopea (ver `hero-process.md`) |

**[Interpretación]** Una decisión propia verificable: el turquesa solo alcanza contraste suficiente sobre fondos oscuros (9,14:1 sobre `#0B1417`; 1,89:1 sobre `#F4F7F7`). Por eso Argi usa el turquesa como acento sobre oscuro, tinta para el texto sobre claro y una variante del logo para fondo claro con un turquesa más oscuro (`#0E8F82`).

## Límites

- Argi no reutiliza ningún recurso de identidad de Swap Energía: ni su logotipo, ni sus textos, ni sus imágenes. Los recortes se muestran como referencia, con la fuente indicada.
- Argi no pertenece a Swap Energía ni tiene relación con ella.
- **[Pendiente]** Los motivos concretos detrás de cada valor de la paleta de Argi no están documentados más allá de lo declarado arriba.

## Capturas

`swap-01-cabecera-y-hero.webp`, `swap-02-llamada-a-enviar-factura.webp` y `swap-03-productos.webp`: **[Derivado]** recortes reducidos de capturas de pantalla del 6 de diciembre de 2026. Contenido de sus titulares, mostrado como referencia.
