import { test } from "node:test";
import assert from "node:assert/strict";
import { CONTRATO_INICIAL, leerContrato } from "../lib/contrato.ts";

const tarifas = ["Fija estable", "Indexada", "Fija plus"];

test("leerContrato acepta un contrato válido", () => {
  assert.deepEqual(leerContrato('{"potencia":3.45,"tarifa":"Indexada"}', tarifas), { potencia: 3.45, tarifa: "Indexada" });
});

test("leerContrato corrige potencias y tarifas desconocidas", () => {
  assert.deepEqual(leerContrato('{"potencia":9,"tarifa":"Inventada"}', tarifas), CONTRATO_INICIAL);
  assert.deepEqual(leerContrato('{"potencia":"2.3","tarifa":5}', tarifas), CONTRATO_INICIAL);
  assert.deepEqual(leerContrato('{"potencia":5.75}', tarifas), { potencia: 5.75, tarifa: "Fija estable" });
});

test("leerContrato tolera texto roto", () => {
  assert.deepEqual(leerContrato("x", tarifas), CONTRATO_INICIAL);
  assert.deepEqual(leerContrato("null", tarifas), CONTRATO_INICIAL);
  assert.deepEqual(leerContrato("[1]", tarifas), CONTRATO_INICIAL);
});
