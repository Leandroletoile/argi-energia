# Del diseño a la interfaz

Etiquetas: **[Evidencia]** · **[Interpretación]** · **[Pendiente]**.

## Dónde está aplicada la identidad

**[Evidencia]** Comprobado en el código de `origin/main` (commit `bcb24cb`):

- Logotipo (`/brand/logo.svg`): barra lateral (`Nav`, 140 × 36), pantalla de acceso (`/entrar`, 170 × 44) y documento de factura (`FacturaDocumento`, 150 × 39).
- Isotipo: favicon (`app/icon.svg`, idéntico a `isotipo.svg`).
- Hero (`/brand/hero.webp`): imagen de fondo del banner de Inicio y de la pantalla de acceso (al 40 %).
- Paleta: cuatro tokens en `app/globals.css`; el elemento activo de la barra lateral usa `bg-lima` con texto `text-bosque`.
- Tipografía: `system-ui, sans-serif`.

No existen wireframes ni maquetas previas a la aplicación: el caso de estudio muestra la identidad donde ya está implementada.

## Sistema visual implementado

- **[Evidencia]** Tokens de color: `bosque`, `lima`, `niebla`, `tinta`.
- **[Evidencia]** Radios usados: `lg` (0,5 rem), `xl` (0,75 rem), `2xl` (1 rem).
- **[Evidencia]** Puntos de ruptura de las consultas CSS: 40, 48, 64 y 96 rem. La barra lateral aparece desde 768 px.
- **[Evidencia]** Iconos Lucide, gráficos Recharts.
- **[Evidencia]** Siete piezas recortadas de capturas reales de la aplicación desplegada (6 de diciembre de 2026, 1440 px): banner de bienvenida, factura estimada, tarjeta de indicador, tarjeta de recomendación, diálogo de detalle de factura, gráfico de consumo y tabla de facturas.

## Capturas de la aplicación

**[Evidencia]** Capturas de la aplicación desplegada, tomadas el 6 de diciembre de 2026 y verificadas contra la versión actual de `main`, en `public/diseno/screenshots/`: Inicio a 1440, 1024, 768 y 390 px (página completa), acceso a 1440 px, barra lateral, cabecera móvil y los recortes de `componentes/`. Son capturas de Chrome tomadas en un marco del ancho indicado, de modo que las consultas CSS responden a ese ancho.

## Comprobación responsive

**[Evidencia]** Nueve pantallas del portal a 1440, 1024, 768 y 390 px: sin desbordamiento horizontal de la página; texto mínimo de 12 px; barra lateral fija de 240 px desde 768 px; menú móvil con `aria-expanded` que se cierra con Escape; tarjetas de 4 a 2 y a 1 columnas; la tabla de facturas se desplaza dentro de su contenedor a 768 y 390 px.

**[Observación]** A 768 px el contenido mide unos 528 px y las tarjetas de Recomendaciones y Alertas quedan estrechas, con títulos en varias líneas.

**Límites del método:** solo Chrome, sin dispositivos físicos, sin lectores de pantalla y sin auditoría formal de accesibilidad.
