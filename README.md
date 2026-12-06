# Argi Energia

Área de cliente de una comercializadora de electricidad **ficticia**. Es un proyecto personal de portfolio: la marca, los precios, los impuestos, las lecturas del contador y los importes son datos de ejemplo o simulados, no reales.

![Composición final del Hero en Photopea](public/diseno/04-hero-final.png)

Demo: _pendiente de desplegar en Vercel_ (añadir aquí la URL).

## Qué hace

Todo está conectado a un mismo contrato y a un mismo contador simulado: lo que cambias en un sitio se ve en los demás.

- **Inicio**: factura estimada del mes en curso frente a la anterior, avance del mes, potencia, recomendaciones y evolución de los últimos 12 meses.
- **Mi consumo**: vista diaria, mensual y anual; acumulado del mes frente al anterior; franjas horarias del mes. Cada gráfico tiene su tabla de datos.
- **Contador y potencia**: contador inteligente simulado (se avanza día a día), consumo por hora, picos de potencia y lectura manual. El cambio de potencia es una **solicitud** con estado (Recibida, En tramitación, Aplicada), coste orientativo y fecha efectiva.
- **Tarifas**: comparador de cuatro tarifas (fija, indexada, por franjas y con permanencia) calculado con tu consumo, tu potencia y tu reparto horario.
- **Contratar**: cambio de tarifa y potencia en cuatro pasos. Genera una solicitud con fecha efectiva, coste y, si procede, penalización por permanencia.
- **Facturas**: una por mes, derivada de las lecturas del contador, con período, lecturas inicial y final, emisión, vencimiento y estado. Los meses nuevos del simulador generan facturas nuevas. Incluye filtros, detalle, pago simulado, impresión y CSV.
- **Eficiencia**: recomendaciones que explican qué ocurre, qué hacer, cuánto se ahorra, en qué período y con qué supuestos, más un objetivo de ahorro.
- **Mi cuenta**: datos de contacto, condiciones del contrato, permanencia e historial de cambios.
- **Averías** y **guía de estilo** con el proceso de diseño del Hero.

## Qué es simulado

- El contador: consumo por hora determinista, sin datos reales. Los meses anteriores a diciembre de 2026 son datos de ejemplo.
- Los precios de las tarifas, el alquiler del contador y el coste por kW de subir la potencia (46 €/kW, cifra orientativa).
- Los plazos de los cambios: 2 días para la tarifa y 7 para la potencia.
- Los pagos, los cambios de contrato y las lecturas: se guardan en el navegador (`localStorage`); no hay backend ni base de datos.

Los impuestos usan los tipos vigentes a finales de 2026 (impuesto eléctrico 5,11 % e IVA 21 %), pero se tratan como valores de ejemplo y pueden cambiar. Los festivos no se tienen en cuenta en las franjas horarias.

## Tecnologías

Next.js 15 (App Router), React 19, TypeScript estricto, Tailwind CSS 4, Recharts, Lucide y ESLint (`next/core-web-vitals`).

## Arquitectura

- `app/`: páginas y dos rutas de API (`/api/consumo`, `/api/facturas`) con latencia y fallos simulables.
- `components/`: piezas de interfaz.
- `lib/`: lógica sin dependencias de React, probada con tests.
  - `historico.ts`: la única serie mensual de datos cerrados.
  - `simulacion.ts`: motor determinista del contador.
  - `consumo.ts`: serie mensual unificada (histórico más contador).
  - `facturacion.ts`: facturas derivadas de las lecturas, con estado según la fecha simulada.
  - `contrato.ts`: solicitudes de cambio, permanencia e historial.
  - `recomendaciones.ts`: recomendaciones estructuradas.
  - `calculos.ts`, `tarifas.ts`, `potencia.ts`, `resumen.ts`, `fechas.ts`: cálculos y utilidades.
- Los hooks `useSimulacion`, `useContrato`, `useFacturas` y `useEscenario` leen del navegador y comparten estado entre pantallas.

## Cómo ejecutarlo

    npm install
    npm run dev      # http://localhost:3000
    npm test         # tests de la lógica
    npm run lint     # ESLint
    npm run build    # compilación de producción

## Despliegue en Vercel

No necesita variables de entorno. Importa el repositorio en Vercel y deja los valores por defecto (framework Next.js, `npm run build`).

## Créditos

Fotografía del Hero: [cottonbro studio en Pexels](https://www.pexels.com/photo/close-up-shot-of-a-person-holding-a-smartphone-6183904/).
