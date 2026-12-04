import { test } from "node:test";
import assert from "node:assert/strict";
import { costeMensual, diasInusuales, euros, media, variacion } from "../lib/calculos.ts";

const tarifa = { nombre: "Prueba", tipo: "Fija", precioKwh: 0.2, precioKwDia: 0.1, descripcion: "" };

test("costeMensual suma energía y potencia de 30 días", () => {
  const c = costeMensual(tarifa, 100, 4);
  assert.equal(c.energia, 20);
  assert.ok(Math.abs(c.potencia - 12) < 1e-9);
  assert.ok(Math.abs(c.total - 32) < 1e-9);
});

test("costeMensual sin consumo cobra solo la potencia", () => {
  const c = costeMensual(tarifa, 0, 4);
  assert.equal(c.total, c.potencia);
});

test("variacion devuelve el porcentaje redondeado, con signo", () => {
  assert.equal(variacion(290, 238), 22);
  assert.equal(variacion(90, 100), -10);
  assert.equal(variacion(100, 100), 0);
});

test("media calcula el promedio", () => {
  assert.equal(media([2, 4, 6]), 4);
});

test("diasInusuales marca solo lo que supera la media en más de un 25 %", () => {
  const dias = [{ dia: "1", kwh: 10 }, { dia: "2", kwh: 10 }, { dia: "3", kwh: 10 }, { dia: "4", kwh: 20 }];
  assert.deepEqual(diasInusuales(dias).map((d) => d.dia), ["4"]);
  assert.deepEqual(diasInusuales([{ dia: "1", kwh: 5 }, { dia: "2", kwh: 5 }]), []);
});

test("euros usa formato español", () => {
  assert.match(euros(61.65), /^61,65\s€$/);
});
