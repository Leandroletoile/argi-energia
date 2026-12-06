# Creación del hero

## Cómo se hizo

**[Evidencia]** La composición se automatizó en Photopea: cada operación se hizo con una herramienta nativa accionada por automatización del navegador («Interfaz») o con un script ejecutado en el editor («Script»). Ninguna operación fue manual. El registro completo, con parámetros, está en `source/proceso-hero.md`.

## Materiales

- **[Evidencia]** Tres archivos PSD de 2400 × 720 px, RGB de 8 bits, que se conservan fuera del repositorio: `hero-01-base.psd`, `hero-02-tratamiento.psd`, `hero-03-final.psd`.
- **[Derivado]** Exportaciones del compuesto de cada PSD: `psd-01-base.webp`, `psd-02-tratamiento.webp`, `psd-03-final.webp`. También `psd-01-base-guia-visible.webp` (la guía oculta, activada), `capa-mascara-degradado.webp` (máscara real) y `capa-graficos-aislados.webp` (las cuatro capas del gráfico sobre `#0B1417`).
- **[Derivado]** `capas-psd.json`: árbol de capas leído de los archivos.
- **[Evidencia]** Capturas de Photopea en dos tandas: `photopea-a-*` (4, con una sola pestaña de PSD abierta; anteriores a la otra tanda según las marcas de tiempo de los archivos) y `photopea-b-*` (6, con las cuatro pestañas abiertas; son las seis que ya publica `/diseno`).
- **[Evidencia]** Foto: *Close-Up Shot of a Person Holding a Smartphone*, cottonbro studio, Pexels, 3000 × 2000 px. Licencia Pexels (`source/licencia-fotografia.md`): se puede usar y editar, la atribución no es obligatoria, y no se puede sugerir que la persona respalda el producto.

## Secuencia (verificada contra los PSD)

1. **Base** (`hero-01-base.psd`): capas `00 Fondo #0B1417` y `01 Fotografía original` (3000 × 2000, desplazada a x = 0, y = −992, sin escalar). Grupo `02 Recorte y composición` con una guía oculta de la zona visible (franja y 223–497, turquesa al 20 %).
2. **Tratamiento** (`hero-02-tratamiento.psd`): grupo `03 Correcciones fotográficas` con Brillo 12 / Contraste 22 y Tono-Saturación −28 (valores leídos del propio archivo). Grupo `04 Color y degradados` con `Degradado #0B1417 con máscara` (color de relleno `#0B1417`, opacidad 90 %, máscara de 2400 × 720 en 8 bits: opaca a la izquierda y transparente a la derecha) y `Tinte turquesa #1FCBB8` en modo Luz suave al 18 %.
3. **Composición final** (`hero-03-final.psd`): grupo `06 Gráficos y detalles` con barras (55 %), curva, puntos y línea base (35 %), como píxeles en capas separadas. Datos de demostración Jun–Nov: 210, 248, 265, 224, 238 y 290 kWh. Grupo `07 Ajustes finales` con una capa negra al 70 % oculta, para simular la capa de la app.

En total el PSD final tiene 12 capas en 5 grupos.

## Límites documentados

**[Evidencia]** Del registro técnico: el móvil se ve de canto, por lo que no hay pantalla donde insertar el gráfico y este flota a su lado (no existe el grupo 05); la escala de las barras empieza en 150 kWh y es decorativa; el gráfico y casi toda la foto se pierden con la capa negra al 70 % (`photopea-a-04`).

## Resultado en la aplicación

**[Evidencia]** `public/brand/hero.webp` (2400 × 720) se usa como imagen de fondo en Inicio (`app/page.tsx`) y, al 40 % de opacidad, en `/entrar`. Su diferencia media con la exportación `psd-03-final.webp` es inferior a 1 sobre 255: es el mismo resultado visual, recomprimido. Sobre la imagen, Inicio superpone un degradado de negro al 70 % a transparente, de izquierda a derecha (`from-black/70 via-black/30 to-transparent`), que es la capa que la «vista previa al 70 %» del PSD simula.

## Justificación conceptual de la fotografía

- **[Retrospectiva]** Se eligió una persona con un teléfono en lugar de instalaciones eléctricas: representa al usuario y la herramienta con la que gestiona su energía. Los tonos oscuros encajan con la paleta y el gráfico que flota junto al móvil pone en imagen el concepto «La energía, más clara». Es una justificación conceptual del proyecto, no el registro de cómo se eligió. Desarrollada en `DESIGN_PROCESS.md`, apartado 5.
