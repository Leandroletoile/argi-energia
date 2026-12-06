// Datos de demostración: ninguno es real.
import { calcularFactura } from "./calculos";
export const meses = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

const kwh2025 = [305, 281, 252, 230, 214, 222, 260, 279, 236, 244, 281, 312];
const kwh2026 = [298, 270, 246, 221, 205, 210, 248, 265, 224, 238, 290];

export const anual = meses.map((mes, i) => ({ mes, anterior: kwh2025[i], actual: kwh2026[i] as number | undefined }));
export const consumo = kwh2026.map((kwh, i) => ({ mes: meses[i], kwh })).slice(-6);

// Noviembre día a día (suma 290 kWh)
export const diario = [8,9,9,10,11,13,12,8,9,9,10,10,12,11,9,9,10,9,10,13,12,8,9,9,9,10,8,7,8,9]
  .map((kwh, i) => ({ dia: String(i + 1), kwh }));

export const franjas = [
  { nombre: "Punta", porcentaje: 31, color: "#0b1417" },
  { nombre: "Llano", porcentaje: 27, color: "#5b7b80" },
  { nombre: "Valle", porcentaje: 42, color: "#1fcbb8" },
];

// La potencia es la del contrato inicial y la de las facturas ya emitidas; el contrato vigente vive en useContrato.
export const suministro = { potencia: 4.6, proximaFactura: "5 de enero de 2027" };

export type Tarifa = { nombre: string; tipo: "Fija" | "Indexada"; precioKwh: number; precioKwDia: number; descripcion: string };
export const tarifas: Tarifa[] = [
  { nombre: "Fija estable", tipo: "Fija", precioKwh: 0.165, precioKwDia: 0.1, descripcion: "El mismo precio por kWh todo el año." },
  { nombre: "Indexada", tipo: "Indexada", precioKwh: 0.142, precioKwDia: 0.095, descripcion: "El precio sigue al mercado; aquí se usa una media supuesta." },
  { nombre: "Fija plus", tipo: "Fija", precioKwh: 0.152, precioKwDia: 0.125, descripcion: "Energía más barata a cambio de una potencia más cara." },
];

export type Estado = "Pagada" | "Pendiente" | "Vencida";
export type Factura = { id: string; mes: string; anio: number; kwh: number; potencia: number; tarifa: string; importe: number; estado: Estado };
const emitidas: Omit<Factura, "importe" | "potencia" | "tarifa">[] = [
  { id: "F-2026-11", mes: "Noviembre", anio: 2026, kwh: 290, estado: "Pendiente" },
  { id: "F-2026-10", mes: "Octubre", anio: 2026, kwh: 238, estado: "Pagada" },
  { id: "F-2026-09", mes: "Septiembre", anio: 2026, kwh: 224, estado: "Vencida" },
  { id: "F-2026-08", mes: "Agosto", anio: 2026, kwh: 265, estado: "Pagada" },
  { id: "F-2026-07", mes: "Julio", anio: 2026, kwh: 248, estado: "Pagada" },
  { id: "F-2025-12", mes: "Diciembre", anio: 2025, kwh: 312, estado: "Pagada" },
];

// Las facturas emitidas conservan la tarifa y la potencia con las que se calcularon; el importe sale de la misma fórmula que el comparador
export const facturas: Factura[] = emitidas.map((f) => ({ ...f, potencia: suministro.potencia, tarifa: tarifas[0].nombre, importe: calcularFactura(tarifas[0], f.kwh, suministro.potencia).total }));

export const titular = {
  nombre: "Ane Etxeberria (ficticia)",
  direccion: "Calle Ejemplo 12, Donostia",
  cups: "ES0000000000000000XX",
  email: "ane@example.com",
  telefono: "600000000",
};
