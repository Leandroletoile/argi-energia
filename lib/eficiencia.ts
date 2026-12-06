export const KG_CO2_POR_KWH = 0.2; // factor supuesto para la demostración

/** Objetivo de ahorro frente al mes anterior: meta en kWh, ahorro y grado de cumplimiento. */
export function objetivoAhorro(actual: number, anterior: number, porcentaje: number) {
  const meta = Math.round(anterior * (1 - porcentaje / 100));
  const ahorro = Math.round((anterior * porcentaje) / 100);
  const cumplimiento = actual > 0 ? Math.min(100, Math.round((meta / actual) * 100)) : 100;
  return { meta, ahorro, cumplimiento, cumplido: actual <= meta, exceso: Math.max(0, actual - meta) };
}

export const co2Evitado = (kwh: number) => Math.round(kwh * KG_CO2_POR_KWH * 10) / 10;

/** Consumo mensual que propone el comparador: la proyección, dentro del rango del deslizador. */
export const sugerirConsumo = (proyectado: number) => Math.min(800, Math.max(50, Math.round(proyectado / 10) * 10));
