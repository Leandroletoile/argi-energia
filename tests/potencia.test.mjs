import { test } from "node:test";
import assert from "node:assert/strict";
import { ahorroTerminoPotencia, consejosPotencia, diasSobrePotencia, picoDia, picos, potenciaMaxima, recomendacionPotencia } from "../lib/potencia.ts";
import { generarDias } from "../lib/simulacion.ts";

test("el pico de un día es determinista y supera la media de su hora más alta", () => {
  const d = generarDias(1)[0];
  assert.deepEqual(picoDia(d), picoDia(d));
  assert.ok(picoDia(d).kw >= Math.max(...d.horas) * 1.8 - 0.01);
  assert.equal(picoDia(d).hora, d.horas.indexOf(Math.max(...d.horas)));
});

test("los picos son realistas para una vivienda (entre 1 y 7 kW)", () => {
  for (const p of picos(generarDias(120))) assert.ok(p.kw > 0.8 && p.kw < 7, `${p.fecha}: ${p.kw}`);
});

test("potenciaMaxima devuelve el día de mayor pico y crece al añadir días", () => {
  const a = potenciaMaxima(generarDias(6));
  const b = potenciaMaxima(generarDias(60));
  assert.ok(a && b && b.kw >= a.kw);
  assert.equal(potenciaMaxima([]), null);
});

test("diasSobrePotencia cuenta solo los días que superan la potencia", () => {
  const dias = generarDias(60);
  const max = potenciaMaxima(dias).kw;
  assert.equal(diasSobrePotencia(dias, max).length, 0);
  assert.ok(diasSobrePotencia(dias, max - 0.01).length >= 1);
});

test("recomendacionPotencia cubre el pico con margen y marca la fiabilidad", () => {
  const r = recomendacionPotencia(generarDias(6));
  assert.ok(r.recomendada >= r.picoKw * 1.15 || r.recomendada === 6.9);
  assert.equal(r.fiable, false);
  assert.equal(recomendacionPotencia(generarDias(30)).fiable, true);
});

test("ahorroTerminoPotencia", () => {
  assert.equal(ahorroTerminoPotencia(4.6, 3.45, 0.1), 3.45);
  assert.equal(ahorroTerminoPotencia(3.45, 4.6, 0.1), -3.45);
});

test("consejosPotencia avisa de excesos, de potencia de sobra o de que es adecuada", () => {
  const dias = generarDias(30);
  const max = potenciaMaxima(dias).kw;
  assert.equal(consejosPotencia(dias, 2.3, 0.1)[0].nivel, "alerta");
  assert.equal(consejosPotencia(dias, 6.9, 0.1)[0].nivel, "aviso");
  assert.equal(consejosPotencia(dias, 6.9, 0.1)[0].texto.includes("podrías bajar"), true);
  const rec = recomendacionPotencia(dias).recomendada;
  assert.equal(consejosPotencia(dias, rec, 0.1)[0].nivel, "ok");
  const justa = consejosPotencia(dias, 4.6, 0.1)[0]; // el pico de 30 días roza los 4,6 kW
  assert.equal(justa.nivel, "aviso");
  assert.equal(justa.texto.includes("subir a"), true);
  assert.deepEqual(consejosPotencia([], 4.6, 0.1), []);
});
