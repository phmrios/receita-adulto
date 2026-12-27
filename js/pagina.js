// Liga o formulário de uma ficha à função que gera o texto.
import { mostrarLista, ligarBotoesDeSaida } from "./comum.js";

export const fmt = (n, casas = 1) => Number(n).toLocaleString("pt-BR", { maximumFractionDigits: casas });

export function validarPeso(peso, obrigatorio = true) {
  if (Number.isNaN(peso)) return obrigatorio ? ["Informe o peso em kg."] : [];
  return peso < 30 || peso > 300 ? ["O peso deve estar entre 30 e 300 kg."] : [];
}

export function validarIdade(idade) {
  if (Number.isNaN(idade)) return [];
  return idade < 18 || idade > 120 ? ["Este site é só para pacientes com 18 anos ou mais."] : [];
}

// gerar(dados) devolve { erros } ou { texto }.
export function ligarFicha(gerar) {
  const form = document.getElementById("ficha");
  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const dados = {};
    for (const c of form.elements) {
      if (c.name) dados[c.name] = c.type === "number" ? parseFloat(c.value) : c.value.trim();
    }
    const { erros = [], texto = "" } = gerar(dados);
    mostrarLista(document.getElementById("mensagem-form"), erros, "erro");
    document.getElementById("saida").textContent = texto;
  });
  ligarBotoesDeSaida();
}
