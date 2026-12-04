import { test } from "node:test";
import assert from "node:assert/strict";
import { referencia, validarDatos } from "../lib/contratacion.ts";

const validos = { nombre: "Ane Prueba", email: "ane@example.com", telefono: "600000000", direccion: "Calle Ejemplo 12" };

test("validarDatos acepta datos correctos", () => {
  assert.deepEqual(validarDatos(validos), {});
});

test("validarDatos marca todos los campos vacíos", () => {
  const e = validarDatos({ nombre: "", email: "", telefono: "", direccion: "" });
  assert.deepEqual(Object.keys(e), ["nombre", "email", "telefono", "direccion"]);
});

test("validarDatos rechaza email y teléfono mal formados", () => {
  const e = validarDatos({ ...validos, email: "ane@", telefono: "123456789" });
  assert.deepEqual(Object.keys(e), ["email", "telefono"]);
});

test("referencia genera un código con prefijo", () => {
  assert.match(referencia(new Date(0)), /^SOL-[0-9A-Z]+$/);
});
