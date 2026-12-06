// Fechas en formato ISO (AAAA-MM-DD), siempre en UTC, para que no dependan de la zona horaria.
const DIA_MS = 86_400_000;
const NOMBRES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

const pad = (n: number) => String(n).padStart(2, "0");
export const iso = (anio: number, mes: number, dia: number) => `${anio}-${pad(mes)}-${pad(dia)}`;
const aTiempo = (f: string) => Date.parse(`${f}T00:00:00Z`);

export const sumarDias = (f: string, n: number) => new Date(aTiempo(f) + n * DIA_MS).toISOString().slice(0, 10);
export const diasEntre = (desde: string, hasta: string) => Math.round((aTiempo(hasta) - aTiempo(desde)) / DIA_MS);
export const diasDelMes = (anio: number, mes: number) => new Date(Date.UTC(anio, mes, 0)).getUTCDate();
export const nombreDelMes = (mes: number) => NOMBRES[mes - 1];
export const mesDe = (f: string) => ({ anio: Number(f.slice(0, 4)), mes: Number(f.slice(5, 7)), dia: Number(f.slice(8, 10)) });
export const mesAnterior = (anio: number, mes: number) => (mes === 1 ? { anio: anio - 1, mes: 12 } : { anio, mes: mes - 1 });
export const mesSiguiente = (anio: number, mes: number) => (mes === 12 ? { anio: anio + 1, mes: 1 } : { anio, mes: mes + 1 });

/** 5 de diciembre de 2026 */
export function fechaLarga(f: string) {
  const { anio, mes, dia } = mesDe(f);
  return `${dia} de ${NOMBRES[mes - 1]} de ${anio}`;
}

/** 5 dic */
export function fechaCortaMes(f: string) {
  const { mes, dia } = mesDe(f);
  return `${dia} ${NOMBRES[mes - 1].slice(0, 3)}`;
}

/** Del 1 al 6 de diciembre de 2026 (o entre dos meses si hace falta) */
export function periodoTexto(desde: string, hasta: string) {
  const a = mesDe(desde);
  const b = mesDe(hasta);
  if (a.anio === b.anio && a.mes === b.mes) return a.dia === b.dia ? fechaLarga(hasta) : `${a.dia} al ${b.dia} de ${NOMBRES[b.mes - 1]} de ${b.anio}`;
  return `${a.dia} de ${NOMBRES[a.mes - 1]} al ${fechaLarga(hasta)}`;
}
