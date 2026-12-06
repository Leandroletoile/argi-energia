# Hero de Argi Energia: registro técnico

Composición automatizada en Photopea. Método de cada operación:
- **Interfaz**: herramienta nativa de Photopea accionada por automatización del navegador.
- **Script**: código ejecutado en el editor de Photopea (Archivo > Script).
Ninguna operación fue manual.

| Etapa | Método | Herramienta y ubicación | Parámetros | Objetivo | Resultado |
|---|---|---|---|---|---|
| 1 | URL | Apertura de la foto mediante la dirección de Photopea | 3000 x 2000 px | Cargar el original | Documento fuente |
| 1 | Script | Documento nuevo y duplicar capa (equivale a Archivo > Nuevo y Capa > Duplicar) | 2400 x 720 px, 72 ppp | Base panorámica | Capa "01 — Fotografía original" completa |
| 1 | Script | Mover (herramienta Mover, V) | x = 0, y = -992; sin escalar | Encuadrar el móvil | Móvil en la franja central, cortina a la izquierda |
| 1 | Script | Selección y relleno | #0B1417 | Fondo | Capa "00 — Fondo" |
| 1 | Script | Grupo y capa guía oculta | franja y 223-497, 20 % | Marcar la zona visible | Grupo 02 |
| 2 | Interfaz | Icono de capa de ajuste > Brillo/Contraste | brillo 12, contraste 22 | Dar definición | Más separación de tonos |
| 2 | Interfaz | Icono de capa de ajuste > Tono/Saturación | saturación -28 | Calmar los colores | Piel y fondo más neutros |
| 2 | Interfaz | Icono de capa de ajuste > Relleno de color sólido | #0B1417 | Zona de texto | Capa editable |
| 2 | Interfaz | Herramienta Degradado (G) sobre la máscara | lineal, de derecha a izquierda | Transición | Izquierda oscura, foto visible a la derecha |
| 2 | Script | Opacidad de capa | 90 % | Conservar detalle | Se intuye la cortina |
| 2 | Script | Capa de color en modo Luz suave | #1FCBB8, 18 % | Unificar con la marca | Dominante turquesa suave |
| 3 | Script | Selecciones poligonales y relleno | 6 barras, 55 % | Consumo Jun-Nov: 210, 248, 265, 224, 238, 290 kWh (datos de demostración) | Barras turquesa |
| 3 | Script | Selecciones y relleno | curva #1FCBB8; puntos #F4F7F7; base 35 % | Sugerir análisis | Gráfico junto al móvil |
| 3 | Interfaz | Icono de efectos > Resplandor exterior | #1FCBB8, tamaño 14 px, 75 %, modo Trama | Destacar la curva | Halo suave, editable |
| 3 | Script | Capa negra de vista previa, oculta | 70 % | Simular la capa de la app | Grupo 07 |

## Decisiones y límites
- El móvil se ve de canto: no hay pantalla donde insertar el gráfico. Por eso no existe el grupo 05 y el gráfico flota a su lado.
- La escala de las barras empieza en 150 kWh: es decorativo, no sirve para leer datos.
- Las barras, la curva y los puntos son píxeles en capas separadas, no formas vectoriales.
- Con la capa negra al 70 % de la app, el gráfico y casi toda la foto se pierden.
