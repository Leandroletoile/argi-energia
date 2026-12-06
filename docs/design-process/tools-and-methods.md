# Herramientas y métodos

Separa **qué herramienta intervino en cada etapa** de **cómo se produjo cada archivo final**. Etiquetas: **[Declarado]** lo afirma el autor del proyecto · **[Evidencia]** comprobado en archivos · **[Pendiente]** falta respaldo.

## 1. Identidad y logotipo

| Etapa | Herramienta | Estado |
|---|---|---|
| Exploración de conceptos | Scissor Studio | **[Declarado]** · limitación documental: sin capturas ni archivos de la herramienta |
| Tres propuestas A, B y C y desarrollo de las alternativas | Scissor Studio | **[Declarado]** · limitación documental |
| Selección del logotipo definitivo (B) | Scissor Studio | **[Declarado]** · limitación documental |

**Limitación documental:** el proyecto no conserva capturas ni archivos de trabajo de Scissor Studio. La herramienta figura como parte del proceso porque así lo declara el autor, sin imágenes de respaldo. Si se incorporan después, se añaden al capítulo del logotipo.

## 2. Producción de los archivos finales de marca

| Archivo | Método | Estado |
|---|---|---|
| `propuestas.svg` / `propuestas.png` (lámina comparativa) | Script de Python `gen.py` (fontTools; tipografías Inter, Montserrat y DM Sans) | **[Evidencia]** el script y el archivo de salida se conservan (4 de diciembre de 2026, 14:13) |
| `preview.svg` / `preview.png` (lámina de variantes y favicon) | Mismo script | **[Evidencia]** |
| `logo-principal.svg`, `logo-fondo-claro.svg`, `logo-monocromatico.svg`, `isotipo.svg` y versiones editables | Mismo script, a partir de la geometría de la propuesta B definida en él | **[Evidencia]** |
| Paso de la propuesta B elegida a la geometría del script | No documentado | **[Limitación documental]** |

`propuestas.png` y `preview.png` **no son capturas de Scissor Studio** ni se atribuye a esa herramienta su generación.

## 3. Hero

| Etapa | Herramienta y método | Estado |
|---|---|---|
| Fotografía | Pexels (cottonbro studio) | **[Evidencia]** licencia en `source/licencia-fotografia.md` |
| Composición | Photopea; operaciones de interfaz accionadas por automatización del navegador y scripts ejecutados en el editor; ninguna operación manual | **[Evidencia]** `source/proceso-hero.md`, tres PSD y diez capturas |
| Exportación a `hero.webp` | No documentada | **[Limitación documental]** (el resultado coincide visualmente con el PSD final) |

## 4. Aplicación

**[Evidencia]** Next.js 15, React 19, TypeScript, Tailwind CSS 4, Recharts 3 e iconos Lucide. La biblioteca Motion figura como dependencia, pero no se usa en el código, por lo que no se lista como herramienta.
