export type Datos = { nombre: string; email: string; telefono: string; direccion: string };
export type Errores = Partial<Record<keyof Datos, string>>;

export function validarDatos(d: Datos): Errores {
  const e: Errores = {};
  if (d.nombre.trim().length < 3) e.nombre = "Escribe tu nombre completo.";
  if (!/^\S+@\S+\.\S+$/.test(d.email.trim())) e.email = "Escribe un email válido.";
  if (!/^[6-9]\d{8}$/.test(d.telefono.trim())) e.telefono = "Escribe 9 dígitos que empiecen por 6, 7, 8 o 9.";
  if (d.direccion.trim().length < 8) e.direccion = "Escribe la dirección del suministro.";
  return e;
}

export const referencia = (fecha: Date) => `SOL-${fecha.getTime().toString(36).toUpperCase()}`;
