import { test } from "node:test";
import assert from "node:assert/strict";
import { gerarACLS } from "../js/acls.js";
import { gerarCAD, condutaPotassio } from "../js/cad.js";
import { gerarHidratacao } from "../js/hidratacao.js";
import { gerarEncaminhamento } from "../js/encaminhamento.js";

const base = { nome: "", idade: 50, peso: 70, k: NaN, ph: NaN, estado: "sem", choque: "nao", cautela: "nao", diagnostico: "", conduta: "" };
const fichas = { gerarACLS, gerarCAD, gerarHidratacao, gerarEncaminhamento };

test("todas recusam menores de 18 anos e aceitam 18", () => {
  for (const [n, f] of Object.entries(fichas)) {
    assert.ok(f({ ...base, idade: 17 }).erros?.length, n);
    assert.ok(f({ ...base, idade: 18 }).texto, n);
  }
});

test("nenhuma mostra NaN ou undefined com campos opcionais vazios", () => {
  for (const [n, f] of Object.entries(fichas)) {
    assert.doesNotMatch(f({ ...base, idade: NaN }).texto, /NaN|undefined/, n);
  }
  assert.doesNotMatch(gerarACLS({ ...base, peso: NaN }).texto, /NaN|undefined/);
});

test("CAD e Hidratação exigem peso", () => {
  assert.ok(gerarCAD({ ...base, peso: NaN }).erros.length);
  assert.ok(gerarHidratacao({ ...base, peso: NaN }).erros.length);
});

test("ACLS: doses de adulto", () => {
  const { texto } = gerarACLS(base);
  assert.match(texto, /Adrenalina 1 mg IV\/IO a cada 3 a 5 min/);
  assert.match(texto, /300 mg em bolus; 2ª dose de 150 mg/);
  assert.match(texto, /1 a 1,5 mg\/kg = 70 a 105 mg/);
  assert.match(texto, /máximo de 3 mg/);
});

test("CAD: potássio decide a insulina", () => {
  assert.match(condutaPotassio(3.4), /NÃO iniciar/);
  assert.match(condutaPotassio(3.5), /iniciar insulina e repor/);
  assert.match(condutaPotassio(5), /sem repor/);
  assert.match(gerarCAD({ ...base, k: 3 }).texto, /Dose quando K > 3,5: 7 U\/h/);
  assert.match(gerarCAD(base).texto, /Insulina regular IV: 7 U\/h/);
});

test("CAD: bicarbonato só com pH < 7,0; cautela muda o volume", () => {
  assert.match(gerarCAD({ ...base, ph: 6.95 }).texto, /considerar bicarbonato/);
  assert.match(gerarCAD({ ...base, ph: 7.0 }).texto, /não indicado/);
  assert.match(gerarCAD({ ...base, cautela: "sim" }).texto, /250 mL/);
});

test("Hidratação: volumes e planos", () => {
  assert.match(gerarHidratacao({ ...base, estado: "alguma" }).texto, /5\.250 mL em 4 h/);
  const c = gerarHidratacao({ ...base, estado: "grave" }).texto;
  assert.match(c, /2\.100 mL em 30 min/);
  assert.match(c, /4\.900 mL em 2 h 30 min/);
});

test("Hidratação: choque sempre leva ao Plano C", () => {
  for (const estado of ["sem", "alguma", "grave"]) {
    const { texto } = gerarHidratacao({ ...base, estado, choque: "sim" });
    assert.match(texto, /CHOQUE INFORMADO/);
    assert.match(texto, /PLANO C/);
  }
});

test("Encaminhamento não cita pediatra", () => {
  assert.doesNotMatch(gerarEncaminhamento(base).texto, /pediatr/i);
});
