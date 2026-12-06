import { MAX, limpiar } from "./texto.ts";

export const tipos = ["Corte de luz", "Cortes intermitentes", "Problema con el contador", "Otro"] as const;
export const estados = ["Recibida", "En revisión", "Resuelta"] as const;
export type Aviso = { id: string; tipo: string; descripcion: string; fecha: string; estado: (typeof estados)[number] };

export function validarDescripcion(texto: string) {
  const t = limpiar(texto, 100000, true);
  if (t.length < 10) return "Describe lo que pasa en al menos 10 caracteres.";
  if (t.length > MAX.descripcion) return `Máximo ${MAX.descripcion} caracteres.`;
  return "";
}

export function crearAviso(tipo: string, descripcion: string, fecha: Date): Aviso {
  const tipoValido = (tipos as readonly string[]).includes(tipo) ? tipo : "Otro";
  return { id: `AV-${fecha.getTime().toString(36).toUpperCase()}`, tipo: tipoValido, descripcion: limpiar(descripcion, MAX.descripcion, true), fecha: fecha.toISOString(), estado: "Recibida" };
}

export function avanzar(a: Aviso): Aviso {
  const i = estados.indexOf(a.estado);
  return { ...a, estado: estados[Math.min(i + 1, estados.length - 1)] };
}

/** Lee lo guardado; descarta datos dañados o incompletos y recorta el texto. */
export function leerAvisos(texto: string): Aviso[] {
  try {
    const valor: unknown = JSON.parse(texto);
    if (!Array.isArray(valor)) return [];
    return valor
      .filter((a): a is Aviso =>
        !!a && typeof a.id === "string" && typeof a.tipo === "string" && typeof a.descripcion === "string" &&
        typeof a.fecha === "string" && !Number.isNaN(Date.parse(a.fecha)) && estados.includes(a.estado))
      .map((a) => ({ ...a, id: limpiar(a.id, 30), tipo: (tipos as readonly string[]).includes(a.tipo) ? a.tipo : "Otro", descripcion: limpiar(a.descripcion, MAX.descripcion, true) }));
  } catch {
    return [];
  }
}
