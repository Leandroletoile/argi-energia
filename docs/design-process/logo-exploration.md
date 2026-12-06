# Exploración del logotipo

## Las tres propuestas

Se exploraron tres direcciones. **Solo la B es el logotipo del producto**; A y C son alternativas exploradas.

| Propuesta | Qué se ve (observable en la lámina) |
|---|---|
| A · Órbita | Un arco circular abierto en turquesa con un rayo claro en el centro. Nombre en una tipografía geométrica ancha. |
| **B · Travesaño de luz (elegida)** | La letra A en turquesa cuyo travesaño es un rayo en tono claro. Nombre en una sans-serif neutra. |
| C · Pulso | Un punto claro y tres barras redondeadas ascendentes en tres tonos de turquesa. Nombre en una sans-serif geométrica. |

## Materiales

- `public/diseno/logo/propuestas.png` (1600 × 1200) **[Evidencia de que la lámina existe]**: lámina comparativa de A, B y C. No es una captura de pantalla de una herramienta.
- `propuesta-a-orbita.webp`, `propuesta-b-travesano-de-luz.webp`, `propuesta-c-pulso.webp` **[Derivado]**: recortes de la lámina, uno por propuesta.

## Cómo se produjo cada archivo

La exploración y los archivos son cosas distintas y se documentan por separado en `tools-and-methods.md`.

**[Evidencia]** La lámina y los SVG finales se generaron con un script de Python (`gen.py`, 4 de diciembre de 2026, 14:13), que dibuja A, B y C como vectores con estas tipografías para el nombre: A, Montserrat; B, Inter (trazada a curvas); C, DM Sans. La geometría de B en el script es la del logotipo definitivo. La lámina no es una captura de ninguna herramienta.

## Decisión

- **[Evidencia, declarado por el autor]** La propuesta B fue la elegida.
- **[Retrospectiva]** Justificación conceptual: A y C resuelven la energía con una imagen conocida (círculo con rayo, gráfico de barras); B parte del nombre, porque «argi» empieza por A y esa A lleva dentro el rayo. El travesaño dice «electricidad» y «luz». Explica por qué B encaja con «La energía, más clara», no cómo se decidió entonces.
- **[Interpretación]** Características observables de B: la inicial es el propio símbolo; está construida con dos formas y dos colores (`letra-a` y `travesano-rayo`); el isotipo funciona aislado (favicon `app/icon.svg`) y se lee a 16 px (ver `public/diseno/logo/preview.png`).

## Herramienta de exploración

- **[Declarado por el autor]** Scissor Studio fue la herramienta de la exploración de identidad: las tres propuestas A, B y C, el desarrollo de las alternativas y la selección del logotipo definitivo.
- **[Hecho]** No se conservan capturas ni archivos de esa herramienta. No se le atribuye la generación de `propuestas.png` ni de `preview.png`, que salen de `gen.py`.
