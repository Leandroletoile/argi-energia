export const MAX = { nombre: 60, email: 254, telefono: 14, direccion: 120, descripcion: 500, busqueda: 40, lectura: 12 } as const;

// Caracteres de control, de ancho cero y de cambio de dirección del texto (usados para engañar a la vista)
const INVISIBLES = new RegExp("[\\u0000-\\u0008\\u000B\\u000C\\u000E-\\u001F\\u007F\\u200B-\\u200F\\u2028\\u2029\\u202A-\\u202E\\u2060-\\u2069\\uFEFF]", "g");

/** Normaliza el texto escrito por la persona: quita invisibles, ordena espacios y corta al máximo. */
export function limpiar(texto: string, max: number, multilinea = false): string {
  let t = String(texto).normalize("NFC").replace(INVISIBLES, "");
  t = multilinea
    ? t.replace(/\r\n?/g, "\n").replace(/[ \t]+/g, " ").replace(/ ?\n ?/g, "\n").replace(/\n{3,}/g, "\n\n")
    : t.replace(/\s+/g, " ");
  return t.trim().slice(0, max);
}
