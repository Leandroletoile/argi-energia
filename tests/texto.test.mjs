import { test } from "node:test";
import assert from "node:assert/strict";
import { limpiar } from "../lib/texto.ts";
import { validarDatos, normalizarDatos } from "../lib/contratacion.ts";
import { leerPerfil, validarPerfil, normalizarPerfil } from "../lib/perfil.ts";
import { crearAviso, leerAvisos, validarDescripcion } from "../lib/averias.ts";
import { validarLectura } from "../lib/lecturas.ts";

const validos = { nombre: "Ane Prueba", email: "ane@example.com", telefono: "600000000", direccion: "Calle Ejemplo 12, Donostia" };
const inicial = { email: "a@b.es", telefono: "611111111", avisos: true };

test("limpiar quita invisibles y de dirección, ordena espacios y corta", () => {
  assert.equal(limpiar("  Hola\u200B   mun\u202Edo  ", 50), "Hola mundo");
  assert.equal(limpiar("abcdef", 3), "abc");
  assert.equal(limpiar("a\n\n\n\nb  c", 50, true), "a\n\nb c");
  assert.equal(limpiar("a\nb", 50), "a b");
});

test("validarDatos rechaza marcado HTML y caracteres raros", () => {
  assert.notEqual(validarDatos({ ...validos, nombre: "<script>alert(1)</script>" }).nombre, undefined);
  assert.notEqual(validarDatos({ ...validos, direccion: "Calle <b>Uno</b> 12" }).direccion, undefined);
  assert.notEqual(validarDatos({ ...validos, email: "a@b.com<x>" }).email, undefined);
  assert.deepEqual(validarDatos(validos), {});
});

test("validarDatos acepta nombres con tildes y teléfono con espacios", () => {
  const d = { ...validos, nombre: "José Mª O'Brien-Núñez", telefono: "600 000 000" };
  assert.deepEqual(validarDatos(d), {});
  assert.equal(normalizarDatos(d).telefono, "600000000");
});

test("email demasiado largo se rechaza", () => {
  assert.notEqual(validarDatos({ ...validos, email: "a".repeat(250) + "@b.com" }).email, undefined);
});

test("leerPerfil descarta tipos incorrectos y basura", () => {
  assert.deepEqual(leerPerfil("no es json", inicial), inicial);
  assert.deepEqual(leerPerfil("[1,2]", inicial), inicial);
  assert.deepEqual(leerPerfil('{"email":5,"telefono":{},"avisos":"si"}', inicial), inicial);
  assert.equal(leerPerfil('{"email":"x@y.es"}', inicial).email, "x@y.es");
});

test("validarPerfil y normalizarPerfil", () => {
  assert.deepEqual(validarPerfil(normalizarPerfil({ email: " ane@example.com ", telefono: "600 000 000", avisos: true })), {});
  assert.notEqual(validarPerfil({ email: "x", telefono: "1", avisos: true }).email, undefined);
});

test("validarDescripcion limita el largo y crearAviso lo recorta", () => {
  assert.notEqual(validarDescripcion("x".repeat(501)), "");
  assert.equal(validarDescripcion("Sin luz desde ayer"), "");
  assert.equal(crearAviso("Inventado", "y".repeat(900), new Date(0)).descripcion.length, 500);
  assert.equal(crearAviso("Inventado", "Sin luz desde ayer", new Date(0)).tipo, "Otro");
});

test("leerAvisos recorta texto largo y descarta fechas inválidas", () => {
  const ok = { id: "A", tipo: "Corte de luz", descripcion: "z".repeat(900), fecha: new Date(0).toISOString(), estado: "Recibida" };
  const mala = { ...ok, id: "B", fecha: "no es fecha" };
  const r = leerAvisos(JSON.stringify([ok, mala]));
  assert.equal(r.length, 1);
  assert.equal(r[0].descripcion.length, 500);
});

test("validarLectura rechaza números larguísimos", () => {
  assert.notEqual(validarLectura("1".repeat(30), 100), "");
});
