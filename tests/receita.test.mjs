import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as R from "../js/receita.js";

const ler = (p) => JSON.parse(readFileSync(new URL(p, import.meta.url)));
const catalogo = ler("../data/catalogo.json");
const modelos = ler("../data/modelos.json");
const guia = ler("../data/guia.json");
const item = (nome, i = 0, dias) => R.criarItem(nome, modelos[nome].modelos[i], dias);

test("cadastro válido, com 608 medicamentos", () => {
  assert.deepEqual(R.validarCadastro(catalogo, modelos), []);
  assert.equal(catalogo.flatMap((g) => g.medicamentos).length, 608);
});

test("validação aponta erros", () => {
  const p = R.validarCadastro([{ grupo: "g", medicamentos: ["A", "A"] }], { B: { classe: "x", modelos: [{ tipo: "z" }] } });
  assert.ok(p.length >= 4);
});

test("receita segue o modelo e alinha as quantidades", () => {
  const linhas = R.gerarReceita([item("Losartana"), item("Amoxicilina + clavulanato")]).split("\n");
  assert.match(linhas[0], /^1\. LOSARTANA 50 mg comprimido -{20,} USO CONTÍNUO$/);
  assert.equal(linhas[1], "   USO: Tome 1 comprimido por via oral, 1 vez ao dia.");
  assert.equal(linhas[2], "");
  assert.match(linhas[3], /^2\. AMOXICILINA \+ CLAVULANATO .* -{20} 14 comprimidos$/);
  assert.equal(linhas[0].indexOf("USO CONTÍNUO"), linhas[3].indexOf("14 comprimidos"));
});

test("mudar os dias recalcula quantidade e texto", () => {
  const i = item("Cefalexina", 0, 10);
  assert.equal(i.quantidade, "40 cápsulas");
  assert.match(i.uso, /por 10 dias\.$/);
  assert.match(item("Azitromicina", 0, 1).uso, /por 1 dia\./);
  assert.equal(item("Levodropropizina", 0, 5).quantidade, "2 frascos de 120 mL");
});

test("dias inválidos deixam o item incompleto", () => {
  for (const d of [0, -1, 1.5, NaN, 999]) assert.ok(R.itemIncompleto(item("Cefalexina", 0, d)), String(d));
});

test("medicamento sem modelo não some da receita", () => {
  const i = R.criarItem("Morfina", undefined);
  assert.match(R.gerarReceita([i]), /1\. MORFINA \[PREENCHER\]/);
  assert.match(R.gerarAvisos([i], modelos)[0], /Morfina/);
});

test("todos os modelos seguem a padronização", () => {
  for (const [nome, med] of Object.entries(modelos)) {
    for (const m of med.modelos) {
      const i = R.criarItem(nome, m);
      assert.ok(!R.itemIncompleto(i), nome);
      assert.doesNotMatch(R.gerarReceita([i]), /undefined|NaN|null|\{dias\}/, nome);
      assert.match(i.uso, /^(Tome|Dissolva|Inale|Mastigue|Aplique|Bocheche|Pingue|Coloque) .*\.$/, nome);
      if (m.tipo === "continuo") assert.doesNotMatch(i.uso, /por \d+ dias/, nome);
      if (m.tipo === "determinado") assert.match(i.uso, /por \d+ dias|dose única|2 aplicações, com intervalo de 7 dias|\(\d+ dias\)/, nome);
      if (m.tipo === "necessario") {
        assert.match(i.uso, /em caso de/, nome);
        assert.match(i.uso, /intervalo mínimo de \d+ horas/, nome);
        assert.match(i.uso, /Não ultrapasse/, nome);
      }
    }
  }
});

// Confere a conta: unidades por tomada × tomadas ao dia deve ser igual a por_dia.
test("por_dia combina com o texto do uso", () => {
  for (const [nome, med] of Object.entries(modelos)) {
    for (const m of med.modelos.filter((x) => x.por_dia)) {
      const dose = m.uso.startsWith("Tome 1/2") ? 0.5 : Number(m.uso.match(/^\w+ (\d+)/)[1]);
      const h = m.uso.match(/a cada (\d+) horas/);
      const v = m.uso.match(/(\d+) vez(?:es)? ao dia/);
      const vezes = v ? Number(v[1]) : h ? 24 / Number(h[1]) : 1;
      assert.equal(dose * vezes, m.por_dia, `${nome}: ${m.uso}`);
    }
  }
});

test("guia cobre os 600 itens da lista e só nomes do catálogo", () => {
  const nomes = new Set(catalogo.flatMap((g) => g.medicamentos));
  assert.equal(Object.keys(guia.itens).length, 600);
  for (const [nome, g] of Object.entries(guia.itens)) {
    assert.ok(nomes.has(nome), nome);
    assert.ok(g.posologia && g.apresentacao && g.indicacao && guia.cuidados[g.secao], nome);
  }
});

test("modelo marcado como guia existe no guia e usa o mesmo intervalo", () => {
  for (const [nome, med] of Object.entries(modelos)) {
    for (const m of med.modelos.filter((x) => x.fonte === "guia")) {
      assert.ok(guia.itens[nome], nome);
      const h = m.uso.match(/a cada (\d+) horas/)?.[1];
      if (h) assert.match(guia.itens[nome].posologia, new RegExp(`(\\b|a )${h} h|${24 / h} vezes/dia`), `${nome}: ${m.uso}`);
    }
  }
});

test("busca ignora acento e prioriza o início do nome", () => {
  assert.equal(R.buscar(catalogo, "acido fol")[0], "Ácido fólico");
  assert.equal(R.buscar(catalogo, "metro")[0], "Metronidazol");
  assert.equal(R.buscar(catalogo, "", "Cardiovascular").length, 50);
});

test("avisos de classe repetida e associação de risco", () => {
  const avisos = (...n) => R.gerarAvisos(n.map((x) => item(x)), modelos).join(" ");
  assert.match(avisos("Ibuprofeno", "Naproxeno"), /Mesma classe/);
  assert.match(avisos("Ibuprofeno", "Rivaroxabana"), /sangramento/);
  assert.match(avisos("Losartana", "Espironolactona"), /hipercalemia/);
  assert.equal(avisos("Dipirona", "Paracetamol"), "");
});
