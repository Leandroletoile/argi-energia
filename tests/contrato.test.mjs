import { test } from "node:test";
import assert from "node:assert/strict";
import { COSTE_POR_KW, CONTRATO_INICIAL, contratoEn, costeTotal, crearSolicitud, estadoSolicitud, finPermanencia, historialContrato, leerSolicitudes, solicitudPendiente } from "../lib/contrato.ts";

const cond = [
  { nombre: "Fija estable", permanenciaMeses: 0, penalizacion: 0 },
  { nombre: "Indexada", permanenciaMeses: 0, penalizacion: 0 },
  { nombre: "Fija plus", permanenciaMeses: 12, penalizacion: 30 },
];
const pedir = (solicitudes, hoy, destino) => crearSolicitud({ solicitudes, hoy, destino, condiciones: cond });

test("sin solicitudes, rige el contrato inicial", () => {
  assert.deepEqual(contratoEn([], "2026-12-06"), CONTRATO_INICIAL);
});

test("subir la potencia cuesta por kW y tarda 7 días en aplicarse", () => {
  const r = pedir([], "2026-12-06", { tarifa: "Fija estable", potencia: 5.75 });
  assert.ok(r.ok);
  assert.equal(r.solicitud.efectiva, "2026-12-13");
  assert.equal(r.solicitud.costePotencia, Math.round(1.15 * COSTE_POR_KW * 100) / 100);
  assert.equal(estadoSolicitud(r.solicitud, "2026-12-06"), "Recibida");
  assert.equal(estadoSolicitud(r.solicitud, "2026-12-09"), "En tramitación");
  assert.equal(estadoSolicitud(r.solicitud, "2026-12-13"), "Aplicada");
});

test("el contrato cambia solo cuando llega la fecha efectiva", () => {
  const { solicitud } = pedir([], "2026-12-06", { tarifa: "Indexada", potencia: 5.75 });
  assert.equal(contratoEn([solicitud], "2026-12-12").potencia, 4.6);
  assert.deepEqual(contratoEn([solicitud], "2026-12-13"), { tarifa: "Indexada", potencia: 5.75 });
  assert.equal(contratoEn([solicitud], "2026-12-01").tarifa, "Fija estable"); // aún no existía la solicitud
  assert.equal(solicitudPendiente([solicitud], "2026-12-08").id, solicitud.id);
  assert.equal(solicitudPendiente([solicitud], "2026-12-13"), undefined);
});

test("cambiar solo de tarifa tarda 2 días y no cuesta potencia", () => {
  const r = pedir([], "2026-12-06", { tarifa: "Indexada", potencia: 4.6 });
  assert.equal(r.solicitud.efectiva, "2026-12-08");
  assert.equal(costeTotal(r.solicitud), 0);
});

test("no se aceptan cambios vacíos, valores raros ni dos solicitudes a la vez", () => {
  assert.equal(pedir([], "2026-12-06", { tarifa: "Fija estable", potencia: 4.6 }).ok, false);
  assert.equal(pedir([], "2026-12-06", { tarifa: "Fija estable", potencia: 9 }).ok, false);
  assert.equal(pedir([], "2026-12-06", { tarifa: "Nueva", potencia: 4.6 }).ok, false);
  const { solicitud } = pedir([], "2026-12-06", { tarifa: "Indexada", potencia: 4.6 });
  assert.match(pedir([solicitud], "2026-12-07", { tarifa: "Fija estable", potencia: 4.6 }).error, /en curso/);
});

test("la potencia solo se puede bajar una vez cada 12 meses", () => {
  const baja = pedir([], "2026-12-06", { tarifa: "Fija estable", potencia: 3.45 }).solicitud;
  assert.equal(baja.costePotencia, 0);
  const otra = pedir([baja], "2027-03-01", { tarifa: "Fija estable", potencia: 2.3 });
  assert.equal(otra.ok, false);
  assert.match(otra.error, /12 meses/);
  assert.equal(pedir([baja], "2027-03-01", { tarifa: "Fija estable", potencia: 5.75 }).ok, true);
});

test("salir de una tarifa con permanencia cobra la penalización hasta que termina", () => {
  const entrar = pedir([], "2026-12-06", { tarifa: "Fija plus", potencia: 4.6 }).solicitud;
  assert.equal(finPermanencia([entrar], "2026-12-20", cond), "2027-12-08");
  const salir = pedir([entrar], "2027-01-10", { tarifa: "Indexada", potencia: 4.6 });
  assert.equal(salir.solicitud.penalizacion, 30);
  assert.equal(pedir([entrar], "2028-01-10", { tarifa: "Indexada", potencia: 4.6 }).solicitud.penalizacion, 0);
  assert.equal(finPermanencia([], "2026-12-06", cond), null);
});

test("el historial empieza por el alta y lista los cambios aplicados, el último primero", () => {
  const s = pedir([], "2026-12-06", { tarifa: "Indexada", potencia: 5.75 }).solicitud;
  assert.equal(historialContrato([s], "2026-12-10").length, 1);
  const h = historialContrato([s], "2026-12-13");
  assert.equal(h.length, 2);
  assert.match(h[0].motivo, /Indexada/);
  assert.equal(h[1].motivo, "Alta del contrato");
});

test("leerSolicitudes descarta datos dañados", () => {
  const { solicitud } = pedir([], "2026-12-06", { tarifa: "Indexada", potencia: 5.75 });
  const nombres = cond.map((c) => c.nombre);
  assert.equal(leerSolicitudes(JSON.stringify([solicitud]), nombres).length, 1);
  assert.equal(leerSolicitudes(JSON.stringify([{ ...solicitud, potencia: 99 }]), nombres).length, 0);
  assert.equal(leerSolicitudes(JSON.stringify([{ ...solicitud, efectiva: "2020-01-01" }]), nombres).length, 0);
  assert.deepEqual(leerSolicitudes("x", nombres), []);
  assert.deepEqual(leerSolicitudes('{"a":1}', nombres), []);
});
