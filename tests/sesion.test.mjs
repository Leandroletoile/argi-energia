import { test } from "node:test";
import assert from "node:assert/strict";
import { haySesion, requiereSesion } from "../lib/sesion.ts";

test("haySesion solo acepta el valor de la demo", () => {
  assert.equal(haySesion("demo"), true);
  assert.equal(haySesion("otro"), false);
  assert.equal(haySesion(undefined), false);
});

test("requiereSesion deja libres /entrar y la API", () => {
  assert.equal(requiereSesion("/entrar"), false);
  assert.equal(requiereSesion("/api/facturas"), false);
  assert.equal(requiereSesion("/"), true);
  assert.equal(requiereSesion("/facturas"), true);
  assert.equal(requiereSesion("/entrarx"), true);
});
