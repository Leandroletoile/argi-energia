import { test } from "node:test";
import assert from "node:assert/strict";
import { co2Evitado, objetivoAhorro, sugerirConsumo } from "../lib/eficiencia.ts";

test("objetivoAhorro calcula meta, ahorro y cumplimiento", () => {
  const o = objetivoAhorro(300, 290, 10);
  assert.equal(o.meta, 261);
  assert.equal(o.ahorro, 29);
  assert.equal(o.cumplido, false);
  assert.equal(o.exceso, 39);
  assert.equal(o.cumplimiento, 87);
});

test("objetivoAhorro: cumplido, sin consumo y tope del 100 %", () => {
  assert.equal(objetivoAhorro(200, 290, 10).cumplido, true);
  assert.equal(objetivoAhorro(200, 290, 10).cumplimiento, 100);
  assert.equal(objetivoAhorro(200, 290, 10).exceso, 0);
  assert.equal(objetivoAhorro(0, 290, 10).cumplimiento, 100);
  assert.equal(objetivoAhorro(300, 290, 0).meta, 290);
});

test("co2Evitado usa el factor supuesto", () => {
  assert.equal(co2Evitado(29), 5.8);
  assert.equal(co2Evitado(0), 0);
});

test("sugerirConsumo redondea a decenas y respeta el rango del deslizador", () => {
  assert.equal(sugerirConsumo(294), 290);
  assert.equal(sugerirConsumo(296), 300);
  assert.equal(sugerirConsumo(10), 50);
  assert.equal(sugerirConsumo(5000), 800);
});
