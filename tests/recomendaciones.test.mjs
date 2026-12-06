import { test } from "node:test";
import assert from "node:assert/strict";
import { recomendaciones } from "../lib/recomendaciones.ts";
import { generarDias } from "../lib/simulacion.ts";
import { serieMensual } from "../lib/consumo.ts";
import { historico } from "../lib/historico.ts";

const t = (nombre, tipo, precioKwh, precioKwDia, extra = {}) => ({ nombre, tipo, precioKwh, precioKwDia, permanenciaMeses: 0, penalizacion: 0, descripcion: "", idealSi: "", ...extra });
const tarifas = [
  t("Fija estable", "Fija", 0.165, 0.1),
  t("Indexada", "Variable", 0.142, 0.095),
  t("Por franjas", "Por franjas", 0.145, 0.105, { franjas: { punta: 0.23, llano: 0.15, valle: 0.08 } }),
  t("Fija plus", "Fija", 0.13, 0.15, { permanenciaMeses: 12, penalizacion: 30 }),
];
const entrada = (n, contrato, cambioEnCurso = false) => {
  const dias = generarDias(n);
  return { dias, serie: serieMensual(historico, dias), tarifas, contrato, cambioEnCurso };
};

test("cada recomendación explica problema, acción, periodo y supuestos", () => {
  const r = recomendaciones(entrada(6, { potencia: 4.6, tarifa: "Fija estable" }));
  assert.ok(r.length >= 1);
  for (const x of r) for (const k of ["id", "titulo", "problema", "accion", "periodo", "supuestos"]) assert.ok(x[k] && x[k].length > 3, `${x.id}.${k}`);
});

test("están ordenadas: alertas antes que avisos y mayor ahorro primero", () => {
  const r = recomendaciones(entrada(20, { potencia: 6.9, tarifa: "Fija plus" }));
  const orden = { alerta: 0, aviso: 1, ok: 2 };
  for (let i = 1; i < r.length; i++) {
    assert.ok(orden[r[i - 1].nivel] <= orden[r[i].nivel]);
    if (r[i - 1].nivel === r[i].nivel) assert.ok((r[i - 1].ahorroMensual ?? 0) >= (r[i].ahorroMensual ?? 0));
  }
});

test("con potencia muy alta sugiere bajarla y calcula el ahorro", () => {
  const r = recomendaciones(entrada(20, { potencia: 6.9, tarifa: "Fija estable" })).find((x) => x.id === "potencia-sobrante");
  assert.ok(r);
  assert.ok(r.ahorroMensual > 0);
  assert.equal(r.enlace.href, "/lecturas#potencia");
});

test("con una solicitud en curso no propone más cambios de contrato", () => {
  const ids = recomendaciones(entrada(20, { potencia: 6.9, tarifa: "Fija plus" }, true)).map((x) => x.id);
  assert.ok(!ids.some((i) => i.startsWith("potencia-s") || i === "tarifa-mejor"));
});

test("la tarifa mejor avisa de la permanencia si la tiene", () => {
  const r = recomendaciones(entrada(20, { potencia: 3.45, tarifa: "Fija estable" })).find((x) => x.id === "tarifa-mejor");
  if (r && r.titulo.includes("Fija plus")) assert.match(r.accion, /permanencia/);
});

test("solo la tarifa por franjas recomienda mover consumo a valle", () => {
  assert.ok(recomendaciones(entrada(10, { potencia: 4.6, tarifa: "Por franjas" })).some((x) => x.id === "punta-valle"));
  assert.ok(!recomendaciones(entrada(10, { potencia: 4.6, tarifa: "Fija estable" })).some((x) => x.id === "punta-valle"));
});

test("funciona al cambiar de mes y de año", () => {
  for (const n of [31, 32, 36, 70]) assert.ok(recomendaciones(entrada(n, { potencia: 4.6, tarifa: "Fija estable" })).length >= 1);
});
