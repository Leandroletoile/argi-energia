import { calcularFactura } from "./calculos.ts";
import type { Tarifa } from "./data";
import type { DiaSim } from "./simulacion.ts";

export const MEDIA_NOVIEMBRE = 290 / 30; // kWh al día

const redondear = (n: number) => Math.round(n * 100) / 100;

export const diasEnElMes = (fechaIso: string) => {
  const [anio, mes] = fechaIso.split("-").map(Number);
  return new Date(Date.UTC(anio, mes, 0)).getUTCDate();
};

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

export const variacionVsNoviembre = (mediaDiaria: number) => Math.round(((mediaDiaria - MEDIA_NOVIEMBRE) / MEDIA_NOVIEMBRE) * 100);

/** Factura estimada con la tarifa actual (por nombre; la primera si no aparece) y la más barata para ese consumo. */
export function estimacion(kwh: number, tarifas: Tarifa[], potencia: number, actual?: string) {
  const totales = tarifas.map((t) => calcularFactura(t, kwh, potencia).total);
  const estimado = totales[Math.max(0, tarifas.findIndex((t) => t.nombre === actual))];
  return { estimado, mejor: Math.min(...totales), ahorro: redondear(estimado - Math.min(...totales)) };
}

export const nombreMes = (fechaIso: string) =>
  new Date(`${fechaIso}T00:00:00Z`).toLocaleDateString("es-ES", { month: "long", timeZone: "UTC" });
