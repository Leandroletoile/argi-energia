import { test } from "node:test";
import assert from "node:assert/strict";
import { estadoFactura, facturasEmitidas, facturasHistoricas, facturasSimuladas, fechasFactura, proximaEmision } from "../lib/facturacion.ts";
import { calcularFactura } from "../lib/calculos.ts";
import { historico } from "../lib/historico.ts";
import { generarDias, fechaSimulada } from "../lib/simulacion.ts";
import { crearSolicitud } from "../lib/contrato.ts";

const fija = { nombre: "Fija estable", tipo: "Fija", precioKwh: 0.165, precioKwDia: 0.1, permanenciaMeses: 0, penalizacion: 0, descripcion: "", idealSi: "" };
const indexada = { ...fija, nombre: "Indexada", tipo: "Variable", precioKwh: 0.142, precioKwDia: 0.095 };
const cond = [fija, indexada].map((t) => ({ nombre: t.nombre, permanenciaMeses: 0, penalizacion: 0 }));

test("fechas de factura: período del mes, emisión el 5 y vencimiento a 20 días", () => {
  assert.deepEqual(fechasFactura(2026, 11), { desde: "2026-11-01", hasta: "2026-11-30", emision: "2026-12-05", vencimiento: "2026-12-25" });
  assert.deepEqual(fechasFactura(2026, 12), { desde: "2026-12-01", hasta: "2026-12-31", emision: "2027-01-05", vencimiento: "2027-01-25" });
});

test("hay una factura por cada mes del histórico, con lecturas encadenadas", () => {
  const h = facturasHistoricas(historico, fija, 4.6, 18420);
  assert.equal(h.length, historico.length);
  const nov = h.find((f) => f.id === "F-2026-11");
  assert.equal(nov.kwh, 290);
  assert.equal(nov.lecturaFinal - nov.lecturaInicial, 290);
  assert.equal(nov.lecturaFinal, 18420);
  assert.equal(nov.importe, calcularFactura(fija, 290, 4.6).total);
  for (let i = 1; i < h.length; i++) assert.equal(h[i].lecturaInicial, h[i - 1].lecturaFinal);
});

test("noviembre sigue valiendo 79,38 euros", () => {
  assert.equal(facturasHistoricas(historico, fija, 4.6, 18420).at(-1).importe, 79.38);
});

test("las facturas emitidas dependen de la fecha simulada y del estado", () => {
  const h = facturasHistoricas(historico, fija, 4.6, 18420);
  const el4 = facturasEmitidas(h, "2026-12-04", []);
  assert.equal(el4[0].id, "F-2026-10");
  const el6 = facturasEmitidas(h, fechaSimulada(6), []);
  assert.equal(el6[0].id, "F-2026-11");
  assert.equal(el6[0].estado, "Pendiente");
  assert.equal(el6.find((f) => f.id === "F-2026-09").estado, "Vencida");
  assert.equal(el6.find((f) => f.id === "F-2026-10").estado, "Pagada");
  assert.equal(facturasEmitidas(h, "2026-12-26", [])[0].estado, "Vencida");
  assert.equal(facturasEmitidas(h, "2026-12-26", ["F-2026-11", "F-2026-09"]).slice(0, 3).every((f) => f.estado === "Pagada" || f.id === "F-2026-12"), true);
});

test("estadoFactura respeta la fecha de vencimiento", () => {
  const f = { pagadaOrigen: false, id: "X", vencimiento: "2026-12-25" };
  assert.equal(estadoFactura(f, "2026-12-25", []), "Pendiente");
  assert.equal(estadoFactura(f, "2026-12-26", []), "Vencida");
  assert.equal(estadoFactura(f, "2026-12-26", ["X"]), "Pagada");
});

test("al completar diciembre se emite su factura el 5 de enero", () => {
  const dias = generarDias(36);
  const s = facturasSimuladas(dias, [fija, indexada], [], 18420);
  assert.equal(s.length, 1);
  assert.equal(s[0].id, "F-2026-12");
  assert.equal(s[0].dias, 31);
  assert.equal(s[0].lecturaInicial, 18420);
  assert.ok(Math.abs(s[0].lecturaFinal - 18420 - s[0].kwh) < 0.05);
  assert.equal(facturasEmitidas(s, "2027-01-04", []).length, 0);
  assert.equal(facturasEmitidas(s, "2027-01-05", [])[0].id, "F-2026-12");
});

test("no hay factura de un mes que aún no ha terminado", () => {
  assert.equal(facturasSimuladas(generarDias(30), [fija], [], 18420).length, 0);
});

test("la factura simulada usa el contrato vigente al cierre del mes", () => {
  const dias = generarDias(70);
  const r = crearSolicitud({ solicitudes: [], hoy: "2026-12-10", destino: { tarifa: "Indexada", potencia: 5.75 }, condiciones: cond });
  const s = facturasSimuladas(dias, [fija, indexada], [r.solicitud], 18420);
  assert.deepEqual(s.map((f) => [f.id, f.tarifa, f.potencia]), [["F-2026-12", "Indexada", 5.75], ["F-2027-01", "Indexada", 5.75]]);
  assert.equal(s[1].lecturaInicial, s[0].lecturaFinal);
});

test("el desglose de cada factura cuadra con su importe", () => {
  const todas = [...facturasHistoricas(historico, fija, 4.6, 18420), ...facturasSimuladas(generarDias(70), [fija, indexada], [], 18420)];
  for (const f of todas) {
    const t = f.tarifa === "Fija estable" ? fija : indexada;
    assert.equal(calcularFactura(t, f.kwh, f.potencia, f.reparto, f.dias).total, f.importe, f.id);
  }
});

test("proximaEmision", () => {
  assert.equal(proximaEmision("2026-12-06"), "2027-01-05");
  assert.equal(proximaEmision("2026-12-04"), "2026-12-05");
  assert.equal(proximaEmision("2026-12-05"), "2027-01-05");
});
