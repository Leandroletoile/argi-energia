import { test } from "node:test";
import assert from "node:assert/strict";
import { debeFallar, retardo } from "../lib/api.ts";

test("debeFallar solo con fallo=1", () => {
  assert.equal(debeFallar("http://localhost:3000/api/facturas?fallo=1"), true);
  assert.equal(debeFallar("http://localhost:3000/api/facturas"), false);
  assert.equal(debeFallar("http://localhost:3000/api/facturas?fallo=0"), false);
  assert.equal(debeFallar("/api/consumo?fallo=1"), true);
});

test("retardo espera aproximadamente lo indicado", async () => {
  const t = Date.now();
  await retardo(30);
  assert.ok(Date.now() - t >= 25);
});
