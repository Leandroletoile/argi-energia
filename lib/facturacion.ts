import { calcularFactura } from "./calculos.ts";
import { lecturasMensuales } from "./consumo.ts";
import { contratoEn } from "./contrato.ts";
import type { Solicitud } from "./contrato.ts";
import type { Tarifa } from "./data";
import { diasDelMes, iso, mesDe, mesSiguiente, nombreDelMes, sumarDias } from "./fechas.ts";
import type { MesConsumo } from "./historico.ts";
import { lecturasAcumuladas, resumenFranjas } from "./simulacion.ts";
import type { DiaSim } from "./simulacion.ts";
import { REPARTO_NOVIEMBRE, repartoDesdeFranjas } from "./tarifas.ts";
import type { Reparto } from "./tarifas.ts";

export type Estado = "Pagada" | "Pendiente" | "Vencida";

/** Factura ya calculada, sin estado: el estado depende de la fecha y de los pagos. */
export type FacturaCerrada = {
  id: string; anio: number; mes: number; kwh: number; dias: number; potencia: number; tarifa: string; importe: number;
  desde: string; hasta: string; emision: string; vencimiento: string; lecturaInicial: number; lecturaFinal: number;
  reparto: Reparto; pagadaOrigen: boolean; origen: "historico" | "contador";
};
export type Factura = Omit<FacturaCerrada, "pagadaOrigen"> & { estado: Estado; mesNombre: string };

export const DIA_EMISION = 5;
export const DIAS_PAGO = 20;
// De las facturas históricas, estas dos no constan como pagadas (una ya vencida y otra reciente)
export const SIN_PAGAR_AL_ORIGEN = ["F-2026-09", "F-2026-11"];

export const idFactura = (anio: number, mes: number) => `F-${anio}-${String(mes).padStart(2, "0")}`;

export function fechasFactura(anio: number, mes: number) {
  const sig = mesSiguiente(anio, mes);
  const emision = iso(sig.anio, sig.mes, DIA_EMISION);
  return { desde: iso(anio, mes, 1), hasta: iso(anio, mes, diasDelMes(anio, mes)), emision, vencimiento: sumarDias(emision, DIAS_PAGO) };
}

/** Facturas de los meses cerrados, con el contrato inicial y las lecturas del histórico. */
export function facturasHistoricas(historico: MesConsumo[], tarifa: Tarifa, potencia: number, lecturaFinal: number): FacturaCerrada[] {
  const lecturas = lecturasMensuales(historico, lecturaFinal);
  return historico.map((m, i) => {
    const dias = diasDelMes(m.anio, m.mes);
    const id = idFactura(m.anio, m.mes);
    return {
      id, anio: m.anio, mes: m.mes, kwh: m.kwh, dias, potencia, tarifa: tarifa.nombre,
      importe: calcularFactura(tarifa, m.kwh, potencia, REPARTO_NOVIEMBRE, dias).total,
      ...fechasFactura(m.anio, m.mes), lecturaInicial: lecturas[i].inicial, lecturaFinal: lecturas[i].final,
      reparto: REPARTO_NOVIEMBRE, pagadaOrigen: !SIN_PAGAR_AL_ORIGEN.includes(id), origen: "historico" as const,
    };
  });
}

/** Facturas de los meses que el contador simulado ya ha completado, con el contrato vigente al cierre de cada mes. */
export function facturasSimuladas(dias: DiaSim[], tarifas: Tarifa[], solicitudes: Solicitud[], lecturaBase: number): FacturaCerrada[] {
  const lecturas = lecturasAcumuladas(dias, lecturaBase);
  const meses: { anio: number; mes: number; indices: number[] }[] = [];
  dias.forEach((d, i) => {
    const { anio, mes } = mesDe(d.fecha);
    const ultimo = meses[meses.length - 1];
    if (ultimo && ultimo.anio === anio && ultimo.mes === mes) ultimo.indices.push(i);
    else meses.push({ anio, mes, indices: [i] });
  });
  const facturas: FacturaCerrada[] = [];
  for (const m of meses) {
    const n = diasDelMes(m.anio, m.mes);
    if (m.indices.length < n) continue; // mes todavía en curso
    const fechas = fechasFactura(m.anio, m.mes);
    const contrato = contratoEn(solicitudes, fechas.hasta);
    const tarifa = tarifas.find((t) => t.nombre === contrato.tarifa) ?? tarifas[0];
    const delMes = m.indices.map((i) => dias[i]);
    const reparto = repartoDesdeFranjas(resumenFranjas(delMes));
    const kwh = Math.round(delMes.reduce((s, d) => s + d.kwh, 0) * 100) / 100;
    const primero = m.indices[0];
    const ultimo = m.indices[m.indices.length - 1];
    facturas.push({
      id: idFactura(m.anio, m.mes), anio: m.anio, mes: m.mes, kwh, dias: n, potencia: contrato.potencia, tarifa: tarifa.nombre,
      importe: calcularFactura(tarifa, kwh, contrato.potencia, reparto, n).total,
      ...fechas, lecturaInicial: primero === 0 ? lecturaBase : lecturas[primero - 1].valor, lecturaFinal: lecturas[ultimo].valor,
      reparto, pagadaOrigen: false, origen: "contador",
    });
  }
  return facturas;
}

export function estadoFactura(f: FacturaCerrada, hoy: string, pagadas: string[]): Estado {
  if (f.pagadaOrigen || pagadas.includes(f.id)) return "Pagada";
  return hoy > f.vencimiento ? "Vencida" : "Pendiente";
}

/** Las facturas ya emitidas en la fecha indicada, con su estado, de la más reciente a la más antigua. */
export function facturasEmitidas(cerradas: FacturaCerrada[], hoy: string, pagadas: string[]): Factura[] {
  return cerradas
    .filter((f) => f.emision <= hoy)
    .map((f) => {
      const { pagadaOrigen: _omitido, ...resto } = f;
      return { ...resto, estado: estadoFactura(f, hoy, pagadas), mesNombre: nombreDelMes(f.mes).replace(/^./, (c) => c.toUpperCase()) };
    })
    .sort((a, b) => b.anio * 100 + b.mes - (a.anio * 100 + a.mes));
}

/** Próxima fecha de emisión de facturas (el 5 de cada mes) después de la fecha indicada. */
export function proximaEmision(hoy: string): string {
  const { anio, mes, dia } = mesDe(hoy);
  if (dia < DIA_EMISION) return iso(anio, mes, DIA_EMISION);
  const s = mesSiguiente(anio, mes);
  return iso(s.anio, s.mes, DIA_EMISION);
}
