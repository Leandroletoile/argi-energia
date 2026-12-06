export const COOKIE = "argi-sesion";
export const VALOR = "demo";

export const haySesion = (valor: string | undefined) => valor === VALOR;

/** /entrar y la API simulada son siempre accesibles; el resto pide sesión. */
export const requiereSesion = (ruta: string) =>
  !(ruta === "/entrar" || ruta.startsWith("/entrar/") || ruta === "/api" || ruta.startsWith("/api/"));
