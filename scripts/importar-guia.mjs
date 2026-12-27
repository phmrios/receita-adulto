// Lê docs/Medicamentos_600.md e gera data/guia.json.  Uso: npm run guia
import { readFileSync, writeFileSync } from "node:fs";

const raiz = new URL("../", import.meta.url);
const texto = readFileSync(new URL("docs/Medicamentos_600.md", raiz), "utf8");
const guia = { cuidados: {}, itens: {} };
let secao = "";

for (const linha of texto.split("\n")) {
  const titulo = linha.match(/^## \d{2}\. (.+)$/);
  if (titulo) secao = titulo[1].trim();
  else if (linha.startsWith("## ")) secao = "";
  if (secao && linha.startsWith("> ")) guia.cuidados[secao] = linha.slice(2).trim();
  if (!/^\| \d{3} \|/.test(linha)) continue;

  const colunas = linha.trim().slice(1, -1).split("|").map((c) => c.trim().replaceAll("**", ""));
  if (colunas.length !== 5 || !secao) throw new Error(`Linha fora do formato: ${linha}`);
  const [numero, celula, apresentacao, indicacao, posologia] = colunas;
  const link = celula.match(/^\[(.+?)\]\((https:\/\/.+)\)$/);
  const nome = link ? link[1] : celula;
  if (guia.itens[nome]) throw new Error(`Medicamento repetido: ${nome}`);
  guia.itens[nome] = { numero: Number(numero), secao, apresentacao, indicacao, posologia, ...(link && { link: link[2] }) };
}
writeFileSync(new URL("data/guia.json", raiz), `${JSON.stringify(guia, null, 2)}\n`);
console.log(`${Object.keys(guia.itens).length} medicamentos importados.`);
