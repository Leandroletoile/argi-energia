import { calcularFactura } from "./calculos.ts";
import { diasDelMes, nombreDelMes } from "./fechas.ts";
import type { Tarifa } from "./data";
import { resumenFranjas } from "./simulacion.ts";
import type { Consejo, DiaSim } from "./simulacion.ts";
import { REPARTO_NOVIEMBRE, repartoDesdeFranjas } from "./tarifas.ts";
import type { Reparto } from "./tarifas.ts";
import { kwhDelMes, mediaDiariaDelMes } from "./consumo.ts";
import type { MesSerie } from "./consumo.ts";
import { mesAnterior } from "./fechas.ts";

const redondear = (n: number) => Math.round(n * 100) / 100;

export const diasEnElMes = (fechaIso: string) => diasDelMes(Number(fechaIso.slice(0, 4)), Number(fechaIso.slice(5, 7)));

/** Días simulados que pertenecen al mes del último día. */
export function diasDelMesEnCurso(dias: DiaSim[]): DiaSim[] {
  if (!dias.length) return [];
  const mes = dias[dias.length - 1].fecha.slice(0, 7);
  return dias.filter((d) => d.fecha.startsWith(mes));
}

export function proyeccionMes(dias: DiaSim[]) {
  const mes = diasDelMesEnCurso(dias);
  if (!mes.length) return { kwhAcumulado: 0, diasTranscurridos: 0, diasDelMes: 30, mediaDiaria: 0, kwhProyectado: 0 };
  const kwhAcumulado = redondear(mes.reduce((s, d) => s + d.kwh, 0));
  const diasDelMes = diasEnElMes(mes[0].fecha);
  const mediaDiaria = kwhAcumulado / mes.length;
  return { kwhAcumulado, diasTranscurridos: mes.length, diasDelMes, mediaDiaria, kwhProyectado: Math.round(mediaDiaria * diasDelMes) };
}

/** Media diaria del mes en curso frente a la del mes anterior de la serie mensual. */
export function variacionMensual(serie: MesSerie[]) {
  const actual = serie[serie.length - 1];
  const prev = mesAnterior(actual.anio, actual.mes);
  const anterior = kwhDelMes(serie, prev.anio, prev.mes);
  const mediaActual = mediaDiariaDelMes(actual);
  const mediaAnterior = mediaDiariaDelMes(anterior);
  return {
    mediaActual, mediaAnterior, mesAnterior: nombreDelMes(prev.mes),
    variacion: mediaAnterior ? Math.round(((mediaActual - mediaAnterior) / mediaAnterior) * 100) : 0,
  };
}

/** Reparto por franjas del mes en curso del contador simulado. */
export const repartoDelMes = (dias: DiaSim[]): Reparto => repartoDesdeFranjas(resumenFranjas(diasDelMesEnCurso(dias)));

/** Factura estimada con la tarifa actual (por nombre; la primera si no aparece) y la más barata para ese consumo. */
export function estimacion(kwh: number, tarifas: Tarifa[], potencia: number, actual?: string, reparto: Reparto = REPARTO_NOVIEMBRE, dias = 30) {
  const totales = tarifas.map((t) => calcularFactura(t, kwh, potencia, reparto, dias).total);
  const estimado = totales[Math.max(0, tarifas.findIndex((t) => t.nombre === actual))];
  return { estimado, mejor: Math.min(...totales), ahorro: redondear(estimado - Math.min(...totales)) };
}

export const nombreMes = (fechaIso: string) =>
  new Date(`${fechaIso}T00:00:00Z`).toLocaleDateString("es-ES", { month: "long", timeZone: "UTC" });

/** Avisa si otra tarifa saldría claramente más barata con tu consumo, tu potencia y tu reparto. */
export function consejosTarifa(kwh: number, tarifas: Tarifa[], potencia: number, actual: string, reparto: Reparto, dias = 30): Consejo[] {
  const totales = tarifas.map((t) => ({ nombre: t.nombre, total: calcularFactura(t, kwh, potencia, reparto, dias).total }));
  const mia = totales.find((t) => t.nombre === actual);
  const mejor = totales.reduce((m, t) => (t.total < m.total ? t : m), totales[0]);
  if (!mia || mejor.nombre === mia.nombre || mia.total - mejor.total < 1) {
    return [{ nivel: "ok", texto: `Con tu consumo y tu reparto horario, ${actual} es una de las tarifas más baratas para ti.` }];
  }
  return [{ nivel: "aviso", texto: `Con tu consumo y tu reparto horario, la tarifa ${mejor.nombre} te saldría unos ${redondear(mia.total - mejor.total).toLocaleString("es-ES", { style: "currency", currency: "EUR" })} más barata al mes. Compárala en el Comparador.` }];
}
