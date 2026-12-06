export type Lectura = { fecha: string; valor: number };
export const LECTURA_INICIAL: Lectura = { fecha: "2026-11-30T00:00:00.000Z", valor: 18420 };
export const potenciasDisponibles = [2.3, 3.45, 4.6, 5.75, 6.9];

export function validarLectura(texto: string, ultima: number): string {
  const t = texto.trim().replace(",", ".");
  if (t.length > 12) return "El número es demasiado largo.";
  if (!/^\d+(\.\d+)?$/.test(t)) return "Escribe solo números.";
  const v = Number(t);
  if (v < ultima) return `La lectura no puede ser menor que la anterior (${ultima} kWh).`;
  if (v - ultima > 2000) return "El consumo desde la última lectura parece demasiado alto; revisa el número.";
  return "";
}

export const consumoDesde = (ultima: number, nueva: number) => Math.round((nueva - ultima) * 100) / 100;

/** Potencia disponible más pequeña que cubre el pico estimado, con un margen del 15 %. */
export function recomendarPotencia(picoKw: number): number {
  const necesaria = picoKw * 1.15;
  return potenciasDisponibles.find((p) => p >= necesaria) ?? potenciasDisponibles[potenciasDisponibles.length - 1];
}

/** Pico estimado a partir del consumo diario más alto: supone que se concentra en 6 horas. */
export const picoDesdeDiario = (maxKwhDia: number) => Math.round((maxKwhDia / 6) * 100) / 100;

export function leerLecturas(texto: string): Lectura[] {
  try {
    const v: unknown = JSON.parse(texto);
    return Array.isArray(v) ? v.filter((l): l is Lectura => !!l && typeof l.fecha === "string" && typeof l.valor === "number") : [];
  } catch { return []; }
}

/** Autolectura: se compara con la última lectura automática del contador. */
export function validarAutolectura(texto: string, automatica: number): string {
  const t = texto.trim().replace(",", ".");
  if (t.length > 12) return "El número es demasiado largo.";
  if (!/^\d+(\.\d+)?$/.test(t)) return "Escribe solo números.";
  const v = Number(t);
  if (v < automatica) return `La lectura no puede ser menor que la última del contador (${automatica} kWh).`;
  if (v - automatica > 60) return "La diferencia con la lectura automática es demasiado grande; revisa el número.";
  return "";
}

export function compararLectura(manual: number, automatica: number) {
  const diferencia = Math.round((manual - automatica) * 100) / 100;
  return { diferencia, coincide: diferencia <= 1 };
}
