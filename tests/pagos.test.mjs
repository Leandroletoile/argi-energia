import { test } from "node:test";
import assert from "node:assert/strict";
import { leerPagos, totalPorPagar } from "../lib/pagos.ts";

const lista = [
  { id: "A", importe: 10.1, estado: "Pendiente" },
  { id: "B", importe: 20.2, estado: "Vencida" },
  { id: "C", importe: 30, estado: "Pagada" },
];

test("totalPorPagar suma pendientes y vencidas", () => {
  assert.equal(totalPorPagar(lista), 30.3);
  assert.equal(totalPorPagar(lista.map((f) => ({ ...f, estado: "Pagada" }))), 0);
});

test("leerPagos ignora datos dañados", () => {
  assert.deepEqual(leerPagos("no es json"), []);
  assert.deepEqual(leerPagos('{"a":1}'), []);
  assert.deepEqual(leerPagos('["A",2]'), ["A"]);
});
