# Identidad visual

Etiquetas: **[Evidencia]** · **[Derivado]** · **[Interpretación]** · **[Pendiente]**.

## Logotipo e isotipo (paquete de marca del 4 de diciembre de 2026)

**[Evidencia]** Valores leídos de los propios SVG (`public/diseno/logo/`):

| Archivo | Uso | Colores |
|---|---|---|
| `logo-principal.svg` (436 × 96) | Fondos oscuros. Es idéntico a `public/brand/logo.svg` de la aplicación (solo difiere en un salto de línea final). | Letra A `#1FCBB8`; travesaño y nombre `#F4F7F7` |
| `logo-fondo-claro.svg` | Fondos claros | Letra A `#0E8F82`; travesaño y nombre `#162023` |
| `logo-monocromatico.svg` | Una tinta | Todo `#162023` |
| `isotipo.svg` (96 × 96) | Favicon y usos pequeños. Es idéntico a `app/icon.svg`. | Fondo `#0B1417` (esquinas de radio 21), letra A `#1FCBB8`, travesaño `#F4F7F7` |

- **Construcción:** la A y el travesaño-rayo son dos trazados independientes (`letra-a`, `travesano-rayo`). El nombre «argi energia» está convertido a curvas, con «argi» en peso 700 y «energia» en peso 400.
- **Tipografía del nombre:** Inter, según el script de generación (`Inter-Bold`, `Inter-Regular`). Las versiones editables de los SVG declaran Inter como `font-family`.
- **[Evidencia]** `public/diseno/logo/preview.png` es una lámina de presentación (variantes sobre fondos oscuro, claro y blanco, e isotipo a 128, 64, 48, 32 y 16 px). Fue generada con el script, no capturada.

## Paleta

**[Evidencia]** Cuatro tokens definidos en `app/globals.css`. La página `/diseno` actual los llama con nombres descriptivos.

| Token | Nombre en la página | Hex |
|---|---|---|
| `bosque` | Noche | `#0B1417` |
| `lima` | Turquesa | `#1FCBB8` |
| `niebla` | Niebla | `#F4F7F7` |
| `tinta` | Tinta | `#162023` |

**[Evidencia, calculado]** Contrastes (WCAG): niebla sobre bosque 17,3 · turquesa sobre bosque 9,14 · turquesa sobre tinta 8,14 · tinta sobre niebla 15,41 · tinta sobre blanco 16,6 · turquesa sobre niebla **1,89** (no válido para texto) · turquesa sobre blanco 2,04 · `#0E8F82` sobre niebla 3,7 (válido para títulos grandes y elementos gráficos).

**[Evidencia]** `#0E8F82` solo aparece en la variante de logo para fondo claro; no es un token de la aplicación.

## Tipografía de la interfaz

**[Evidencia]** La aplicación usa `system-ui, sans-serif`; no carga ninguna fuente propia. La letra concreta depende del sistema del lector.

## Qué no está definido

- **[Pendiente]** Reglas de uso (zona de respeto, tamaño mínimo): no existen. No se inventan.
