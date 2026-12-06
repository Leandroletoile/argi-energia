// Consumo mensual cerrado, hasta noviembre de 2026. Datos de demostración: es la única fuente
// de la que salen la evolución, la comparación anual y las facturas ya emitidas.
export type MesConsumo = { anio: number; mes: number; kwh: number };

const kwh2025 = [305, 281, 252, 230, 214, 222, 260, 279, 236, 244, 281, 312];
const kwh2026 = [298, 270, 246, 221, 205, 210, 248, 265, 224, 238, 290];

export const historico: MesConsumo[] = [
  ...kwh2025.map((kwh, i) => ({ anio: 2025, mes: i + 1, kwh })),
  ...kwh2026.map((kwh, i) => ({ anio: 2026, mes: i + 1, kwh })),
];

// Noviembre de 2026 día a día; suma lo mismo que el mes cerrado (290 kWh)
export const diarioNoviembre = [8, 9, 9, 10, 11, 13, 12, 8, 9, 9, 10, 10, 12, 11, 9, 9, 10, 9, 10, 13, 12, 8, 9, 9, 9, 10, 8, 7, 8, 9];
