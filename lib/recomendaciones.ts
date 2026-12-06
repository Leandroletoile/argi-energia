import { IMPUESTO_ELECTRICO, IVA, calcularFactura } from "./calculos.ts";
import { nombreDelMes } from "./fechas.ts";
import type { Tarifa } from "./data";
import { diasSobrePotencia, recomendacionPotencia } from "./potencia.ts";
import { diasDelMesEnCurso, proyeccionMes, repartoDelMes, variacionMensual } from "./resumen.ts";
import type { MesSerie } from "./consumo.ts";
import { fechaCorta, horaPunta, resumenFranjas } from "./simulacion.ts";
import type { DiaSim } from "./simulacion.ts";
import { ahorroPorKwhMovido } from "./tarifas.ts";

export type Recomendacion = {
  id: string;
  nivel: "alerta" | "aviso" | "ok";
  titulo: string;
  problema: string;
  accion: string;
  ahorroMensual: number | null; // € al mes, con impuestos de ejemplo
  periodo: string;
  supuestos: string;
  enlace?: { href: string; texto: string };
};

const redondear = (n: number) => Math.round(n * 100) / 100;
const eur = (n: number) => n.toLocaleString("es-ES", { style: "currency", currency: "EUR" });
const kw = (n: number) => n.toLocaleString("es-ES");
const ORDEN = { alerta: 0, aviso: 1, ok: 2 } as const;

type Entrada = {
  dias: DiaSim[];
  serie: MesSerie[];
  tarifas: Tarifa[];
  contrato: { potencia: number; tarifa: string };
  cambioEnCurso: boolean;
};

/** Recomendaciones ordenadas por prioridad: qué pasa, qué hacer, cuánto se ahorra y con qué supuestos. */
export function recomendaciones({ dias, serie, tarifas, contrato, cambioEnCurso }: Entrada): Recomendacion[] {
  if (!dias.length) return [];
  const lista: Recomendacion[] = [];
  const mesDias = diasDelMesEnCurso(dias);
  const p = proyeccionMes(dias);
  const reparto = repartoDelMes(dias);
  const tarifa = tarifas.find((t) => t.nombre === contrato.tarifa) ?? tarifas[0];
  const mesActual = serie[serie.length - 1];
  const periodo = `${fechaCorta(mesDias[0].fecha)} a ${fechaCorta(mesDias[mesDias.length - 1].fecha)}`;
  const factura = (t: Tarifa, potencia: number) => calcularFactura(t, p.kwhProyectado, potencia, reparto, p.diasDelMes).total;

  // 1. Potencia: superada, sobrante o justa
  const sobre = diasSobrePotencia(mesDias, contrato.potencia);
  const rec = recomendacionPotencia(mesDias);
  if (sobre.length) {
    const ultimo = sobre[sobre.length - 1];
    lista.push({
      id: "potencia-superada", nivel: "alerta", titulo: "Superas tu potencia contratada",
      problema: `${sobre.length} ${sobre.length === 1 ? "día" : "días"} con un pico por encima de ${kw(contrato.potencia)} kW; el último, el ${fechaCorta(ultimo.fecha)}, llegó a ${kw(ultimo.kw)} kW.`,
      accion: `Pide subir a ${kw(Math.max(rec.recomendada, contrato.potencia))} kW o evita encender a la vez horno, termo y lavadora.`,
      ahorroMensual: null, periodo,
      supuestos: "El pico se estima a partir del consumo por hora. En un contador real, el limitador podría cortar la luz.",
      enlace: cambioEnCurso ? undefined : { href: "/lecturas#potencia", texto: "Revisar mi potencia" },
    });
  } else if (rec.recomendada < contrato.potencia && !cambioEnCurso) {
    const ahorro = redondear(factura(tarifa, contrato.potencia) - factura(tarifa, rec.recomendada));
    lista.push({
      id: "potencia-sobrante", nivel: "aviso", titulo: "Pagas más potencia de la que usas",
      problema: `Tu pico más alto es de ${kw(rec.picoKw)} kW y tienes contratados ${kw(contrato.potencia)} kW.`,
      accion: `Pide bajar a ${kw(rec.recomendada)} kW. Solo se puede bajar una vez cada 12 meses.`,
      ahorroMensual: ahorro, periodo,
      supuestos: rec.fiable ? "Pico estimado a partir de tu consumo por hora, con impuestos de ejemplo." : "Pocos días de datos: estimación provisional, con impuestos de ejemplo.",
      enlace: { href: "/lecturas#potencia", texto: "Solicitar cambio de potencia" },
    });
  } else if (rec.recomendada > contrato.potencia && !cambioEnCurso) {
    lista.push({
      id: "potencia-justa", nivel: "aviso", titulo: "Tu potencia se queda justa",
      problema: `Tu pico más alto (${kw(rec.picoKw)} kW) roza los ${kw(contrato.potencia)} kW contratados.`,
      accion: `Considera subir a ${kw(rec.recomendada)} kW para no quedarte corto.`,
      ahorroMensual: null, periodo, supuestos: "Pico estimado a partir de tu consumo por hora.",
      enlace: { href: "/lecturas#potencia", texto: "Solicitar cambio de potencia" },
    });
  }

  // 2. Tarifa más barata para este consumo, esta potencia y este reparto horario
  const totales = tarifas.map((t) => ({ t, total: factura(t, contrato.potencia) }));
  const mia = totales.find((x) => x.t.nombre === tarifa.nombre)!;
  const mejor = totales.reduce((m, x) => (x.total < m.total ? x : m), totales[0]);
  if (mejor.t.nombre !== tarifa.nombre && mia.total - mejor.total >= 1 && !cambioEnCurso) {
    const perm = mejor.t.permanenciaMeses
      ? ` Esa tarifa tiene ${mejor.t.permanenciaMeses} meses de permanencia y ${eur(mejor.t.penalizacion)} de penalización por salir antes.` : "";
    lista.push({
      id: "tarifa-mejor", nivel: "aviso", titulo: `Con ${mejor.t.nombre} pagarías menos`,
      problema: `Con tu consumo proyectado (${Math.round(p.kwhProyectado)} kWh), tu potencia y tu reparto horario, ${tarifa.nombre} te saldría en ${eur(mia.total)} y ${mejor.t.nombre} en ${eur(mejor.total)}.`,
      accion: `Cambia a ${mejor.t.nombre} desde Contratar. Se aplicaría en 2 días.${perm}`,
      ahorroMensual: redondear(mia.total - mejor.total), periodo,
      supuestos: `Proyección de ${nombreDelMes(Number(mesDias[0].fecha.slice(5, 7)))} con ${mesDias.length} ${mesDias.length === 1 ? "día" : "días"} simulados, precios e impuestos de ejemplo.`,
      enlace: { href: "/contratar", texto: "Cambiar de tarifa" },
    });
  }

  // 3. Consumo diario frente al mes anterior
  const v = variacionMensual(serie);
  if (mesActual && v.variacion >= 10) {
    const f = resumenFranjas(mesDias).reduce((m, x) => (x.kwh > m.kwh ? x : m));
    const extraKwh = Math.round((v.mediaActual - v.mediaAnterior) * p.diasDelMes);
    const extra = redondear(factura(tarifa, contrato.potencia) - calcularFactura(tarifa, Math.max(0, p.kwhProyectado - extraKwh), contrato.potencia, reparto, p.diasDelMes).total);
    lista.push({
      id: "consumo-sube", nivel: "aviso", titulo: "Consumes más que el mes pasado",
      problema: `Tu media diaria es un ${v.variacion} % mayor que en ${v.mesAnterior}. Tu franja con más consumo es ${f.nombre.toLowerCase()} (${f.porcentaje} %), sobre todo a las ${String(horaPunta(mesDias)).padStart(2, "0")}:00.`,
      accion: "Revisa calefacción, termo y equipos en espera en esa franja.",
      ahorroMensual: extra > 0 ? extra : null, periodo,
      supuestos: `Si volvieras a la media diaria de ${v.mesAnterior}; los días de este mes son simulados.`,
      enlace: { href: "/consumo", texto: "Ver mi consumo" },
    });
  }

  // 4. Mover consumo de punta a valle, solo si la tarifa distingue franjas
  const porKwh = ahorroPorKwhMovido(tarifa);
  if (porKwh > 0) {
    lista.push({
      id: "punta-valle", nivel: "aviso", titulo: "Mueve consumo de punta a valle",
      problema: `Con ${tarifa.nombre}, un kWh en punta cuesta ${porKwh.toLocaleString("es-ES")} € más que en valle.`,
      accion: "Programa lavadora, lavavajillas o carga del coche entre las 0 y las 8 h o en fin de semana.",
      ahorroMensual: redondear(porKwh * 30 * (1 + IMPUESTO_ELECTRICO) * (1 + IVA)), periodo,
      supuestos: "Mover 1 kWh al día de punta a valle durante 30 días, con impuestos de ejemplo.",
      enlace: { href: "/lecturas", texto: "Ver mi contador" },
    });
  }

  if (!lista.length) {
    lista.push({
      id: "todo-bien", nivel: "ok", titulo: "Tu contrato encaja con tu consumo",
      problema: `Con ${tarifa.nombre} y ${kw(contrato.potencia)} kW no detectamos un cambio que compense.`,
      accion: "No hace falta hacer nada. Revisaremos tus datos cada día simulado.",
      ahorroMensual: null, periodo, supuestos: "Consumo y precios simulados, con impuestos de ejemplo.",
    });
  }
  return lista.sort((a, b) => ORDEN[a.nivel] - ORDEN[b.nivel] || (b.ahorroMensual ?? 0) - (a.ahorroMensual ?? 0));
}
