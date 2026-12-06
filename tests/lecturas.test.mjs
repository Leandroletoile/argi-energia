import { test } from "node:test";
import assert from "node:assert/strict";
import { consumoDesde, leerLecturas, picoDesdeDiario, recomendarPotencia, validarLectura } from "../lib/lecturas.ts";

test("validarLectura acepta mayores y rechaza menores o texto", () => {
  assert.equal(validarLectura("18500", 18420), "");
  assert.equal(validarLectura("18500,5", 18420), "");
  assert.notEqual(validarLectura("18000", 18420), "");
  assert.notEqual(validarLectura("abc", 18420), "");
  assert.notEqual(validarLectura("30000", 18420), "");
});

test("consumoDesde redondea a dos decimales", () => {
  assert.equal(consumoDesde(100, 150.456), 50.46);
});

test("recomendarPotencia deja un margen y no supera el máximo", () => {
  assert.equal(recomendarPotencia(2), 2.3);
  assert.equal(recomendarPotencia(3), 3.45);
  assert.equal(recomendarPotencia(4), 4.6);
  assert.equal(recomendarPotencia(50), 6.9);
});

test("picoDesdeDiario y leerLecturas", () => {
  assert.equal(picoDesdeDiario(13), 2.17);
  assert.deepEqual(leerLecturas("x"), []);
  assert.equal(leerLecturas('[{"fecha":"a","valor":1},{"a":1}]').length, 1);
});
