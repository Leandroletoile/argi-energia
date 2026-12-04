import { test } from "node:test";
import assert from "node:assert/strict";
import { aplicarPagos, leerPagos, totalPorPagar } from "../lib/pagos.ts";

const lista = [
  { id: "A", importe: 10.1, estado: "Pendiente" },
  { id: "B", importe: 20.2, estado: "Vencida" },
  { id: "C", importe: 30, estado: "Pagada" },
];

test("aplicarPagos marca solo las facturas indicadas, sin tocar el original", () => {
  assert.deepEqual(aplicarPagos(lista, ["A"]).map((f) => f.estado), ["Pagada", "Vencida", "Pagada"]);
  assert.equal(lista[0].estado, "Pendiente");
});

test("totalPorPagar suma pendientes y vencidas", () => {
  assert.equal(totalPorPagar(lista), 30.3);
  assert.equal(totalPorPagar(aplicarPagos(lista, ["A", "B"])), 0);
});

test("leerPagos ignora datos dañados", () => {
  assert.deepEqual(leerPagos("no es json"), []);
  assert.deepEqual(leerPagos('{"a":1}'), []);
  assert.deepEqual(leerPagos('["A",2]'), ["A"]);
});
