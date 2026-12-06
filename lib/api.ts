/** Pausa que imita la latencia de un servidor real. */
export const retardo = (ms = 500) => new Promise<void>((r) => setTimeout(r, ms));

/** Con ?fallo=1 la API simulada responde con error, para poder mostrar ese estado. */
export function debeFallar(url: string): boolean {
  try { return new URL(url, "http://local").searchParams.get("fallo") === "1"; } catch { return false; }
}
