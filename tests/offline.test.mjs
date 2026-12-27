import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

test("sw.js lista todos os arquivos do site, e só eles", () => {
  const raiz = new URL("../", import.meta.url);
  const sw = readFileSync(new URL("sw.js", raiz), "utf8");
  const lista = [...sw.matchAll(/^ {2}"([^"]+)",$/gm)].map((m) => m[1]).filter((x) => x !== "./");
  const reais = ["index.html"];
  for (const pasta of ["paginas", "css", "assets", "js", "data"]) {
    for (const f of readdirSync(new URL(`${pasta}/`, raiz))) if (!f.startsWith(".")) reais.push(`${pasta}/${f}`);
  }
  assert.deepEqual(lista.sort(), reais.sort());
});
