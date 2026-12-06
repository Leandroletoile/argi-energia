import { test } from "node:test";
import assert from "node:assert/strict";
import { REPARTO_NOVIEMBRE, ahorroPorKwhMovido, costeEnergiaDias, precioMedio, repartoDesdeFranjas } from "../lib/tarifas.ts";
import { calcularFactura, costeMensual } from "../lib/calculos.ts";
import { consejosTarifa, repartoDelMes } from "../lib/resumen.ts";
import { generarDias, resumenFranjas } from "../lib/simulacion.ts";

const fija = { nombre: "Fija", tipo: "Fija", precioKwh: 0.2, precioKwDia: 0.1, descripcion: "", idealSi: "" };
const franjas = { nombre: "Franjas", tipo: "Por franjas", precioKwh: 0.15, franjas: { punta: 0.3, llano: 0.15, valle: 0.06 }, precioKwDia: 0.1, descripcion: "", idealSi: "" };

test("el reparto de noviembre suma 1", () => {
  const r = REPARTO_NOVIEMBRE;
  assert.ok(Math.abs(r.punta + r.llano + r.valle - 1) < 1e-9);
});

test("repartoDesdeFranjas normaliza y, sin consumo, usa el de noviembre", () => {
  const r = repartoDesdeFranjas([{ nombre: "Punta", kwh: 2 }, { nombre: "Llano", kwh: 2 }, { nombre: "Valle", kwh: 4 }]);
  assert.deepEqual(r, { punta: 0.25, llano: 0.25, valle: 0.5 });
  assert.deepEqual(repartoDesdeFranjas([{ nombre: "Punta", kwh: 0 }, { nombre: "Llano", kwh: 0 }, { nombre: "Valle", kwh: 0 }]), REPARTO_NOVIEMBRE);
});

test("precioMedio: fijo ignora el reparto y por franjas lo pondera", () => {
  assert.equal(precioMedio(fija, { punta: 1, llano: 0, valle: 0 }), 0.2);
  assert.ok(Math.abs(precioMedio(franjas, { punta: 1, llano: 0, valle: 0 }) - 0.3) < 1e-9);
  assert.ok(Math.abs(precioMedio(franjas, { punta: 0, llano: 0, valle: 1 }) - 0.06) < 1e-9);
});

test("una tarifa por franjas cuesta menos si consumes más en valle", () => {
  const noche = costeMensual(franjas, 300, 4, { punta: 0.1, llano: 0.2, valle: 0.7 }).total;
  const tarde = costeMensual(franjas, 300, 4, { punta: 0.6, llano: 0.2, valle: 0.2 }).total;
  assert.ok(noche < tarde);
  assert.equal(calcularFactura(fija, 300, 4, { punta: 0.6, llano: 0.2, valle: 0.2 }).total, calcularFactura(fija, 300, 4).total);
});

test("costeEnergiaDias coincide con el precio fijo y con el de franjas hora a hora", () => {
  const dias = generarDias(7);
  const kwh = dias.reduce((s, d) => s + d.kwh, 0);
  assert.ok(Math.abs(costeEnergiaDias(dias, fija) - kwh * 0.2) < 0.05);
  const r = repartoDesdeFranjas(resumenFranjas(dias));
  assert.ok(Math.abs(costeEnergiaDias(dias, franjas) - kwh * precioMedio(franjas, r)) < 0.05);
});

test("ahorroPorKwhMovido", () => {
  assert.equal(ahorroPorKwhMovido(franjas), 0.24);
  assert.equal(ahorroPorKwhMovido(fija), 0);
});

test("repartoDelMes usa el contador simulado", () => {
  const r = repartoDelMes(generarDias(10));
  assert.ok(Math.abs(r.punta + r.llano + r.valle - 1) < 1e-9);
  assert.ok(r.valle > 0.3);
});

test("consejosTarifa avisa solo si otra tarifa ahorra al menos 1 euro", () => {
  const barata = { ...fija, nombre: "Barata", precioKwh: 0.1 };
  assert.equal(consejosTarifa(300, [fija, barata], 4, "Fija", REPARTO_NOVIEMBRE)[0].nivel, "aviso");
  assert.equal(consejosTarifa(300, [fija, barata], 4, "Barata", REPARTO_NOVIEMBRE)[0].nivel, "ok");
  assert.equal(consejosTarifa(300, [fija, { ...fija, nombre: "Casi", precioKwh: 0.199 }], 4, "Fija", REPARTO_NOVIEMBRE)[0].nivel, "ok");
});
