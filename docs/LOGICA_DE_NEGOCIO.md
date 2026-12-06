# Lógica de negocio

[← Volver al README](../README.md)

Este documento describe el modelo de datos, los cálculos y las reglas implementadas en `lib/`. Todos los precios, plazos e importes son **valores de ejemplo**.

## Modelo de datos

```mermaid
classDiagram
  class Cliente {
    nombre
    direccion de suministro
    CUPS
  }
  class Contrato {
    tarifa
    potencia kW
  }
  class Solicitud {
    id
    creada y efectiva
    desde y hacia
    coste de potencia
    penalizacion
    estado derivado de la fecha
  }
  class Tarifa {
    precio por kWh o por franja
    precio por kW y dia
    permanencia
    penalizacion
  }
  class Contador {
    consumo por hora
    lectura acumulada
  }
  class SerieMensual {
    anio y mes
    kWh
    origen cerrado o contador
  }
  class Factura {
    periodo y dias
    kWh
    lecturas inicial y final
    emision y vencimiento
    total y estado
  }
  class Recomendacion {
    problema y accion
    ahorro mensual
    periodo y supuestos
  }

  Cliente "1" --> "1" Contrato
  Contrato --> Tarifa
  Solicitud ..> Contrato : cambia en su fecha efectiva
  Contador --> SerieMensual
  SerieMensual --> Factura
  Contrato --> Factura : vigente al cierre del mes
  Tarifa --> Factura
  SerieMensual --> Recomendacion
  Contrato --> Recomendacion
  Tarifa --> Recomendacion
```

| Entidad | Módulo | Notas |
|---|---|---|
| Cliente | `lib/data.ts` | Titular ficticio; el contacto es editable y se guarda en el navegador. |
| Tarifa | `lib/data.ts` | Catálogo de cuatro tarifas. |
| Contrato | `lib/contrato.ts` | Contrato inicial: 4,6 kW, *Fija estable*, desde el 2025-01-01. `contratoEn(solicitudes, fecha)` devuelve el vigente en cualquier fecha aplicando las solicitudes cuya fecha efectiva ya pasó. |
| Solicitud | `lib/contrato.ts` | La crea `crearSolicitud`, que valida las reglas. Se guarda en `argi-solicitudes`. |
| Contador | `lib/simulacion.ts` | Generador determinista; el día *n* siempre es idéntico. Empieza el 1 de diciembre de 2026, hasta 120 días. |
| Serie mensual | `lib/historico.ts`, `lib/consumo.ts` | Meses cerrados seguidos de los meses construidos con días del contador. |
| Factura | `lib/facturacion.ts` | Siempre derivada. |
| Recomendación | `lib/recomendaciones.ts` | Se calcula cada vez que una pantalla la muestra. |

## Fuente única de datos

`lib/historico.ts` es el único lugar donde se escribe el consumo mensual cerrado (enero de 2025 a noviembre de 2026, más noviembre día a día con suma igual a 290 kWh). La evolución de 12 meses, la comparación con el año anterior, las facturas históricas y la comparación con el mes anterior leen de ahí. A partir del 1 de diciembre de 2026 la fuente es el contador simulado. `serieMensual` une ambos en una sola lista; ninguna pantalla guarda copias propias.

## Contador simulado

Cada día se genera con un PRNG con semilla (`mulberry32`), por lo que es reproducible:

- Base de 9,7 kWh al día, coherente con los 290 kWh de noviembre.
- +12 % en fin de semana y variación diaria de ±20 %.
- Perfil de 24 horas con picos de mañana y de tarde-noche.
- Lectura acumulada inicial de 18.420 kWh el 30 de noviembre.

**Picos de potencia.** El consumo por hora es un promedio y subestima el pico real de un cuarto de hora. Por eso el pico diario se estima como la hora de mayor consumo multiplicada por un factor entre 1,8 y 4,0, con un evento ocasional extra (horno, termo y lavadora a la vez). No es una medición.

## Franjas horarias

`franjaDe(hora, fecha)` sigue la estructura 2.0TD:

| Franja | Horario |
|---|---|
| Punta | 10:00 a 14:00 y 18:00 a 22:00, de lunes a viernes |
| Valle | 00:00 a 08:00 y todo el fin de semana |
| Llano | El resto |

Los festivos no se tienen en cuenta. `resumenFranjas` calcula cuánto se consume en cada franja y `repartoDesdeFranjas` lo convierte en proporciones, que se usan para valorar la tarifa por franjas. El reparto de noviembre es fijo: 31 % punta, 27 % llano, 42 % valle.

## Tarifas

| Tarifa | Tipo | Energía | Potencia | Condiciones |
|---|---|---|---|---|
| Fija estable | Fija | 0,165 €/kWh | 0,100 €/kW·día | Ninguna |
| Indexada | Variable | 0,142 €/kWh de media (rango 0,105 a 0,185) | 0,095 €/kW·día | Ninguna |
| Por franjas | Por franjas | Punta 0,23, llano 0,15, valle 0,08 €/kWh | 0,105 €/kW·día | Ninguna |
| Fija plus | Fija | 0,130 €/kWh | 0,150 €/kW·día | 12 meses de permanencia, 30 € de penalización |

Los precios de la tarifa por franjas se ponderan con el reparto horario del cliente (`precioMedio`); en las demás el reparto no influye.

## Cálculo de la factura

`calcularFactura` suma las líneas siguientes y redondea cada una:

```text
energía            kWh × precio por kWh      (precios por franja × reparto, en la tarifa por franjas)
potencia           kW contratados × precio por kW y día × días reales del período
impuesto eléctrico 5,11 % de (energía + potencia)
alquiler contador  0,80 €
IVA                21 % de la suma de las líneas anteriores
```

Los días son los reales del mes (28 a 31), de modo que febrero cuesta menos potencia que marzo. Ejemplo de referencia: noviembre de 2026 (290 kWh, 4,6 kW, *Fija estable*, 30 días) da **79,38 €**.

## Facturas

```mermaid
flowchart LR
  A["Meses cerrados<br/>historico.ts"] --> C["facturasHistoricas<br/>contrato inicial"]
  B["Días del contador<br/>simulacion.ts"] --> D["facturasSimuladas<br/>contrato al cierre del mes"]
  R["Solicitudes<br/>contrato.ts"] --> D
  C --> E["Emisión el día 5<br/>del mes siguiente"]
  D --> E
  E --> F["Estado según fecha<br/>simulada y pagos"]
  F --> G["Facturas, Inicio"]
```

- Una factura por mes, con fechas de período reales y lecturas encadenadas: cada una empieza donde terminó la anterior.
- **Emisión** el día 5 del mes siguiente y **vencimiento** 20 días después. Una factura solo es visible cuando su fecha de emisión ya pasó en el tiempo simulado.
- **Estado:** *Pagada* si se pagó; si no, *Pendiente* hasta el vencimiento y *Vencida* después. Dos facturas históricas parten sin pagar (septiembre vencida, noviembre pendiente).
- Un mes simulado genera factura solo cuando está completo, con el **contrato vigente el último día del mes** y su propio reparto por franjas. El desglose del documento usa los mismos datos que el total guardado, y un test comprueba que coinciden.

## Solicitudes de contrato

```mermaid
stateDiagram-v2
  [*] --> Recibida: se crea la solicitud
  Recibida --> EnTramitacion: a los 2 días
  EnTramitacion --> Aplicada: en la fecha efectiva
  Aplicada --> [*]
```

El estado se **deriva** de la fecha simulada; no se almacena. Reglas aplicadas por `crearSolicitud`:

| Regla | Valor |
|---|---|
| Fecha efectiva si solo cambia la tarifa | 2 días |
| Fecha efectiva si cambia la potencia | 7 días |
| Coste orientativo de subir potencia | 46 € por kW añadido (cifra de ejemplo) |
| Bajar potencia | Sin coste, una vez cada 12 meses |
| Solicitudes abiertas | Una a la vez |
| Salir antes de una tarifa con permanencia | Se suma la penalización de esa tarifa |
| Sin cambios, tarifa desconocida o potencia no disponible | Se rechaza con un mensaje |

Potencias disponibles: 2,3, 3,45, 4,6, 5,75 y 6,9 kW. El historial del contrato se compone del alta y de cada solicitud ya aplicada. Las solicitudes guardadas se validan al leerlas.

## Recomendaciones

`recomendaciones()` devuelve una lista ordenada de elementos con `problema`, `acción`, `ahorro mensual`, `período`, `supuestos` y un enlace opcional.

| Recomendación | Se activa cuando | Ahorro |
|---|---|---|
| Potencia superada | Un pico diario superó la potencia contratada | Ninguno (advertencia) |
| Potencia de más | La potencia recomendada (pico máximo + 15 %, ajustada a una potencia disponible) es menor que la contratada | Diferencia entre dos facturas proyectadas completas |
| Potencia justa | La recomendada es mayor que la contratada | Ninguno |
| Tarifa más barata | Otra tarifa costaría al menos 1 € menos este mes | Diferencia entre facturas proyectadas; avisa de la permanencia si la tiene |
| Consumo al alza | La media diaria supera en al menos un 10 % la del mes anterior | Coste de los kWh adicionales |
| Pasar consumo de punta a valle | Solo con la tarifa por franjas | 1 kWh diario trasladado durante 30 días, con impuestos |

Mientras hay una solicitud abierta no se ofrecen las recomendaciones de potencia de más, potencia justa ni tarifa más barata; la advertencia de potencia superada se mantiene, sin enlace de acción. El orden pone primero las advertencias y después los mayores ahorros.

**Proyección del mes.** Extrapola la media diaria del mes en curso a todos sus días y usa el reparto por franjas de ese mes. Todas las comparaciones de tarifa y potencia usan facturas completas con los impuestos de ejemplo.

## Supuestos y límites

- Todos los precios, el alquiler del contador, el coste por kW de subir la potencia, los plazos de tramitación y las penalizaciones son datos inventados para la demostración.
- Los tipos de impuesto (5,11 % y 21 %) se parecen a los vigentes a finales de 2026 pero se tratan como ejemplo y pueden cambiar.
- No se modelan festivos, cargos regulados reales, trámites con la distribuidora ni requisitos legales de una factura.
- El histórico anterior a diciembre de 2026 y todo el contador son datos simulados.
- Los ahorros son estimaciones bajo los supuestos indicados, no ahorros garantizados.
