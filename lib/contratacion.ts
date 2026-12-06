import { EMAIL, limpiarTelefono, TELEFONO } from "./perfil.ts";
import { MAX, limpiar } from "./texto.ts";

export type Datos = { nombre: string; email: string; telefono: string; direccion: string };
export type Errores = Partial<Record<keyof Datos, string>>;

const NOMBRE = /^\p{L}[\p{L} .'’-]{2,}$/u;
const DIRECCION = /^[\p{L}\p{N} .,'’ºª°/#-]{8,}$/u;

export const normalizarDatos = (d: Datos): Datos => ({
  nombre: limpiar(d.nombre, MAX.nombre),
  email: limpiar(d.email, MAX.email),
  telefono: limpiarTelefono(d.telefono),
  direccion: limpiar(d.direccion, MAX.direccion),
});

export function validarDatos(entrada: Datos): Errores {
  const d = normalizarDatos(entrada);
  const e: Errores = {};
  if (!NOMBRE.test(d.nombre)) e.nombre = "Escribe tu nombre completo, solo con letras.";
  if (!EMAIL.test(d.email)) e.email = "Escribe un email válido.";
  if (!TELEFONO.test(d.telefono)) e.telefono = "Escribe 9 dígitos que empiecen por 6, 7, 8 o 9.";
  if (!DIRECCION.test(d.direccion)) e.direccion = "Escribe la dirección del suministro, con letras, números y , . - / #.";
  return e;
}

export const referencia = (fecha: Date) => `SOL-${fecha.getTime().toString(36).toUpperCase()}`;
