<div align="center">

# Argi Energia

**Área de clientes de una comercializadora eléctrica ficticia.**<br>
Consumo, contador, tarifas, contrato y facturas en un único modelo conectado.

[![Next.js](https://img.shields.io/badge/Next.js-15.5-black)](package.json)
[![React](https://img.shields.io/badge/React-19-149eca)](package.json)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9_strict-3178c6)](tsconfig.json)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8)](package.json)
[![Recharts](https://img.shields.io/badge/Recharts-3-22b5bf)](package.json)
[![Tests](https://img.shields.io/badge/tests-104_pasando-2ea44f)](docs/TESTING.md)

**Demo:** _pendiente de publicar_ · **Repositorio:** [Leandroletoile/argi-energia](https://github.com/Leandroletoile/argi-energia)

</div>

<!--
CAPTURA PRINCIPAL PENDIENTE
Incorporar aquí una captura real del panel de Inicio (factura estimada, indicadores y gráfico de evolución).
Archivo sugerido: docs/screenshots/inicio.png
Formato: ![Panel de Inicio de Argi Energia](docs/screenshots/inicio.png)
-->

> **Captura principal pendiente.** Aquí irá una captura real del panel de Inicio. Ver [Capturas](#capturas).

> **Proyecto de portfolio.** Argi Energia no es una empresa real y no está conectada a ningún servicio externo. La marca, la clienta, los precios, los impuestos, las lecturas del contador y los importes son ficticios o simulados. Ver [Limitaciones](#limitaciones).

## Contenido

[Qué es](#qué-es) · [Funcionalidades](#funcionalidades) · [Tecnologías](#tecnologías) · [Arquitectura](#arquitectura) · [Lógica de negocio](#lógica-de-negocio) · [Pruebas](#pruebas) · [Instalación](#instalación-y-ejecución) · [Limitaciones](#limitaciones) · [Capturas](#capturas) · [Documentación](#documentación-complementaria) · [Créditos](#créditos)

## Qué es

Una factura eléctrica mezcla cosas que el cliente puede influir (cuánta energía usa y cuándo, la potencia contratada, la tarifa) con otras que no (impuestos, alquiler del contador). La mayoría de los portales muestran un gráfico y un PDF, pero no responden a las preguntas reales: *¿por qué subió esta factura?, ¿pago potencia que no uso?, ¿me convendría otra tarifa?*

Argi Energia reproduce el área privada de una comercializadora eléctrica española para un hogar. Su idea central es que **los números de la pantalla coinciden entre sí**: la factura sale de las lecturas del contador, la estimación usa el contrato vigente, el comparador de tarifas usa el perfil horario real del cliente y las recomendaciones se calculan con las mismas series que alimentan los gráficos.

**Usuario objetivo.** Un titular doméstico que quiere entender su consumo, revisar sus facturas y decidir si le conviene cambiar de tarifa o de potencia.

**Qué lo distingue de un dashboard común**

- **El tiempo avanza.** Un simulador hace avanzar el contador día a día: los meses se cierran, las facturas se emiten el día 5, los vencimientos pasan y las solicitudes cambian de estado.
- **Los cambios de contrato son procesos.** Cambiar de tarifa o potencia crea una solicitud con fecha efectiva, coste orientativo y reglas, no un interruptor inmediato.
- **Consejos explicados.** Cada recomendación indica el problema, la acción, el ahorro estimado, el período y los supuestos.

## Funcionalidades

Todo lo que aparece aquí está implementado y es accesible en la aplicación. La interfaz está en español.

| Grupo | Sección (ruta) | Qué permite hacer |
|---|---|---|
| **Resumen** | Inicio (`/`) | Ver la factura estimada del mes frente a la anterior, el avance del mes, la potencia, la próxima facturación, las recomendaciones principales, las alertas y la evolución de 12 meses. |
| **Consumo** | Mi consumo (`/consumo`) | Analizar el consumo por día, mes o año; comparar el acumulado del mes con el anterior; ver el reparto entre punta, llano y valle. |
| | Contador y potencia (`/lecturas`) | Avanzar un contador inteligente simulado, ver el consumo por hora, revisar los picos de potencia, enviar una lectura manual y **solicitar un cambio de potencia**. |
| | Eficiencia (`/eficiencia`) | Leer las recomendaciones completas y fijarse un objetivo de ahorro respecto al mes anterior. |
| **Contrato** | Tarifas (`/comparador`) | Calcular cuánto costaría cada una de las cuatro tarifas con el consumo, la potencia y el reparto horario propios. |
| | Contratar (`/contratar`) | Cambiar de tarifa o potencia en cuatro pasos; muestra fecha efectiva, coste orientativo y penalización por permanencia. |
| | Mi cuenta (`/cuenta`) | Editar datos de contacto validados y consultar contrato vigente, permanencia, solicitudes e historial. |
| **Facturación** | Facturas (`/facturas`) | Filtrar facturas mensuales, ver su desglose y lecturas, pagarlas (simulado), imprimir o guardar como PDF y exportar a CSV. |
| **Soporte** | Averías (`/averias`) | Registrar incidencias validadas y avanzar su estado de forma manual. |
| **Acceso** | Entrar (`/entrar`) | Acceder como cliente de demostración; un middleware protege el resto de páginas. |

**Parcialmente simulado:** los pagos no mueven dinero, las solicitudes solo cambian la cuenta de demostración en el navegador y el contador es un generador determinista, no un dispositivo. Ver [Limitaciones](#limitaciones).

**Recorrido sugerido:** entrar como cliente demo → abrir *Tarifas* → *Contratar* un cambio → en *Contador y potencia* pulsar *Simular 7 días* y ver cómo la solicitud pasa a *En tramitación* y *Aplicada* → simular hasta el 5 de enero de 2027 y ver aparecer la factura de diciembre en *Facturas*.

## Tecnologías

Versiones resueltas en `package-lock.json`. Solo se listan dependencias presentes en el repositorio.

| Tecnología | Responsabilidad en el proyecto | Cómo se utiliza concretamente |
|---|---|---|
| **Next.js** 15.5 (App Router) | Enrutado, renderizado, endpoints, middleware y build. | 11 rutas de página en `app/`; títulos por ruta con `metadata`; 2 Route Handlers (`/api/consumo`, `/api/facturas`); `middleware.ts` que exige la cookie de demostración; cabeceras de seguridad en `next.config.mjs`. |
| **React** 19 | Interfaz y hooks. | Componentes en `components/` y `app/`; hooks propios en `lib/` basados en `useSyncExternalStore` para compartir estado entre pantallas. |
| **TypeScript** 5.9 (estricto) | Tipado del dominio y de la lógica. | Tipos como `Tarifa`, `Solicitud`, `Factura`, `DiaSim`, `MesSerie`, `Recomendacion`; alias `@/*`; la lógica pura se prueba directamente con Node. |
| **Tailwind CSS** 4.3 + `@tailwindcss/postcss` | Estilos y diseño responsive. | Clases utilitarias en todo el JSX; tokens de marca (`bosque`, `lima`, `niebla`, `tinta`) definidos con `@theme` en `globals.css`. |
| **Recharts** 3.11 | Todos los gráficos. | Un único wrapper, `components/ConsumoChart.tsx`, con barras, líneas, líneas de referencia y áreas. Detalle abajo. |
| **lucide-react** 1.87 | Iconografía. | Navegación, tarjetas de indicadores, recomendaciones y alertas; iconos decorativos con `aria-hidden`. |
| **Motion** 12.43 | Dependencia de animación declarada. | **No se importa en ningún archivo actualmente.** La animación de entrada de las tarjetas usa un `@keyframes` CSS (`.entrada`), que es visible antes de la hidratación y respeta `prefers-reduced-motion`. Es una dependencia sobrante. |
| **Node.js Test Runner** (`node:test`) | Pruebas unitarias. | 17 archivos y 104 tests en `tests/`, ejecutados con `--experimental-strip-types`; sin framework de testing adicional. |
| **ESLint** 8.57 + `eslint-config-next` | Análisis estático. | `next/core-web-vitals` mediante `npm run lint`. |

**Gráficos con Recharts**

| Tipo | Dónde | Datos |
|---|---|---|
| Barras | Mi consumo | kWh por día, por mes (frente al mismo mes del año anterior) y por año |
| Barras | Contador y potencia | kWh por hora, kWh de los últimos 14 días y picos diarios de potencia (kW) |
| Barras | Tarifas | Coste mensual de cada tarifa desglosado en energía, potencia e impuestos |
| Líneas | Inicio | Evolución de 12 meses frente al año anterior |
| Líneas | Mi consumo | Consumo acumulado del mes frente al mes anterior |
| Línea de referencia | Contador y potencia | Potencia contratada sobre los picos diarios |
| Áreas | Sin uso actual | Soportadas por el wrapper mediante la propiedad `tipo` |

**No se utilizan:** backend, base de datos, librería de estado global, librería de formularios ni de esquemas de validación, ni variables de entorno.

## Arquitectura

Es una única aplicación Next.js sin servicios separados. La dependencia es unidireccional: las páginas usan componentes y hooks, los hooks usan la lógica de dominio y la lógica de dominio no importa React.

```mermaid
flowchart TB
  Paginas["Páginas<br/>app/"] --> Comp["Componentes<br/>components/"]
  Paginas --> Hooks["Hooks de estado<br/>lib/use*.ts"]
  Hooks --> Dominio["Lógica de dominio<br/>lib/*.ts, sin React"]
  Hooks --> Almacen[("localStorage<br/>y cookie demo")]
  Hooks -- "fetch" --> API["Route Handlers<br/>/api/consumo, /api/facturas"]
  API --> Dominio
  MW["middleware.ts"] -. protege .-> Paginas
```

| Carpeta | Responsabilidad |
|---|---|
| `app/` | Rutas y pantallas; estado local de interfaz (filtros, pestañas, formularios). |
| `components/` | Piezas de presentación; `ConsumoChart` es el único punto de contacto con Recharts. |
| `lib/` | Reglas de negocio puras (precios, fechas, series, contrato, facturas, recomendaciones, validación) y los hooks que las conectan con React. |
| `tests/` | Pruebas unitarias de la lógica de `lib/`. |
| `docs/` | Documentación técnica y del proceso de diseño. |

Detalle completo, con diagramas y decisiones: [`docs/ARQUITECTURA.md`](docs/ARQUITECTURA.md).

## Lógica de negocio

- **Fuente única de datos.** El consumo de los meses cerrados (enero de 2025 a noviembre de 2026) se escribe una sola vez en `lib/historico.ts`. Desde el 1 de diciembre de 2026 los datos salen de un contador simulado determinista.
- **Cálculo de la factura.** Energía + potencia (kW × precio por kW y día × días reales) + impuesto eléctrico + alquiler del contador + IVA, redondeando cada línea.
- **Facturas derivadas.** Nunca se escriben a mano: se generan desde la serie mensual y el contrato vigente al cierre de cada mes, se emiten el día 5 y vencen a los 20 días.
- **Contrato con historial.** Los cambios son solicitudes con fecha efectiva; el contrato vigente en cualquier fecha se calcula aplicando las solicitudes ya efectivas.
- **Recomendaciones.** Se calculan desde el consumo, la potencia y las tarifas; el ahorro es la diferencia entre facturas completas proyectadas, no un ahorro garantizado.

Fórmulas, tarifas, reglas y supuestos: [`docs/LOGICA_DE_NEGOCIO.md`](docs/LOGICA_DE_NEGOCIO.md).

## Pruebas

Se prueba la **lógica de dominio** con el test runner integrado de Node.js: precios e impuestos, tarifas, simulador, series mensuales, facturación, solicitudes de contrato, recomendaciones y validaciones. No hay pruebas de componentes, de integración, E2E ni visuales.

```bash
npm test
```

Detalle por archivo y limitaciones de cobertura: [`docs/TESTING.md`](docs/TESTING.md).

## Instalación y ejecución

**Requisitos:** Node.js 22.6 o superior (el script de tests usa `--experimental-strip-types`), npm y Git. No hacen falta variables de entorno, cuentas ni claves.

```bash
git clone https://github.com/Leandroletoile/argi-energia.git
cd argi-energia
npm install
npm run dev
```

Abrir <http://localhost:3000> y pulsar **Entrar como cliente demo**.

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción (incluye la comprobación de tipos) |
| `npm start` | Sirve el build de producción |
| `npm test` | Ejecuta los tests |
| `npm run lint` | Ejecuta ESLint |

La aplicación no necesita configuración adicional para desplegarse en Vercel.

## Limitaciones

- **Datos simulados.** El contador, sus lecturas, el histórico hasta noviembre de 2026, los precios de las tarifas, el alquiler del contador, el coste por kW de subir la potencia y los plazos de los cambios son valores de ejemplo. Los tipos de impuestos se parecen a los vigentes a finales de 2026, pero se tratan como ejemplo.
- **Sin backend real.** Los dos endpoints devuelven datos de demostración con latencia artificial. No hay base de datos ni autenticación: la sesión es una cookie de valor fijo.
- **Persistencia en el navegador.** Contrato, pagos, lecturas, incidencias y días simulados se guardan en `localStorage`: no se comparten entre dispositivos y se pierden al borrar los datos del sitio.
- **Operaciones demostrativas.** Pagos, cambios de contrato e incidencias no llegan a ningún servicio.
- **Cálculo simplificado.** Se ignoran los festivos en las franjas horarias y no se modelan los trámites con la distribuidora ni los cargos regulados reales. Las facturas no tienen validez fiscal.
- **Ahorros estimados.** Comparan facturas proyectadas bajo supuestos declarados; no son ahorros garantizados.
- **Pruebas.** Cubren la lógica, no la interfaz.

## Capturas

Aún no hay capturas reales de la aplicación. La estructura queda preparada: añadir las imágenes en `docs/screenshots/` y enlazarlas aquí.

| Vista | Archivo previsto | Estado |
|---|---|---|
| Inicio (captura principal) | `docs/screenshots/inicio.png` | pendiente |
| Mi consumo | `docs/screenshots/consumo.png` | pendiente |
| Contador y solicitud de potencia | `docs/screenshots/contador-potencia.png` | pendiente |
| Tarifas | `docs/screenshots/tarifas.png` | pendiente |
| Resumen de contratación | `docs/screenshots/contratar.png` | pendiente |
| Detalle de factura | `docs/screenshots/factura.png` | pendiente |
| Eficiencia y recomendaciones | `docs/screenshots/eficiencia.png` | pendiente |
| Navegación móvil | `docs/screenshots/movil.png` | pendiente |

## Documentación complementaria

| Documento | Contenido |
|---|---|
| [`docs/ARQUITECTURA.md`](docs/ARQUITECTURA.md) | Estructura de carpetas, capas, flujo de datos, API y decisiones técnicas |
| [`docs/LOGICA_DE_NEGOCIO.md`](docs/LOGICA_DE_NEGOCIO.md) | Modelo de datos, tarifas, facturación, solicitudes, recomendaciones y supuestos |
| [`docs/TESTING.md`](docs/TESTING.md) | Estrategia de pruebas, cobertura por archivo y limitaciones |
| [`docs/DESIGN_PROCESS.md`](docs/DESIGN_PROCESS.md) | Identidad visual, logotipo, fotografía y proceso de diseño |

## Créditos

Fotografía del hero: [cottonbro studio en Pexels](https://www.pexels.com/photo/close-up-shot-of-a-person-holding-a-smartphone-6183904/). Iconos de [Lucide](https://lucide.dev); gráficos con [Recharts](https://recharts.org).
