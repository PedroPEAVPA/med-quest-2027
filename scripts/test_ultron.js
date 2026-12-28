"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const store = new Map();
const sandbox = {
 window: {},
 localStorage: {
  getItem: key => store.has(key) ? store.get(key) : null,
  setItem: (key,value) => store.set(key,String(value))
 },
 console, Date, JSON, Math, Number, String, Error
};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,"../ultron/engine.js"),"utf8"),sandbox);
const U=sandbox.window.ULTRON;
assert.ok(U,"ULTRON deve ser exposto no window");
assert.match(U.respond("monte meu plano"),/Plano sugerido/);
U.logStudy("Matemática","Potenciação",45);
assert.equal(U.summarize().minutes,45);
assert.equal(U.summarize().bySubject.Matemática,45);
U.logMistake("Frações","Rever equivalência");
assert.match(U.respond("quais minhas dificuldades?"),/Frações/);
U.remember("Prefiro explicações passo a passo");
assert.equal(U.getMemories().length,1);
U.remember("Prefiro explicações passo a passo");
assert.equal(U.getMemories().length,1);
assert.match(U.respond("o que você lembra?"),/passo a passo/);
assert.equal(U.forgetMemory(0),true);
assert.equal(U.getMemories().length,0);
assert.throws(()=>U.remember("x".repeat(241)),/240 caracteres/);
assert.throws(()=>U.logStudy("Química","",0),/minutos válidos/);
assert.equal(U.getState().history.length,6);
U.clearHistory();
assert.equal(U.getState().history.length,0);
U.clearMemories();
assert.equal(U.getMemories().length,0);
console.log("TESTES ULTRON: 12 verificações aprovadas");
