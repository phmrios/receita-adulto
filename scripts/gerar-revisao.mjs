// Gera docs/REVISAO_DOSES.md a partir do cadastro.  Uso: npm run revisao
// [x] em um item = errado. [x] em GRUPO CONFERIDO = o restante do grupo está certo.
// Não sobrescreve um arquivo que já tenha marcações [x], a menos que receba --forcar.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { criarItem } from "../js/receita.js";

const raiz = new URL("../", import.meta.url);
const ler = (p) => JSON.parse(readFileSync(new URL(p, raiz), "utf8"));
const destino = new URL("docs/REVISAO_DOSES.md", raiz);
if (!process.argv.includes("--forcar") && existsSync(destino) && /^- \[x\]/im.test(readFileSync(destino, "utf8"))) {
  console.error("O arquivo já tem itens marcados. Aplique-os ao cadastro antes, ou use --forcar.");
  process.exit(1);
}
const [catalogo, modelos, guia] = ["data/catalogo.json", "data/modelos.json", "data/guia.json"].map(ler);
const meds = Object.values(modelos);
const posologias = meds.flatMap((m) => m.modelos);
const linhas = [
  "# REVISÃO DAS DOSES", "",
  "1. Marque `[x]` só no que estiver **errado** e escreva a correção na mesma linha.",
  "2. O que estiver certo, deixe sem marcar.",
  "3. Ao terminar um grupo, marque `[x]` em **GRUPO CONFERIDO**, no fim dele. Só então os itens sem marca são considerados certos.", "",
  `São ${meds.length} medicamentos e ${posologias.length} posologias. ${meds.filter((m) => m.revisado).length} medicamentos revisados.`, "",
  "- **Guia:** a dose segue `Medicamentos_600.md`. Quando o guia diz só \"curto prazo\" ou não traz duração, o número de dias foi sugerido pelo Claude.",
  "- **⚠️ Sem fonte:** a posologia foi redigida pelo Claude e não está no guia. Confira com mais atenção.", "",
];
for (const g of catalogo) {
  const nomes = g.medicamentos.filter((n) => modelos[n]);
  if (!nomes.length) continue;
  linhas.push(`## ${g.grupo}`, "");
  for (const nome of nomes) {
    linhas.push(`**${nome}**${guia.itens[nome] ? ` · guia: ${guia.itens[nome].indicacao}. ${guia.itens[nome].posologia}` : ""}`, "");
    for (const m of modelos[nome].modelos) {
      const i = criarItem(nome, m);
      linhas.push(`- [ ] ${modelos[nome].revisado ? "✅ Revisado · " : ""}${m.fonte === "guia" ? "Guia" : "⚠️ Sem fonte"} · ${i.apresentacao} (${i.quantidade}): ${i.uso}`);
    }
    linhas.push("");
  }
  linhas.push(`- [ ] **GRUPO CONFERIDO: ${g.grupo}**`, "");
}
writeFileSync(destino, `${linhas.join("\n").trim()}\n`);
console.log(`${posologias.length} posologias listadas.`);
