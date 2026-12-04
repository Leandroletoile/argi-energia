import { test } from "node:test";
import assert from "node:assert/strict";
import { avanzar, crearAviso, leerAvisos, validarDescripcion } from "../lib/averias.ts";

const aviso = crearAviso("Corte de luz", "  Sin luz desde las ocho  ", new Date(0));

test("validarDescripcion exige 10 caracteres", () => {
  assert.notEqual(validarDescripcion("   corta   "), "");
  assert.equal(validarDescripcion("Sin luz en casa"), "");
});

test("crearAviso empieza como Recibida y recorta espacios", () => {
  assert.equal(aviso.estado, "Recibida");
  assert.equal(aviso.descripcion, "Sin luz desde las ocho");
});

test("avanzar recorre los estados y se detiene en Resuelta", () => {
  const revision = avanzar(aviso);
  assert.equal(revision.estado, "En revisión");
  assert.equal(avanzar(avanzar(revision)).estado, "Resuelta");
});

test("leerAvisos descarta datos dañados", () => {
  assert.deepEqual(leerAvisos("x"), []);
  assert.equal(leerAvisos(JSON.stringify([aviso, { id: 1 }, null])).length, 1);
});
