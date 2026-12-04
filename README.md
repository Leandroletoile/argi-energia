# Argi Energia

Área de cliente de una comercializadora de electricidad ficticia. Proyecto personal de demostración: la marca y los datos no son reales.

![Composición final del Hero en Photopea](public/diseno/04-hero-final.png)

## Qué incluye

- Inicio con resumen, alertas de consumo y accesos rápidos
- Consumo diario, mensual y anual, con franjas horarias
- Comparador de tarifas simulado
- Facturas con filtros, detalle, impresión y exportación a CSV
- Objetivo de ahorro y consejos de eficiencia
- Datos de la cuenta con validación, guardados en el navegador
- Guía de estilo y proceso de diseño

## Tecnologías

Next.js, React, TypeScript, Tailwind CSS, Recharts, Motion y Lucide.

## Cómo ejecutarlo

    npm install
    npm run dev      # http://localhost:3000

## Decisiones

- Los cálculos están separados de la interfaz, en `lib/calculos.ts`.
- Los datos de demostración están en `lib/data.ts`; no hay backend.
- Los importes son estimaciones simplificadas, sin impuestos.

## Créditos

Fotografía del Hero: [cottonbro studio en Pexels](https://www.pexels.com/photo/close-up-shot-of-a-person-holding-a-smartphone-6183904/).
