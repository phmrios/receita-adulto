import { validarCadastro } from "./receita.js";
import { iniciar } from "./ui.js";
import { mostrarLista, mostrarMensagem } from "./comum.js";

async function carregar(arquivo) {
  const resp = await fetch(new URL(`../data/${arquivo}`, import.meta.url));
  if (!resp.ok) throw new Error(`${arquivo}: ${resp.status}`);
  return resp.json();
}

const erro = document.getElementById("erro-cadastro");
try {
  const [catalogo, modelos, guia] = await Promise.all(
    ["catalogo.json", "modelos.json", "guia.json"].map(carregar),
  );
  const problemas = validarCadastro(catalogo, modelos);
  if (problemas.length) mostrarLista(erro, ["Problemas no cadastro:", ...problemas], "erro");
  iniciar(catalogo, modelos, guia);
} catch (e) {
  console.error(e);
  mostrarMensagem(erro, "Não foi possível carregar os medicamentos. Abra o site pelo endereço da internet, não pelo arquivo, ou verifique a conexão.", "erro");
}
