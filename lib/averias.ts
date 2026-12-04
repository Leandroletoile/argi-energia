export const tipos = ["Corte de luz", "Cortes intermitentes", "Problema con el contador", "Otro"] as const;
export const estados = ["Recibida", "En revisión", "Resuelta"] as const;
export type Aviso = { id: string; tipo: string; descripcion: string; fecha: string; estado: (typeof estados)[number] };

export const validarDescripcion = (texto: string) =>
  texto.trim().length < 10 ? "Describe lo que pasa en al menos 10 caracteres." : "";

export function crearAviso(tipo: string, descripcion: string, fecha: Date): Aviso {
  return { id: `AV-${fecha.getTime().toString(36).toUpperCase()}`, tipo, descripcion: descripcion.trim(), fecha: fecha.toISOString(), estado: "Recibida" };
}

export function avanzar(a: Aviso): Aviso {
  const i = estados.indexOf(a.estado);
  return { ...a, estado: estados[Math.min(i + 1, estados.length - 1)] };
}

/** Lee lo guardado; descarta datos dañados o incompletos. */
export function leerAvisos(texto: string): Aviso[] {
  try {
    const valor: unknown = JSON.parse(texto);
    if (!Array.isArray(valor)) return [];
    return valor.filter((a): a is Aviso =>
      !!a && typeof a.id === "string" && typeof a.tipo === "string" && typeof a.descripcion === "string" &&
      typeof a.fecha === "string" && estados.includes(a.estado));
  } catch {
    return [];
  }
}
