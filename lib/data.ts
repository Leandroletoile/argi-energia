// Datos de demostración: ninguno es real.
import { diarioNoviembre, historico } from "./historico.ts";
import { REPARTO_NOVIEMBRE } from "./tarifas.ts";

export const meses = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
export { historico };

export const diario = diarioNoviembre.map((kwh, i) => ({ dia: String(i + 1), kwh }));

// El reparto de noviembre sale de una sola constante
export const franjas = [
  { nombre: "Punta", porcentaje: Math.round(REPARTO_NOVIEMBRE.punta * 100), color: "#0b1417" },
  { nombre: "Llano", porcentaje: Math.round(REPARTO_NOVIEMBRE.llano * 100), color: "#5b7b80" },
  { nombre: "Valle", porcentaje: Math.round(REPARTO_NOVIEMBRE.valle * 100), color: "#1fcbb8" },
];

// Contrato inicial: la potencia y la tarifa con las que empezó el cliente (el vigente vive en useContrato)
export const suministro = { potencia: 4.6, tarifa: "Fija estable", alta: "2025-01-01" };

// precioKwh es el precio fijo, o la referencia en las que varían; franjas, si existe, manda sobre él
export type Tarifa = {
  nombre: string;
  tipo: "Fija" | "Variable" | "Por franjas";
  precioKwh: number;
  franjas?: { punta: number; llano: number; valle: number };
  rango?: { min: number; max: number };
  precioKwDia: number;
  permanenciaMeses: number;
  penalizacion: number;
  descripcion: string;
  idealSi: string;
};
export const tarifas: Tarifa[] = [
  { nombre: "Fija estable", tipo: "Fija", precioKwh: 0.165, precioKwDia: 0.1, permanenciaMeses: 0, penalizacion: 0,
    descripcion: "El mismo precio por kWh todo el año, sin sorpresas.",
    idealSi: "quieres pagar siempre lo mismo por kWh y olvidarte de los cambios." },
  { nombre: "Indexada", tipo: "Variable", precioKwh: 0.142, rango: { min: 0.105, max: 0.185 }, precioKwDia: 0.095, permanenciaMeses: 0, penalizacion: 0,
    descripcion: "El precio sigue al mercado y cambia cada mes; aquí se usa una media supuesta.",
    idealSi: "aceptas que el precio varíe a cambio de pagar menos de media." },
  { nombre: "Por franjas", tipo: "Por franjas", precioKwh: 0.145, franjas: { punta: 0.23, llano: 0.15, valle: 0.08 }, precioKwDia: 0.105, permanenciaMeses: 0, penalizacion: 0,
    descripcion: "El kWh es caro en punta y muy barato en valle: pagas según cuándo consumes.",
    idealSi: "concentras tu consumo de noche o en fin de semana (franja valle)." },
  { nombre: "Fija plus", tipo: "Fija", precioKwh: 0.13, precioKwDia: 0.15, permanenciaMeses: 12, penalizacion: 30,
    descripcion: "Energía más barata a cambio de una potencia más cara y 12 meses de permanencia.",
    idealSi: "consumes bastante y tienes una potencia contratada baja." },
];

export const titular = {
  nombre: "Ane Etxeberria (ficticia)",
  direccion: "Calle Ejemplo 12, Donostia",
  cups: "ES0000000000000000XX",
  email: "ane@example.com",
  telefono: "600000000",
};
