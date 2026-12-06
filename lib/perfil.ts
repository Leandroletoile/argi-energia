import { MAX, limpiar } from "./texto.ts";

export type Perfil = { email: string; telefono: string; avisos: boolean };
export type ErroresPerfil = { email?: string; telefono?: string };

export const EMAIL = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;
export const TELEFONO = /^[6-9]\d{8}$/;

export const limpiarTelefono = (t: string) => limpiar(t, MAX.telefono).replace(/\s/g, "");

export const normalizarPerfil = (p: Perfil): Perfil => ({
  email: limpiar(p.email, MAX.email),
  telefono: limpiarTelefono(p.telefono),
  avisos: p.avisos === true,
});

export function validarPerfil(p: Perfil): ErroresPerfil {
  const e: ErroresPerfil = {};
  if (!EMAIL.test(p.email) || p.email.length > MAX.email) e.email = "Escribe un email válido.";
  if (!TELEFONO.test(p.telefono)) e.telefono = "Escribe 9 dígitos que empiecen por 6, 7, 8 o 9.";
  return e;
}

/** Lee lo guardado comprobando el tipo de cada campo; lo que no cuadra se descarta. */
export function leerPerfil(texto: string, inicial: Perfil): Perfil {
  try {
    const v: unknown = JSON.parse(texto);
    if (!v || typeof v !== "object" || Array.isArray(v)) return inicial;
    const o = v as Record<string, unknown>;
    return normalizarPerfil({
      email: typeof o.email === "string" ? o.email : inicial.email,
      telefono: typeof o.telefono === "string" ? o.telefono : inicial.telefono,
      avisos: typeof o.avisos === "boolean" ? o.avisos : inicial.avisos,
    });
  } catch { return inicial; }
}
