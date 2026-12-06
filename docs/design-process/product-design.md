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
- **[Evidencia]** Dieciséis piezas de interfaz recortadas de capturas reales: barra lateral, cabecera móvil, banner de bienvenida, tarjeta de indicador, factura estimada con barra de progreso, tarjeta de recomendación, alertas, gráfico de consumo, gráfico de barras comparativo, selector de vista, filtros y exportación, tabla de facturas, diálogo de detalle de factura, tarjeta de tarifa, pasos de contratación y formulario de datos.

## Capturas de la aplicación

**[Evidencia, fuera del repositorio]** El autor conserva capturas reales de la aplicación desplegada, a 1440, 1024 y 390 px de ancho, en su archivo de documentación de la interfaz.

**[Pendiente]** Esas imágenes no están disponibles como archivos en el espacio de trabajo. El autor las exportará: Inicio en escritorio, tablet y móvil, la barra lateral, la cabecera móvil y los componentes que se decida mostrar. Además, `main` incorporó cambios después de esas capturas (tarifas, facturación, accesibilidad), por lo que conviene verificarlas contra la versión desplegada actual.

## No documentado

- **[Pendiente]** Estados de hover, foco, validación, vacío y error.
- **[Pendiente]** Ancho de 768 px (tablet vertical): no verificado.
