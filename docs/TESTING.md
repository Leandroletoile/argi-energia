# Pruebas

[← Volver al README](../README.md)

## Herramientas

- **Node.js Test Runner** (`node:test` y `node:assert`), integrado en Node.js; no se usa ningún framework de testing adicional.
- **`--experimental-strip-types`** para ejecutar directamente los módulos TypeScript de `lib/` sin compilarlos (requiere Node.js 22.6 o superior).
- **TypeScript estricto**, comprobado durante `next build`.
- **ESLint** con `next/core-web-vitals`, mediante `npm run lint`.

## Cómo ejecutarlas

```bash
npm test        # 17 archivos, 104 tests
npm run lint    # análisis estático
npm run build   # comprobación de tipos y compilación
```

El script `test` de `package.json` enumera los archivos de forma explícita: al crear un test nuevo hay que añadirlo a esa lista.

## Organización

Cada módulo de `lib/` con lógica relevante tiene un archivo `tests/<módulo>.test.mjs`. Los tests importan los módulos `.ts` directamente. Para que esto funcione, los módulos de `lib/` importan entre sí con extensión `.ts` y la lógica de dominio no depende de React.

## Qué se verifica

| Archivo | Tests | Qué valida |
|---|---|---|
| `calculos.test.mjs` | 7 | Fórmulas de coste, líneas de la factura que suman el total, formato español de números y moneda, detección de días inusuales |
| `tarifas.test.mjs` | 8 | Normalización del reparto por franjas, precio medio por tarifa, tarifa por franjas más barata con más consumo en valle, coste hora a hora igual al medio |
| `simulacion.test.mjs` | 10 | Determinismo, consumo diario plausible, fechas consecutivas, lecturas que no bajan, franjas 2.0TD, avisos, lectura de datos guardados |
| `consumo.test.mjs` | 9 | Unión del histórico con el contador, cambio de año, comparativa con el año anterior, acumulado del mes, lecturas encadenadas |
| `facturacion.test.mjs` | 10 | Fechas de emisión y vencimiento, una factura por mes, lecturas encadenadas, total de noviembre (79,38 €), visibilidad según fecha, estados, factura de diciembre el 5 de enero, contrato vigente al cierre del mes, desglose igual al total |
| `contrato.test.mjs` | 9 | Fechas efectivas, progresión de estados, contrato que cambia solo en su fecha, una solicitud abierta, bajada de potencia anual, penalización por permanencia, historial, datos guardados dañados |
| `recomendaciones.test.mjs` | 7 | Campos obligatorios, orden, ahorro por potencia de más, ausencia de consejos de cambio con solicitud abierta, aviso de permanencia, consejo de franjas solo en esa tarifa, cambios de mes y de año |
| `potencia.test.mjs` | 7 | Picos deterministas y realistas, pico máximo, días sobre la potencia, potencia recomendada y fiabilidad, ahorro del término de potencia |
| `resumen.test.mjs` | 6 | Separación del mes en curso, proyección, comparación con el mes anterior incluso entre años, estimación con la tarifa actual |
| `eficiencia.test.mjs` | 4 | Objetivo de ahorro, factor de CO₂, límites del consumo sugerido |
| `contratacion.test.mjs` | 4 | Validación del formulario de contratación y formato de la referencia |
| `lecturas.test.mjs` | 4 | Validación de lecturas, diferencias, margen de la potencia recomendada, lecturas guardadas |
| `averias.test.mjs` | 4 | Validación de incidencias, estado inicial, avance de estados, datos guardados |
| `texto.test.mjs` | 9 | Saneamiento (caracteres invisibles, marcado, longitud), reglas de nombre, email y teléfono, lectura del perfil |
| `pagos.test.mjs` | 2 | Total pendiente y lectura de pagos guardados |
| `sesion.test.mjs` | 2 | Valor de la sesión de demostración y rutas que la requieren |
| `api.test.mjs` | 2 | Parámetro de fallo forzado y retardo artificial |

## Cobertura y limitaciones

- Se cubre la **lógica de dominio** y la validación de datos. No se mide el porcentaje de cobertura con ninguna herramienta.
- **No existen** pruebas de componentes, de integración, E2E ni visuales; los hooks de `lib/use*.ts`, las páginas y el comportamiento en navegador (almacenamiento, eventos, gráficos, impresión) solo se verifican manualmente.
- La accesibilidad no tiene pruebas automáticas.
- La verificación de tipos y de lint se ejecuta aparte; el build no ejecuta el lint por decisión de diseño.
- `npm run lint` informa únicamente de advertencias por usar `<img>` en imágenes locales estáticas.
