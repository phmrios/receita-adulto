// Tela da receita.
import * as R from "./receita.js";
import { mostrarLista, mostrarMensagem, ligarBotoesDeSaida } from "./comum.js";

const LIMITE_RESULTADOS = 40;
const $ = (id) => document.getElementById(id);

function el(tag, props = {}, ...filhos) {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...filhos);
  return e;
}

export function iniciar(catalogo, modelos, guia) {
  let itens = []; // { id, indice, ...campos da receita }
  let proximoId = 1;

  const modeloDe = (item) => modelos[item.nome]?.modelos[item.indice];

  function atualizarReceita() {
    const idade = parseFloat($("idade").value);
    const menor = !isNaN(idade) && idade < R.IDADE_MINIMA;
    mostrarMensagem($("erro-idade"), menor ? "Este site é só para pacientes com 18 anos ou mais." : "");
    $("resultado").textContent = menor ? "" : R.gerarReceita(itens);
    mostrarLista($("avisos"), menor ? [] : R.gerarAvisos(itens, modelos), "aviso");
    $("limpar").hidden = itens.length === 0;
    $("vazio").hidden = itens.length > 0;
  }

  function campo(item, chave, rotulo, multilinha) {
    const id = `${chave}-${item.id}`;
    const input = el(multilinha ? "textarea" : "input", { id, value: item[chave] });
    if (multilinha) input.rows = 3;
    input.addEventListener("input", () => {
      item[chave] = input.value;
      atualizarReceita();
    });
    return el("div", { className: "campo" }, el("label", { htmlFor: id, textContent: rotulo }), input);
  }

  // Esquema do guia, só para consulta: não entra na receita.
  function painelGuia(nome) {
    const g = guia.itens[nome];
    if (!g) return "";
    const painel = el("details", { className: "guia", open: !modelos[nome] },
      el("summary", { textContent: `Guia: ${g.indicacao}` }),
      el("p", { textContent: g.posologia }),
      el("p", { className: "nota", textContent: `Apresentação: ${g.apresentacao}` }),
      el("p", { className: "nota", textContent: guia.cuidados[g.secao] }));
    if (g.link) {
      painel.append(el("a", { href: g.link, target: "_blank", rel: "noopener", textContent: "Abrir referência" }));
    }
    return painel;
  }

  function cartao(item, posicao) {
    const med = modelos[item.nome];
    const modelo = modeloDe(item);
    const li = el("li", { className: "cartao" });

    const remover = el("button", { type: "button", className: "secundario", textContent: "Remover" });
    remover.setAttribute("aria-label", `Remover ${item.nome}`);
    remover.addEventListener("click", () => {
      itens = itens.filter((i) => i !== item);
      desenhar();
      $("busca").focus();
    });
    li.append(el("div", { className: "cartao-topo" }, el("h3", { textContent: `${posicao + 1}. ${item.nome}` }), remover));

    if (!med) {
      li.append(el("p", { className: "nota", textContent: "Sem modelo cadastrado. Preencha os campos." }));
    } else {
      if (!med.revisado) li.append(el("p", { className: "nota", textContent: modelo.fonte === "guia"
        ? "Rascunho baseado no guia, ainda não revisado."
        : "Rascunho sem fonte, ainda não revisado. Confira com atenção." }));
      if (med.modelos.length > 1) {
        const id = `modelo-${item.id}`;
        const sel = el("select", { id });
        med.modelos.forEach((m, i) => {
          const texto = m.uso.replace("{dias}", m.dias);
          sel.append(new Option(`${m.apresentacao} — ${texto}`, i, false, i === item.indice));
        });
        sel.addEventListener("change", () => {
          item.indice = Number(sel.value);
          Object.assign(item, R.criarItem(item.nome, modeloDe(item)));
          desenhar();
          $(id).focus();
        });
        li.append(el("label", { htmlFor: id, textContent: "Modelo" }), sel);
      }
    }

    const quantidade = campo(item, "quantidade", "Quantidade");
    const uso = campo(item, "uso", "Uso", true);
    const linha = el("div", { className: "linha" }, campo(item, "apresentacao", "Apresentação"), quantidade);

    if (R.permiteDias(modelo)) {
      const id = `dias-${item.id}`;
      const dias = el("input", { id, type: "number", min: 1, max: 180, step: 1, value: item.dias });
      dias.addEventListener("input", () => {
        const novo = R.criarItem(item.nome, modelo, Number(dias.value));
        Object.assign(item, { dias: novo.dias, quantidade: novo.quantidade, uso: novo.uso });
        quantidade.querySelector("input").value = item.quantidade;
        uso.querySelector("textarea").value = item.uso;
        atualizarReceita();
      });
      linha.append(el("div", { className: "campo campo-curto" }, el("label", { htmlFor: id, textContent: "Dias" }), dias));
    }
    li.append(linha, uso, painelGuia(item.nome));

    if (med?.alerta) li.append(el("p", { className: "mensagem mensagem-aviso", textContent: med.alerta }));
    if (med?.receituario) li.append(el("p", { className: "nota", textContent: R.RECEITUARIOS[med.receituario] }));
    return li;
  }

  function desenhar() {
    $("itens").replaceChildren(...itens.map(cartao));
    desenharResultados();
    atualizarReceita();
  }

  function adicionar(nome) {
    const item = { id: proximoId++, indice: 0, ...R.criarItem(nome, modelos[nome]?.modelos[0]) };
    itens.push(item);
    $("busca").value = "";
    desenhar();
    $("busca").focus();
  }

  function desenharResultados() {
    const termo = $("busca").value;
    const grupo = $("grupo").value;
    const lista = $("resultados-busca");
    if (!termo.trim() && !grupo) {
      lista.replaceChildren();
      $("contagem").textContent = "";
      return;
    }
    const achados = R.buscar(catalogo, termo, grupo);
    const visiveis = achados.slice(0, LIMITE_RESULTADOS);
    lista.replaceChildren(
      ...visiveis.map((nome) => {
        const jaTem = itens.some((i) => i.nome === nome);
        const estado = jaTem ? "adicionado" : modelos[nome] ? "com modelo" : "preencher";
        const b = el("button", { type: "button", className: "opcao", disabled: jaTem },
          el("span", { textContent: nome }), el("small", { textContent: estado }));
        b.addEventListener("click", () => adicionar(nome));
        return el("li", {}, b);
      }),
    );
    $("contagem").textContent = achados.length === 0
      ? "Nenhum medicamento encontrado."
      : achados.length > visiveis.length
        ? `Mostrando ${visiveis.length} de ${achados.length}. Digite mais letras para filtrar.`
        : `${achados.length} ${achados.length === 1 ? "medicamento" : "medicamentos"}.`;
  }

  for (const g of catalogo) $("grupo").append(new Option(g.grupo, g.grupo));
  $("busca").addEventListener("input", desenharResultados);
  $("grupo").addEventListener("change", desenharResultados);
  $("idade").addEventListener("input", atualizarReceita);
  $("limpar").addEventListener("click", () => {
    itens = [];
    $("idade").value = "";
    desenhar();
  });
  ligarBotoesDeSaida();
  desenhar();
}
