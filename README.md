<div align="center">

# Argi Energia

**Customer portal for a fictional Spanish electricity retailer.**<br>
Consumption, meter, tariffs, contract and invoices in one connected model.

[![Next.js](https://img.shields.io/badge/Next.js-15.5-black)](package.json)
[![React](https://img.shields.io/badge/React-19-149eca)](package.json)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9_strict-3178c6)](tsconfig.json)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8)](package.json)
[![Recharts](https://img.shields.io/badge/Recharts-3-22b5bf)](package.json)
[![Tests](https://img.shields.io/badge/tests-104_passing-2ea44f)](#9-testing)

![Argi Energia hero, final composition](public/diseno/04-hero-final.png)

</div>

> **Personal portfolio project.** Argi Energia is not a real company and nothing here is connected to a real service. The brand, customer, prices, taxes, meter readings and invoice amounts are fictional or simulated. See [Limitations](#10-limitations-and-simulated-data).

## Contents

1. [Product overview](#1-product-overview)
2. [Features](#2-features)
3. [Tech stack](#3-tech-stack)
4. [Architecture](#4-architecture)
5. [Business logic](#5-business-logic)
6. [UI and UX](#6-ui-and-ux)
7. [Key technical decisions](#7-key-technical-decisions)
8. [Getting started](#8-getting-started)
9. [Testing](#9-testing)
10. [Limitations and simulated data](#10-limitations-and-simulated-data)
11. [Screenshots](#11-screenshots)
12. [Credits](#12-credits)

---

## 1. Product overview

### The problem

An electricity bill combines things the customer can influence (how much energy is used and when, the contracted power, the tariff) with things they cannot (taxes, meter rental). Most customer portals show one chart and a PDF. They rarely answer the questions people actually have: *Why is this bill higher than last month? Am I paying for power I do not use? Would another tariff be cheaper for the way I consume?*

### The product

Argi Energia models the private area of a Spanish electricity retailer for a household customer. It is built around one idea: **the numbers on screen must agree with each other.** The invoice comes from the meter, the estimated invoice uses the contract in force, the tariff comparison uses the customer's real hourly profile, and recommendations are computed from the same series that feed the charts.

| Question the customer has | Where the app answers it |
|---|---|
| How much will my next invoice be? | Home: estimated invoice for the current month against the previous one |
| What am I consuming and when? | Consumption and Meter: daily, monthly and annual views, hourly curve, peak/flat/off-peak split |
| What did I pay and why? | Invoices: period, meter readings, line-by-line breakdown, status |
| Is my tariff the right one? | Tariffs: four tariffs priced with my own consumption, power and hourly split |
| Is my contracted power right? | Meter and power: daily power peaks against the contracted kW, plus a recommendation |
| What can I do to pay less? | Efficiency and Home: recommendations with problem, action, saving, period and assumptions |
| How do I change something? | Contracting and Meter and power: requests with status, effective date and indicative cost |

### What makes it more than a dashboard

- **One source of truth.** Closed months of consumption are written once; everything else is derived from them and from the simulated meter.
- **Time moves.** A simulator advances the meter day by day. Months close, invoices are issued on the 5th, due dates pass, requests change status, and the contract in force changes on its effective date.
- **Contract changes are processes, not toggles.** A change of tariff or power creates a request with an effective date, an indicative cost and rules (permanence, one power reduction per year, one open request at a time).
- **Explained advice.** Each recommendation states the problem, the action, an estimated saving, the period analysed and the assumptions.

---

## 2. Features

The interface is in Spanish; names below are translated for this document. Everything listed is implemented and reachable in the app.

| Area | Route | What it lets you do | How it connects to the rest |
|---|---|---|---|
| **Sign-in** | `/entrar` | Enter as the demo customer with one click. | Sets a demo cookie; `middleware.ts` redirects every other page here when it is missing. |
| **Home** | `/` | See the estimated invoice for the current month against the last one, month progress, next billing date, contracted power, top recommendations, alerts and a 12-month consumption chart. | Reads the simulator, the contract, the invoices and the recommendations. It is the only page that uses all four. |
| **Consumption** | `/consumo` | Switch between daily (last 30 days), monthly (last 12 months against the same months a year earlier) and annual (year to date against the previous year) views. Compare the accumulated current month against the previous one and see the month's peak/flat/off-peak split. | Merges the closed monthly history (from the mock API) with months generated by the simulator. |
| **Meter and power** | `/lecturas` | Advance the simulated meter by 1 or 7 days, inspect hourly consumption and the last 14 days, send a manual reading, and review daily power peaks against the contracted power. The *Power* tab recommends a power level and lets you **request a change**. | Advancing days changes Home, Invoices and Recommendations. Power requests go through the same contract engine as Contracting. |
| **Efficiency** | `/eficiencia` | Read the full recommendation cards, set a savings goal relative to the previous month and see the CO₂ avoided under a stated factor. | Same recommendation engine as Home, with all assumptions visible. |
| **Tariffs** | `/comparador` | Price four tariffs for your projected monthly consumption, power and hourly profile, see the energy/power/tax breakdown and the yearly difference against your current tariff. | Defaults come from the simulator and the contract; sliders let you test other values. *Contract* links to the contracting flow with the choice prefilled. |
| **Contracting** | `/contratar` | Change tariff and/or power in four steps: details, supply, summary, confirmation. The summary shows the effective date, the indicative cost and any early-exit penalty. | Creates a request. The contract only changes on the effective date, which then affects estimates and new invoices. |
| **Invoices** | `/facturas` | Browse one invoice per month, filter by status, year or text, open a detail view with the breakdown and meter readings, pay it (simulated), print or save as PDF, and export a CSV. | Invoices are derived from the meter and the contract; new months generated by the simulator appear here on their issue date. |
| **Incidents** | `/averias` | Report an outage, intermittent cuts or a meter problem. Descriptions are validated, and the status can be advanced manually (Received, In review, Resolved). | Independent of billing; stored in the browser. |
| **Account** | `/cuenta` | Edit validated contact details and view the current contract, permanence end date, open request, contract history and request history. | Reads the same contract engine. |
| **Style guide** | `/diseno` | See the palette and the step-by-step design process of the hero image. | Static. |

Two Route Handlers back the data views: `GET /api/consumo` and `GET /api/facturas`. They add artificial latency, and `?fallo=1` forces an error so that loading and error states can be demonstrated.

### Suggested walkthrough

1. Press **Entrar como cliente demo**. Home shows the estimated invoice for December 2026 after 6 simulated days.
2. Open **Tarifas**. Note which tariff is cheapest for the projected consumption.
3. Open **Contratar** and switch tariff. The summary shows the effective date and cost. Confirm.
4. Go to **Contador y potencia** and press *Simular 7 días*. The request moves from *Recibida* to *En tramitación* and then *Aplicada*; Home and Tariffs update.
5. Simulate until 5 January 2027 (30 more days). The December invoice appears in **Facturas**, calculated with the contract that was in force at month end.

---

## 3. Tech stack

Versions are the ones resolved in `package-lock.json` (and `package.json` ranges); nothing is listed that the repository does not use.

### Runtime and framework

| Technology | Version | Responsibility | Concrete use in the project |
|---|---|---|---|
| **Next.js** (App Router) | 15.5.29 (`^15`) | Routing, rendering, server endpoints, middleware, build. | 11 page routes in `app/`; per-route titles via `metadata` in `layout.tsx` files with a title template; 2 Route Handlers in `app/api/`; `middleware.ts` gating pages behind the demo cookie; security headers in `next.config.mjs`; production build with type checking. Most pages are Client Components because their data comes from browser state. |
| **React** / **React DOM** | 19.3.1 (`^19`) | Component model and hooks. | Components in `components/` and pages in `app/`; custom hooks in `lib/` use `useSyncExternalStore` to subscribe to browser storage; `useMemo` caches derived series per screen. |
| **TypeScript** | 5.9.3 (`^5`) | Static typing. | `strict: true`; domain types (`Tarifa`, `Solicitud`, `Factura`, `DiaSim`, `MesSerie`, `Recomendacion`); `@/*` alias to the project root; pure logic modules are importable by Node tests. |
| **Node.js** | 22.6 or later recommended | Runs the dev server, the build and the tests. | The test script relies on `--experimental-strip-types` to run `.ts` modules directly. |

### Styling

| Technology | Version | Responsibility | Concrete use |
|---|---|---|---|
| **Tailwind CSS** | 4.3.5 (`^4`) | Utility-first styling and responsive layout. | All layout, spacing and colour in JSX class names. Brand tokens are declared in `app/globals.css` with `@theme` (`bosque`, `lima`, `niebla`, `tinta`). |
| **@tailwindcss/postcss** | 4.3.5 (`^4`) | Tailwind 4 PostCSS plugin. | Configured in `postcss.config.mjs`. |
| **Plain CSS** | n/a | What utilities do not cover. | `globals.css`: print rules for invoices, the card entrance keyframes (disabled under `prefers-reduced-motion`), the skip link and the focus ring on the dark sidebar. |

Typography uses the system font stack (`system-ui`); no web fonts are loaded.

### Data visualisation

| Technology | Version | Responsibility | Concrete use |
|---|---|---|---|
| **Recharts** | 3.11.3 (`^3`) | All charts. | Wrapped once in `components/ConsumoChart.tsx`, which takes plain arrays and a series definition. |

`ConsumoChart` is the only file importing Recharts, so every chart behaves the same way: `ResponsiveContainer`, tooltips with units, a legend when there are several series, an empty state, an accessible `aria-label`, and a collapsible data table underneath.

| Chart type | Where it is used | Data shown |
|---|---|---|
| Bar (`BarChart`) | Consumption (daily, monthly, annual views) | kWh per day; kWh per month against the same month a year earlier; year-to-date totals |
| Bar | Meter and power | Hourly kWh for the last day; daily kWh for 14 days; daily power peaks in kW |
| Bar | Tariffs | Monthly cost per tariff split into energy, power, and taxes and rental |
| Line (`LineChart`) | Home | 12-month consumption against the previous year |
| Line | Consumption | Accumulated kWh of the current month against the previous month |
| Reference line (`ReferenceLine`) | Meter and power | Contracted power drawn over the daily peaks |
| Area (`AreaChart`) | Not used by any page | Supported by the wrapper through its `tipo` prop |

The peak/flat/off-peak split is drawn with plain CSS bars, not Recharts. The chart data comes from `lib/consumo.ts` (monthly series), `lib/simulacion.ts` (hourly and daily meter), `lib/potencia.ts` (peaks) and the cost functions in `lib/calculos.ts`.

### Icons and animation

| Technology | Version | Responsibility | Concrete use |
|---|---|---|---|
| **lucide-react** | 1.87.0 (`^1.87.0`) | Icon set. | Navigation, stat cards, recommendation cards, alerts and the mobile menu button. Icons are decorative and rendered with `aria-hidden`. |
| **motion** | 12.43.0 (`^12`) | Declared animation dependency. | **Not imported by any file at the moment.** The card entrance effect was moved to a CSS keyframe (`.entrada`) so content is visible before JavaScript runs and honours `prefers-reduced-motion`. The dependency is a leftover and can be removed or reused. |

### Quality tooling

| Technology | Version | Responsibility | Concrete use |
|---|---|---|---|
| **Node.js test runner** (`node:test`, `node:assert`) | built in | Unit tests. | 17 files in `tests/`, run with `--experimental-strip-types`; no test framework dependency. |
| **ESLint** | 8.57.1 (`^8.57.0`) | Linting. | `.eslintrc.json` extends `next/core-web-vitals`; run through `npm run lint`. |
| **eslint-config-next** | `^15` | Next.js lint rules. | Core Web Vitals and React hooks rules. |
| **@types/node**, **@types/react**, **@types/react-dom** | 22.20.7, 19.3.3, 19.3.0 | Type definitions. | Used by the TypeScript compiler. |

### What the project does not use

There is **no** backend framework, database, ORM, authentication provider, global state library (Redux, Zustand, context providers), form library (React Hook Form) or schema library (Zod). Forms are native controlled inputs with hand-written validators in `lib/`. Data persistence is `localStorage` and one cookie. Environment variables are not used.

---

## 4. Architecture

Argi Energia is one Next.js application. There are no separate services. The code is organised in three layers with a one-way dependency: pages use components and hooks, hooks use domain logic, and domain logic imports nothing from React.

```mermaid
flowchart TB
  subgraph UI["Presentation: app/ and components/"]
    Pages["Pages<br/>Home, Consumption, Meter, Efficiency,<br/>Tariffs, Contracting, Invoices,<br/>Incidents, Account"]
    Comps["Reusable components<br/>ConsumoChart, StatCard, Card,<br/>TarjetaRecomendacion, Nav"]
  end

  subgraph State["Browser state: lib/use*.ts"]
    Esc["useEscenario"]
    Con["useContrato"]
    Fac["useFacturas"]
    Sim["useSimulacion"]
    Api["useApi"]
  end

  subgraph Domain["Domain logic: lib/*.ts, no React"]
    Hist["historico<br/>closed months"]
    Gen["simulacion<br/>simulated meter"]
    Ser["consumo<br/>monthly series"]
    Price["calculos, tarifas<br/>pricing and taxes"]
    Ctr["contrato<br/>requests, permanence"]
    Bill["facturacion<br/>invoices"]
    Rec["recomendaciones<br/>advice"]
  end

  Store[("localStorage<br/>and demo cookie")]
  Handlers["Route Handlers<br/>/api/consumo, /api/facturas"]
  MW["middleware.ts<br/>demo session guard"]

  Pages --> Comps
  Pages --> State
  Esc --> Sim
  Esc --> Con
  Fac --> Con
  Fac --> Sim
  Sim --> Store
  Con --> Store
  Fac --> Store
  Esc --> Ser
  Esc --> Rec
  Con --> Ctr
  Fac --> Bill
  Api --> Handlers
  Handlers --> Hist
  Handlers --> Bill
  Hist --> Ser
  Gen --> Ser
  Gen --> Bill
  Price --> Bill
  Price --> Rec
  Ctr --> Bill
  Ctr --> Rec
  Ser --> Rec
  MW -.-> Pages
```

### Folder responsibilities

```text
argi-energia/
├── app/                      Routes (Next.js App Router)
│   ├── page.tsx              Home
│   ├── consumo/              Consumption analytics
│   ├── lecturas/             Meter, readings and power requests
│   ├── eficiencia/           Recommendations and savings goal
│   ├── comparador/           Tariff comparison
│   ├── contratar/            Contracting flow (server page, client form)
│   ├── facturas/             Invoice list, detail, payment, export
│   ├── averias/              Incident reports
│   ├── cuenta/               Contact details, contract, history
│   ├── diseno/               Style guide and design process
│   ├── entrar/               Demo sign-in
│   ├── api/consumo/          GET: closed months, November daily series, period split
│   ├── api/facturas/         GET: closed historical invoices
│   ├── layout.tsx            Root layout, metadata template
│   └── globals.css           Tailwind import, brand tokens, print and focus styles
├── components/               Presentational pieces and a few screen sections
│   ├── ConsumoChart.tsx      The only Recharts wrapper
│   ├── StatCard.tsx, ui/Card.tsx, TarjetaRecomendacion.tsx
│   ├── InicioSimulado.tsx    Home sections (invoice panel, indicators, recommendations)
│   ├── FormularioContrato.tsx  Four-step contracting form
│   ├── FacturaDocumento.tsx, PagoSimulado.tsx, ResumenFactura.tsx
│   ├── Nav.tsx, Estructura.tsx   Sidebar, skip link, page frame
│   └── Glosario.tsx, Esqueleto.tsx, EstadoError.tsx
├── lib/                      Domain logic and the hooks that expose it
│   ├── historico.ts          Closed monthly consumption (single source)
│   ├── simulacion.ts         Deterministic hourly meter generator
│   ├── consumo.ts            Unified monthly series and comparisons
│   ├── calculos.ts, tarifas.ts, data.ts   Pricing, taxes, tariff catalogue
│   ├── contrato.ts           Contract requests, permanence, history
│   ├── facturacion.ts        Invoices derived from meter and contract
│   ├── recomendaciones.ts, potencia.ts, resumen.ts, eficiencia.ts
│   ├── fechas.ts             ISO-date helpers (UTC, no time-zone drift)
│   ├── contratacion.ts, perfil.ts, lecturas.ts, averias.ts, texto.ts   Validation
│   ├── pagos.ts, sesion.ts, api.ts
│   └── useEscenario.ts, useContrato.ts, useFacturas.ts, useSimulacion.ts, useApi.ts
├── tests/                    17 test files, 104 tests, one per logic module
├── middleware.ts             Demo session guard
├── next.config.mjs           Security headers, lint setting
└── public/                   brand/ (logo, hero image), diseno/ (design process images)
```

### Responsibilities by layer

| Layer | Responsibility | Rule it follows |
|---|---|---|
| `app/` | Compose screens, hold local UI state (filters, tabs, form fields), call hooks. | Does not contain pricing or date rules. |
| `components/` | Render data it receives; `ConsumoChart` is the single charting boundary. | Presentational; no business rules. |
| `lib/use*.ts` | Connect domain logic to React and the browser. | The only files that touch `localStorage`, events and `fetch`. |
| `lib/*.ts` (rest) | Pricing, dates, series, contract rules, invoices, recommendations, validation. | Pure functions, no React imports, so Node can test them directly. |
| `middleware.ts`, `app/api/` | Session guard and demo endpoints. | The only server-side code. |

### Data flow

```mermaid
sequenceDiagram
  participant U as User
  participant P as Page
  participant H as Hooks
  participant L as Domain logic
  participant S as localStorage

  U->>P: Presses "Simulate 7 days"
  P->>H: avanzar(7)
  H->>S: Save simulated days
  S-->>H: Change event
  H->>L: generarDias, serieMensual
  H->>L: contratoEn(solicitudes, date)
  H->>L: facturasSimuladas, recomendaciones
  L-->>H: Series, invoices, advice
  H-->>P: New values
  P-->>U: Home, Invoices and Tariffs update
```

Hooks publish changes through a custom browser event plus the `storage` event. Every screen subscribed to the same key re-renders from the same data, so there is no manual synchronisation between pages.

### Mock API

| Endpoint | Returns | Notes |
|---|---|---|
| `GET /api/consumo` | `{ historico, diario, franjas }`: closed months, November day by day, and the November peak/flat/off-peak split. | 500 ms delay; `?fallo=1` returns a 500. |
| `GET /api/facturas` | Closed historical invoices (January 2025 to November 2026) computed with the initial contract. | Status is **not** included; it depends on the simulated date and payments, so the client computes it. |

---

## 5. Business logic

### Entities and how they connect

```mermaid
classDiagram
  class Customer {
    name
    supply address
    CUPS
  }
  class Contract {
    tariff
    power kW
  }
  class Request {
    id
    created, effective
    from, to
    power cost, penalty
    status derived from date
  }
  class Tariff {
    price per kWh or per period
    price per kW and day
    permanence, penalty
  }
  class Meter {
    hourly readings
    cumulative reading
  }
  class MonthlySeries {
    year, month, kWh
    source closed or meter
  }
  class Invoice {
    period, days, kWh
    readings start and end
    issue and due dates
    total, status
  }
  class Recommendation {
    problem, action
    monthly saving
    period, assumptions
  }

  Customer "1" --> "1" Contract
  Contract --> Tariff
  Request ..> Contract : changes on effective date
  Meter --> MonthlySeries
  MonthlySeries --> Invoice
  Contract --> Invoice : in force at month end
  Tariff --> Invoice
  MonthlySeries --> Recommendation
  Contract --> Recommendation
  Tariff --> Recommendation
```

### Where each entity lives

| Entity | Module | Notes |
|---|---|---|
| Customer | `lib/data.ts` | Fictional holder; contact details can be edited and are stored in the browser. |
| Tariff | `lib/data.ts` | Catalogue of four tariffs (below). |
| Contract | `lib/contrato.ts` | Initial contract: 4.6 kW, *Fija estable*, from 2025-01-01. `contratoEn(requests, date)` returns the contract in force on any date by applying requests whose effective date has passed. |
| Request | `lib/contrato.ts` | Created by `crearSolicitud`, which validates it. Stored in `argi-solicitudes`. |
| Meter | `lib/simulacion.ts` | Deterministic generator; day *n* is always identical. Starts on 1 December 2026; up to 120 simulated days. |
| Monthly series | `lib/historico.ts`, `lib/consumo.ts` | Closed months (January 2025 to November 2026) followed by months built from meter days. |
| Invoice | `lib/facturacion.ts` | Never typed by hand; always derived. |
| Recommendation | `lib/recomendaciones.ts` | Derived on every render of a screen that shows it. |

### Single source of truth

`lib/historico.ts` is the only place where closed monthly consumption is written. The 12-month chart, the year-over-year comparison, the historical invoices and the previous-month comparison all read it. After 1 December 2026 the meter is the source. `serieMensual` joins both into one list, so no screen has its own copy of the numbers.

### Pricing

An invoice is built line by line, rounding each line:

```text
energy            kWh x price per kWh        (per-period prices x hourly split for the "by periods" tariff)
power             contracted kW x price per kW per day x days in the period
electricity tax   5.11 % of (energy + power)
meter rental      0.80 EUR
VAT               21 % of the sum of the lines above
```

The days in the period are real (28 to 31), so February costs less power than March. The hourly split matters only for the tariff with different prices per period.

| Tariff | Type | Energy price | Power price | Conditions |
|---|---|---|---|---|
| Fija estable | Fixed | 0.165 €/kWh | 0.100 €/kW·day | None |
| Indexada | Variable | 0.142 €/kWh average (range 0.105 to 0.185) | 0.095 €/kW·day | None |
| Por franjas | By period | Peak 0.23, flat 0.15, off-peak 0.08 €/kWh | 0.105 €/kW·day | None |
| Fija plus | Fixed | 0.130 €/kWh | 0.150 €/kW·day | 12 months permanence, 30 € penalty |

All prices are invented for the demo.

### Time-of-use periods

`franjaDe(hour, date)` follows the Spanish 2.0TD structure: **peak** 10:00 to 14:00 and 18:00 to 22:00 on weekdays, **off-peak** 00:00 to 08:00 and all weekend, **flat** otherwise. Public holidays are ignored. The monthly split (`resumenFranjas`) feeds `repartoDesdeFranjas`, which converts it into the proportions used to price the by-period tariff. The November split is fixed at 31 % / 27 % / 42 %.

### The simulated meter

Each day is generated from a seeded PRNG (`mulberry32`) so results are reproducible: a base of 9.7 kWh per day (consistent with the 290 kWh of November), +12 % at weekends, ±20 % daily variation, and a 24-hour profile with morning and evening peaks. Cumulative readings start at 18,420 kWh on 30 November. A daily **power peak** is estimated as the highest hourly consumption times a factor between 1.8 and 4.0, plus an occasional extra event (oven, water heater and washer together), because an hourly average understates the real quarter-hour peak.

### Invoices

```mermaid
flowchart LR
  A["Closed months<br/>historico.ts"] --> C["facturasHistoricas<br/>initial contract"]
  B["Meter days<br/>simulacion.ts"] --> D["facturasSimuladas<br/>contract at month end"]
  R["Requests<br/>contrato.ts"] --> D
  C --> E["Issued on day 5<br/>of the next month"]
  D --> E
  E --> F["Status from simulated date<br/>and payments"]
  F --> G["Invoices page, Home"]
```

- One invoice per month with real period dates; meter readings chain (each starts where the previous ended).
- **Issued** on the 5th of the following month and **due** 20 days later. An invoice is visible only once its issue date has passed in simulated time.
- **Status**: *Pagada* if paid, otherwise *Pendiente* until the due date and *Vencida* after it. Two historical invoices start unpaid (September overdue, November pending).
- A simulated month produces an invoice only when it is complete, using the **contract in force on its last day** and that month's actual period split. The invoice detail uses the same inputs as the stored total, and a test checks that they agree.

### Contract requests

```mermaid
stateDiagram-v2
  [*] --> Recibida: request created
  Recibida --> EnTramitacion: after 2 days
  EnTramitacion --> Aplicada: on effective date
  Aplicada --> [*]
```

The status is derived from the simulated date, not stored. Rules, all enforced by `crearSolicitud` and covered by tests:

| Rule | Value |
|---|---|
| Effective date for a tariff-only change | 2 days |
| Effective date when power changes | 7 days |
| Indicative cost of raising power | 46 € per extra kW (example value) |
| Lowering power | Free, but once every 12 months |
| Open requests | One at a time |
| Leaving a tariff with permanence early | Adds that tariff's penalty |
| No change, unknown tariff, unavailable power | Rejected with an error message |

Available powers are 2.3, 3.45, 4.6, 5.75 and 6.9 kW. Saved requests are validated when read and malformed entries are discarded.

### Recommendations

`recomendaciones()` returns a sorted list of structured items: `problem`, `action`, `monthly saving`, `period`, `assumptions` and an optional link.

| Recommendation | Triggered when | Saving is computed as |
|---|---|---|
| Power exceeded | A daily peak went above the contracted power | None (a warning) |
| Oversized power | The recommended power (highest peak plus 15 %, rounded to an available level) is below the contracted one | Difference between two full projected invoices |
| Tight power | The recommended power is above the contracted one | None |
| Cheaper tariff | Another tariff would cost at least 1 € less this month | Difference between projected invoices; mentions permanence if the cheaper tariff has it |
| Consumption rising | Daily average is at least 10 % above the previous month | Cost of the extra kWh |
| Shift peak to off-peak | Only for the by-period tariff | 1 kWh per day moved, over 30 days, with taxes |

While a request is open, the oversized-power, tight-power and cheaper-tariff recommendations are withheld; the exceeded-power warning stays, without its action link. Sorting puts warnings first, then larger savings. Projections extrapolate the current month's daily average to the full month and use the month's own hourly split.

---

## 6. UI and UX

### Brand and visual identity

| Token | Value | Use |
|---|---|---|
| `bosque` | `#0b1417` | Sidebar, primary buttons, headings on light areas |
| `lima` | `#1fcbb8` | Single accent: active navigation, highlights, progress, chart series |
| `niebla` | `#f4f7f7` | Page background |
| `tinta` | `#162023` | Body text |

The logo is an SVG; the hero is a photograph processed in a documented sequence of steps shown in the style guide. Typography is the system font stack, so there is no font loading cost.

### Hierarchy and layout

- **Home** leads with one large card (the estimated invoice, with comparison and month progress), then four secondary indicators, then recommendations and alerts, then the evolution chart, then quick links.
- Pages follow the same pattern: title, one-sentence explanation, controls, key indicators, charts, detail.
- Cards (`Card`, `StatCard`) are the main container, so spacing and elevation are consistent.

### Navigation

A sidebar on desktop and a collapsible menu on mobile, grouped as **My energy** (Home, Consumption, Meter and power, Efficiency) and **My contract** (Tariffs, Invoices, Incidents, Account). The style guide is linked from the footer. The current page is marked with `aria-current`.

### Responsive behaviour

- The sidebar becomes a top bar with a toggle below the `md` breakpoint and closes on navigation or Escape.
- Grids move from one column to two (`sm`/`md`) and to three or four (`lg`/`2xl`); the tariff cards use four columns only at `2xl` so each card keeps enough width next to the sidebar.
- Tables sit in horizontally scrollable containers; charts resize with `ResponsiveContainer`; the page content is capped at `max-w-6xl`.
- Invoices have dedicated print styles: everything except the open invoice is hidden and margins are removed so *Save as PDF* produces a clean document.

### Reusable components

| Component | Purpose |
|---|---|
| `Card`, `StatCard` | Containers and single-value indicators |
| `ConsumoChart` | Every chart, with table fallback, empty state and unit-aware tooltips |
| `TarjetaRecomendacion` | Recommendation with problem, action, saving, period, assumptions and link |
| `Glosario` | Collapsible plain-language guide to kW, kWh, tariff and periods |
| `Esqueleto`, `EstadoError` | Loading and error states with retry |
| `FacturaDocumento`, `PagoSimulado` | Invoice document and simulated payment |

### Communicating energy data

- **kWh** (energy consumed) and **kW** (power available) are never mixed: separate labels, units in every tooltip, and a glossary on the pages where both appear.
- Anything simulated is labelled as such next to the number.
- Every chart has an equivalent data table.
- Money is formatted with `Intl.NumberFormat("es-ES")`, so decimals and currency follow Spanish conventions.

### Accessibility

Skip-to-content link, one `h1` per page with a matching document title, landmarks and labelled navigation groups, `scope` on table headers, visible focus rings (turquoise on the dark sidebar), `role="status"` and `role="alert"` for form feedback, native `<dialog>` for the invoice detail, decorative icons hidden from assistive technology, and reduced-motion support.

---

## 7. Key technical decisions

| Decision | Reason |
|---|---|
| Domain logic in `lib/` without React imports | Testable with the Node runner and no DOM; the UI cannot accidentally contain pricing rules. |
| Derive invoices instead of storing them | A bill that disagrees with the meter would break the product's core promise. |
| One monthly source (`historico.ts`) | Removes duplicated numbers between charts, invoices and comparisons. |
| Contract changes as dated requests | The contract in force depends on the date, so history and past invoices stay correct. |
| `localStorage` through `useSyncExternalStore` | Gives React-correct subscriptions to external state without adding a state library. |
| Deterministic simulator with a seeded PRNG | Demos and tests are reproducible. |
| UTC-based date helpers (`fechas.ts`) | No time-zone drift when moving across month and year boundaries. |
| Hand-written validators with sanitising | Small forms do not justify a schema library; stored data is validated on read. |
| A single chart wrapper | Consistent behaviour and one place for accessibility features. |
| Lint outside the build | A style warning should not block a deployment; `npm run lint` is run separately. |
| CSS keyframes for entrance animation | Content is visible before hydration and respects reduced motion. |

---

## 8. Getting started

### Requirements

- **Node.js 22.6 or later** (required by the test script; Next.js itself supports older versions) and **npm**.
- Git.
- No database, accounts or API keys.

### Install and run

```bash
git clone https://github.com/Leandroletoile/argi-energia.git
cd argi-energia
npm install
npm run dev
```

Open <http://localhost:3000> and press **Entrar como cliente demo**.

### Configuration

The project has no environment variables, so there is nothing to configure and no `.env` file is needed.

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Development server on port 3000 |
| `npm run build` | Production build, including type checking |
| `npm start` | Serve the production build |
| `npm test` | Run all unit tests |
| `npm run lint` | Run ESLint with `next/core-web-vitals` |

### Production build

```bash
npm run build
npm start
```

### Deployment

The app builds with the default Next.js settings and needs no environment variables, so it can be imported into Vercel as is (framework preset Next.js, build command `npm run build`).

### Troubleshooting

| Symptom | Fix |
|---|---|
| Redirected to the sign-in page | The demo cookie expired (24 h); press the sign-in button again. |
| Data looks stale after changing code | Reset the demo state: clear the site's `localStorage` and cookies. |
| `npm test` fails with an unknown flag | Update Node.js to 22.6 or later. |
| Build appears to hang | Stop `node` processes, delete `.next`, and run the build again. |

---

## 9. Testing

```bash
npm test
```

The suite uses the built-in Node.js test runner and runs TypeScript modules directly through `--experimental-strip-types`. It covers the **domain logic only**: **104 tests in 17 files**. Components, pages and browser behaviour have no automated tests.

| File | Tests | What it validates |
|---|---|---|
| `calculos.test.mjs` | 7 | Cost formulas, invoice lines summing to the total, Spanish number and currency formatting, unusual-day detection |
| `tarifas.test.mjs` | 8 | Period split normalisation, average price per tariff, by-period tariff cheaper with more off-peak use, hour-by-hour cost matching the average |
| `simulacion.test.mjs` | 10 | Determinism, plausible daily consumption, consecutive dates, non-decreasing readings, 2.0TD periods, advice triggers, storage parsing |
| `consumo.test.mjs` | 9 | Joining closed months with the meter, year boundaries, year-over-year comparison, accumulated month, chained readings |
| `facturacion.test.mjs` | 10 | Issue and due dates, one invoice per month, chained readings, November total of 79.38 €, issue-date visibility, status transitions, December invoice on 5 January, contract in force at month end, breakdown matching the total |
| `contrato.test.mjs` | 9 | Effective dates, status progression, contract changing only on its date, one open request, once-a-year reduction, permanence penalty, history, malformed storage |
| `recomendaciones.test.mjs` | 7 | Required fields, ordering, oversized-power saving, no power-change or tariff advice during an open request, permanence warning, by-period advice only for that tariff, month and year changes |
| `potencia.test.mjs` | 7 | Deterministic peaks, realistic range, maximum peak, days above contracted power, recommended power and reliability |
| `resumen.test.mjs` | 6 | Current-month slicing, projection, comparison with the previous month across years, estimate with the current tariff |
| `eficiencia.test.mjs` | 4 | Savings goal, CO₂ factor, suggested consumption bounds |
| `contratacion.test.mjs` | 4 | Contracting form validation and reference format |
| `lecturas.test.mjs` | 4 | Reading validation, difference calculation, power recommendation margin, stored readings |
| `averias.test.mjs` | 4 | Incident validation, initial status, status progression, stored incidents |
| `texto.test.mjs` | 9 | Sanitising (invisible and direction characters, markup, length), name, email and phone rules, profile parsing |
| `pagos.test.mjs` | 2 | Total due, stored payments parsing |
| `sesion.test.mjs` | 2 | Demo session value, which routes need a session |
| `api.test.mjs` | 2 | Forced failure flag and artificial delay |

**Static checks.** TypeScript runs in strict mode during `next build`. `npm run lint` currently reports only warnings about `<img>` for static local images.

---

## 10. Limitations and simulated data

Argi Energia is a demonstration. It does not connect to any external service.

### Simulated

| What | How |
|---|---|
| Meter and readings | Deterministic generator from 1 December 2026; no device or distributor data |
| Closed history | Example monthly values from January 2025 to November 2026 |
| Prices and charges | Invented tariff prices, meter rental and cost per kW of raising power. Tax rates are close to those in force at the end of 2026 but are treated as examples |
| Power peaks | Estimated from hourly energy, not measured per quarter-hour |
| Payments | No money moves; the status is stored in the browser |
| Contract changes | Applied to the demo account only; timelines, permanence and penalties are illustrative |
| Incidents and manual readings | Stored in the browser; nothing is dispatched |
| Session | A cookie with a fixed value; no users or passwords |
| Customer data | Fictional name, address and CUPS |

### Differences from a real retailer

- Real power and tariff changes involve the distribution company, official fees and regulated charges, none of which is modelled.
- Public holidays are ignored in the time-of-use periods.
- Invoices have no fiscal validity and contain none of the regulatory information a real invoice requires.
- Data is per browser. There is no multi-device sync, audit trail or server-side validation.
- Estimated savings compare projected invoices under stated assumptions. They are **not** guaranteed savings.

### What production would need

An authenticated backend with a database, meter data from the distributor, a service for tariffs and regulated charges, payment and notification providers, server-side validation of every request, and automated tests for the interface.

---

## 11. Screenshots

The final captures are not included yet. The structure below is ready; add the images under `docs/screenshots/` and replace each *pending* with a Markdown image.

| View | File to add | Status |
|---|---|---|
| Home | `docs/screenshots/home.png` | pending |
| Consumption | `docs/screenshots/consumption.png` | pending |
| Meter and power request | `docs/screenshots/meter-power.png` | pending |
| Tariff comparison | `docs/screenshots/tariffs.png` | pending |
| Contracting summary | `docs/screenshots/contracting.png` | pending |
| Invoice detail | `docs/screenshots/invoice.png` | pending |
| Efficiency and recommendations | `docs/screenshots/efficiency.png` | pending |
| Mobile navigation | `docs/screenshots/mobile.png` | pending |

Live demo: **pending**. Add the deployed URL here once published.

<!--
Template for each image:
![Home](docs/screenshots/home.png)
-->

---

## 12. Credits

- Hero photograph: [cottonbro studio on Pexels](https://www.pexels.com/photo/close-up-shot-of-a-person-holding-a-smartphone-6183904/). The processing steps are documented in the app at `/diseno`.
- Icons by [Lucide](https://lucide.dev), charts by [Recharts](https://recharts.org).
