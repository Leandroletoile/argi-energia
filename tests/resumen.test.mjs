import { test } from "node:test";
import assert from "node:assert/strict";
import { diasDelMesEnCurso, diasEnElMes, estimacion, proyeccionMes, variacionMensual } from "../lib/resumen.ts";
import { serieMensual } from "../lib/consumo.ts";
import { historico } from "../lib/historico.ts";
import { generarDias } from "../lib/simulacion.ts";

const tarifas = [
  { nombre: "A", tipo: "Fija", precioKwh: 0.165, precioKwDia: 0.1, descripcion: "" },
  { nombre: "B", tipo: "Indexada", precioKwh: 0.142, precioKwDia: 0.095, descripcion: "" },
];

test("diasEnElMes", () => {
  assert.equal(diasEnElMes("2026-12-10"), 31);
  assert.equal(diasEnElMes("2027-02-01"), 28);
  assert.equal(diasEnElMes("2028-02-01"), 29);
  assert.equal(diasEnElMes("2026-11-30"), 30);
});

test("diasDelMesEnCurso separa el último mes", () => {
  assert.equal(diasDelMesEnCurso(generarDias(6)).length, 6);
  const m = diasDelMesEnCurso(generarDias(35));
  assert.equal(m.length, 4);
  assert.ok(m.every((d) => d.fecha.startsWith("2027-01")));
  assert.deepEqual(diasDelMesEnCurso([]), []);
});

test("proyeccionMes extrapola el consumo al mes completo", () => {
  const p = proyeccionMes(generarDias(10));
  assert.equal(p.diasTranscurridos, 10);
  assert.equal(p.diasDelMes, 31);
  assert.ok(Math.abs(p.kwhProyectado - Math.round((p.kwhAcumulado / 10) * 31)) <= 1);
  assert.ok(p.kwhProyectado > 200 && p.kwhProyectado < 450);
  assert.equal(proyeccionMes([]).kwhProyectado, 0);
});

test("variacionMensual compara la media diaria con la del mes anterior, también al cambiar de año", () => {
  const v = variacionMensual(serieMensual(historico, generarDias(6)));
  assert.equal(v.mesAnterior, "noviembre");
  assert.ok(Math.abs(v.mediaAnterior - 290 / 30) < 1e-9);
  assert.equal(v.variacion, Math.round(((v.mediaActual - v.mediaAnterior) / v.mediaAnterior) * 100));
  const e = variacionMensual(serieMensual(historico, generarDias(36)));
  assert.equal(e.mesAnterior, "diciembre");
  assert.ok(e.mediaAnterior > 5);
});

test("estimacion usa la tarifa actual indicada por nombre", () => {
  const b = estimacion(290, tarifas, 4.6, "B");
  assert.equal(b.estimado, estimacion(290, [tarifas[1]], 4.6).estimado);
  assert.equal(estimacion(290, tarifas, 4.6, "no existe").estimado, estimacion(290, tarifas, 4.6).estimado);
  assert.equal(b.ahorro, 0);
});

test("estimacion usa la primera tarifa y calcula el ahorro con la mejor", () => {
  const e = estimacion(290, tarifas, 4.6);
  assert.ok(e.mejor <= e.estimado);
  assert.equal(e.ahorro, Math.round((e.estimado - e.mejor) * 100) / 100);
  assert.ok(e.ahorro > 0);
  assert.equal(estimacion(290, [tarifas[0]], 4.6).ahorro, 0);
});
