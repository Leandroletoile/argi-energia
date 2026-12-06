import { test } from "node:test";
import assert from "node:assert/strict";
import { acumuladoMes, comparativaAnual, comparativaMensual, diariosDelMes, lecturasMensuales, mediaDiariaDelMes, serieMensual } from "../lib/consumo.ts";
import { diarioNoviembre, historico } from "../lib/historico.ts";
import { generarDias } from "../lib/simulacion.ts";
import { diasDelMes, fechaLarga, periodoTexto, sumarDias } from "../lib/fechas.ts";

test("noviembre día a día suma lo mismo que el mes cerrado", () => {
  const nov = historico.find((m) => m.anio === 2026 && m.mes === 11);
  assert.equal(diarioNoviembre.reduce((s, k) => s + k, 0), nov.kwh);
  assert.equal(diarioNoviembre.length, 30);
});

test("fechas: sumar días, meses y formato", () => {
  assert.equal(sumarDias("2026-12-30", 3), "2027-01-02");
  assert.equal(diasDelMes(2028, 2), 29);
  assert.equal(fechaLarga("2027-01-05"), "5 de enero de 2027");
  assert.equal(periodoTexto("2026-12-01", "2026-12-06"), "1 al 6 de diciembre de 2026");
});

test("serieMensual une el histórico y el contador, y marca el mes incompleto", () => {
  const s = serieMensual(historico, generarDias(6));
  assert.equal(s.length, historico.length + 1);
  const dic = s[s.length - 1];
  assert.deepEqual([dic.anio, dic.mes, dic.dias, dic.completo, dic.fuente], [2026, 12, 6, false, "contador"]);
});

test("serieMensual cruza el cambio de año", () => {
  const s = serieMensual(historico, generarDias(70));
  const meses = s.slice(historico.length).map((m) => `${m.anio}-${m.mes}:${m.completo}`);
  assert.deepEqual(meses, ["2026-12:true", "2027-1:true", "2027-2:false"]);
});

test("comparativaMensual compara cada mes con el mismo del año anterior", () => {
  const c = comparativaMensual(serieMensual(historico, generarDias(6)), 3);
  assert.equal(c.length, 3);
  assert.equal(c[1].mes, "nov 26");
  assert.equal(c[1].anterior, 281);
  assert.equal(c[2].mes, "dic 26*");
  assert.equal(c[2].anterior, 312);
});

test("comparativaAnual usa solo meses completos y pasa de año con enero incompleto", () => {
  const a = comparativaAnual(serieMensual(historico, generarDias(6)));
  assert.deepEqual([a.anio, a.hastaMes, a.meses], [2026, 11, 11]);
  assert.equal(a.actual, 2715);
  const b = comparativaAnual(serieMensual(historico, generarDias(36)));
  assert.equal(b.anio, 2026);
  assert.equal(b.hastaMes, 12);
});

test("acumuladoMes compara con el mes anterior, también de diciembre a enero", () => {
  const dic = acumuladoMes(generarDias(6), diarioNoviembre);
  assert.equal(dic.length, 31);
  assert.equal(dic[5].actual !== undefined && dic[6].actual === undefined, true);
  assert.equal(dic[29].anterior, 290);
  const ene = acumuladoMes(generarDias(40), diarioNoviembre);
  assert.equal(ene[0].anterior !== undefined, true);
  assert.equal(ene.length, 31);
});

test("diariosDelMes y media diaria", () => {
  assert.equal(diariosDelMes(2026, 12, generarDias(6), diarioNoviembre).length, 6);
  const s = serieMensual(historico, generarDias(6));
  assert.ok(Math.abs(mediaDiariaDelMes(s.find((m) => m.mes === 11 && m.anio === 2026)) - 290 / 30) < 1e-9);
});

test("lecturasMensuales encadenan: la inicial de un mes es la final del anterior", () => {
  const l = lecturasMensuales(historico, 18420);
  assert.equal(l[l.length - 1].final, 18420);
  assert.equal(l[l.length - 1].inicial, 18130);
  for (let i = 1; i < l.length; i++) assert.equal(l[i].inicial, l[i - 1].final);
  assert.ok(l[0].inicial > 0);
});
