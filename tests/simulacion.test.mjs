import { test } from "node:test";
import assert from "node:assert/strict";
import { consejos, franjaDe, generarDia, generarDias, horaPunta, leerSimulacion, lecturasAcumuladas, mediaDiaria, resumenFranjas, costeEnergia, DIAS_INICIALES, MAX_DIAS } from "../lib/simulacion.ts";
import { compararLectura, validarAutolectura } from "../lib/lecturas.ts";

test("generarDia es determinista y sus horas suman el total", () => {
  assert.deepEqual(generarDia(3), generarDia(3));
  assert.notDeepEqual(generarDia(3).horas, generarDia(4).horas);
  const d = generarDia(5);
  assert.equal(d.horas.length, 24);
  assert.ok(Math.abs(d.horas.reduce((s, h) => s + h, 0) - d.kwh) < 0.02);
});

test("el consumo diario es plausible para una vivienda", () => {
  for (const d of generarDias(120)) assert.ok(d.kwh > 5 && d.kwh < 16, `${d.fecha}: ${d.kwh}`);
});

test("las fechas son consecutivas desde el 1 de diciembre", () => {
  const d = generarDias(3);
  assert.deepEqual(d.map((x) => x.fecha), ["2026-12-01", "2026-12-02", "2026-12-03"]);
});

test("las lecturas acumuladas nunca bajan y cuadran con la suma", () => {
  const dias = generarDias(30);
  const l = lecturasAcumuladas(dias, 18420);
  for (let i = 1; i < l.length; i++) assert.ok(l[i].valor >= l[i - 1].valor);
  const total = dias.reduce((s, d) => s + d.kwh, 0);
  assert.ok(Math.abs(l[l.length - 1].valor - (18420 + total)) < 0.05);
});

test("franjaDe sigue los periodos 2.0TD", () => {
  assert.equal(franjaDe(3, "2026-12-02"), "Valle");
  assert.equal(franjaDe(8, "2026-12-02"), "Llano");
  assert.equal(franjaDe(11, "2026-12-02"), "Punta");
  assert.equal(franjaDe(15, "2026-12-02"), "Llano");
  assert.equal(franjaDe(20, "2026-12-02"), "Punta");
  assert.equal(franjaDe(23, "2026-12-02"), "Llano");
  assert.equal(franjaDe(11, "2026-12-05"), "Valle"); // sábado
});

test("resumenFranjas reparte todo el consumo", () => {
  const f = resumenFranjas(generarDias(14));
  const suma = f.reduce((s, x) => s + x.porcentaje, 0);
  assert.ok(suma >= 99 && suma <= 101);
  assert.deepEqual(f.map((x) => x.nombre), ["Punta", "Llano", "Valle"]);
});

test("la hora punta cae en la tarde-noche y la media se calcula", () => {
  const h = horaPunta(generarDias(30));
  assert.ok(h >= 18 && h <= 22, `hora ${h}`);
  assert.ok(mediaDiaria(generarDias(30)) > 8);
  assert.equal(costeEnergia([{ fecha: "x", kwh: 10, horas: [] }], 0.2), 2);
});

test("consejos avisa de un día muy superior a la media", () => {
  const normal = (kwh) => ({ fecha: "2026-12-02", kwh, horas: new Array(24).fill(kwh / 24) });
  const dias = [...Array(7).fill(0).map(() => normal(10)), normal(20)];
  assert.ok(consejos(dias).some((c) => c.nivel === "alerta"));
  assert.ok(consejos([...Array(8).fill(0).map(() => normal(10))]).every((c) => c.nivel !== "alerta"));
  assert.deepEqual(consejos([]), []);
});

test("leerSimulacion limita y descarta basura", () => {
  assert.equal(leerSimulacion("no es json"), DIAS_INICIALES);
  assert.equal(leerSimulacion('{"dias":"x"}'), DIAS_INICIALES);
  assert.equal(leerSimulacion('{"dias":1.5}'), DIAS_INICIALES);
  assert.equal(leerSimulacion('{"dias":9999}'), MAX_DIAS);
  assert.equal(leerSimulacion('{"dias":-4}'), 1);
  assert.equal(leerSimulacion('{"dias":20}'), 20);
});

test("validarAutolectura y compararLectura", () => {
  assert.equal(validarAutolectura("18500", 18450), "");
  assert.equal(validarAutolectura("18450,5", 18450), "");
  assert.notEqual(validarAutolectura("18000", 18450), "");
  assert.notEqual(validarAutolectura("19000", 18450), "");
  assert.notEqual(validarAutolectura("abc", 18450), "");
  assert.equal(compararLectura(18450.5, 18450).coincide, true);
  assert.equal(compararLectura(18470, 18450).coincide, false);
});
