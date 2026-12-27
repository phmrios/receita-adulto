// Monta a receita em texto puro. Funções sem acesso à tela, para poder testar.

export const IDADE_MINIMA = 18;
export const PREENCHER = "[PREENCHER]";

export const RECEITUARIOS = {
  controle_especial: "Receita de Controle Especial (2 vias). Informe a quantidade, mesmo em uso contínuo.",
  notificacao_b: "Notificação de Receita B (azul). Informe a quantidade.",
  notificacao_b2: "Notificação de Receita B2 (azul). Informe a quantidade.",
  notificacao_a: "Notificação de Receita A (amarela). Informe a quantidade.",
  retencao: "Receita em 2 vias, com retenção.",
  antimicrobiano: "Antimicrobiano: receita em 2 vias, com retenção.",
};

// Classes em que é comum usar mais de um medicamento.
const CLASSES_COMBINAVEIS = new Set([
  "Analgésico simples", "Antiagregante", "Antiepiléptico", "Antiparkinsoniano", "Vitamina",
]);

// Associações de risco entre classes. Lista curta: não substitui um verificador de interações.
const ASSOCIACOES = [
  ["Anti-inflamatório", "Anticoagulante", "risco alto de sangramento"],
  ["Anti-inflamatório", "Antiagregante", "maior risco de sangramento"],
  ["Anti-inflamatório", "Bloqueador do sistema renina-angiotensina", "risco de lesão renal"],
  ["Anticoagulante", "Antiagregante", "maior risco de sangramento"],
  ["Antagonista da aldosterona", "Bloqueador do sistema renina-angiotensina", "risco de hipercalemia"],
  ["Reposição de potássio", "Bloqueador do sistema renina-angiotensina", "risco de hipercalemia"],
  ["Reposição de potássio", "Antagonista da aldosterona", "risco de hipercalemia"],
  ["Fibrato", "Estatina", "maior risco de lesão muscular"],
  ["Relaxante muscular", "Sedativo ou hipnótico", "sedação somada"],
  ["Opioide", "Relaxante muscular", "sedação somada e risco de depressão respiratória"],
  ["Sulfonamida", "Bloqueador do sistema renina-angiotensina", "risco de hipercalemia"],
  ["Opioide", "Sedativo ou hipnótico", "risco de depressão respiratória"],
  ["Opioide", "Gabapentinoide", "risco de depressão respiratória"],
  ["Opioide", "Antidepressivo", "risco de síndrome serotoninérgica e convulsão"],
];

export function semAcento(s) {
  return s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

export function buscar(catalogo, termo, grupo = "") {
  const t = semAcento(termo.trim());
  return catalogo
    .filter((g) => !grupo || g.grupo === grupo)
    .flatMap((g) => g.medicamentos)
    .filter((nome) => semAcento(nome).includes(t))
    .sort((a, b) => {
      const inicio = (n) => (semAcento(n).startsWith(t) ? 0 : 1);
      return inicio(a) - inicio(b) || a.localeCompare(b, "pt-BR");
    });
}

const plural = (n, unidade) => `${n} ${n > 1 ? `${unidade}s` : unidade}`;

export function diasValidos(dias) {
  return Number.isInteger(dias) && dias >= 1 && dias <= 180;
}

export function calcularQuantidade(modelo, dias = modelo.dias) {
  if (modelo.tipo === "continuo") return "USO CONTÍNUO";
  if (modelo.quantidade) return modelo.quantidade;
  if (!diasValidos(dias)) return "";
  const total = modelo.por_dia * dias;
  if (modelo.frasco_ml) {
    return `${plural(Math.ceil(total / modelo.frasco_ml), "frasco")} de ${modelo.frasco_ml} mL`;
  }
  return plural(total, modelo.unidade);
}

export const permiteDias = (modelo) => Boolean(modelo?.uso.includes("{dias}"));

function textoUso(modelo, dias) {
  if (!permiteDias(modelo)) return modelo.uso;
  if (!diasValidos(dias)) return "";
  return modelo.uso.replace("{dias} dias", dias === 1 ? "1 dia" : `${dias} dias`);
}

// Cria um item da receita. Sem modelo, os campos ficam vazios para preenchimento.
export function criarItem(nome, modelo, dias = modelo?.dias) {
  if (!modelo) return { nome, apresentacao: "", quantidade: "", uso: "" };
  return {
    nome,
    dias,
    apresentacao: modelo.apresentacao,
    quantidade: calcularQuantidade(modelo, dias),
    uso: textoUso(modelo, dias),
  };
}

export const itemIncompleto = (i) =>
  !i.apresentacao.trim() || !i.quantidade.trim() || !i.uso.trim();

const umaLinha = (s) => s.replace(/\s+/g, " ").trim() || PREENCHER;

// As quantidades ficam alinhadas na mesma coluna.
export function gerarReceita(itens) {
  const inicios = itens.map(
    (i, n) => `${n + 1}. ${i.nome.toUpperCase()} ${umaLinha(i.apresentacao)} `,
  );
  const coluna = Math.max(0, ...inicios.map((s) => s.length)) + 20;
  return itens
    .map((i, n) => {
      const recuo = " ".repeat(`${n + 1}. `.length);
      return `${inicios[n].padEnd(coluna, "-")} ${umaLinha(i.quantidade)}\n${recuo}USO: ${umaLinha(i.uso)}`;
    })
    .join("\n\n");
}

export function gerarAvisos(itens, modelos) {
  const avisos = [];
  for (const i of itens.filter(itemIncompleto)) {
    avisos.push(`${i.nome}: há campos para preencher.`);
  }
  const comClasse = itens
    .map((i) => ({ nome: i.nome, classe: modelos[i.nome]?.classe }))
    .filter((i) => i.classe);

  const porClasse = Map.groupBy(comClasse, (i) => i.classe);
  for (const [classe, lista] of porClasse) {
    if (lista.length > 1 && !CLASSES_COMBINAVEIS.has(classe)) {
      avisos.push(`Mesma classe (${classe}): ${lista.map((i) => i.nome).join(", ")}.`);
    }
  }
  for (const [a, b, risco] of ASSOCIACOES) {
    if (porClasse.has(a) && porClasse.has(b)) {
      const nomes = [...porClasse.get(a), ...porClasse.get(b)].map((i) => i.nome);
      avisos.push(`${nomes.join(" + ")}: ${risco}.`);
    }
  }
  return avisos;
}

export function validarCadastro(catalogo, modelos) {
  const problemas = [];
  const nomes = catalogo.flatMap((g) => g.medicamentos);
  const vistos = new Set();
  for (const n of nomes) {
    if (vistos.has(n)) problemas.push(`${n}: repetido no catálogo.`);
    vistos.add(n);
  }
  for (const [nome, med] of Object.entries(modelos)) {
    if (!vistos.has(nome)) problemas.push(`${nome}: tem modelo, mas não está no catálogo.`);
    if (!med.classe) problemas.push(`${nome}: sem classe.`);
    if (med.receituario && !RECEITUARIOS[med.receituario]) problemas.push(`${nome}: receituário desconhecido.`);
    if (!med.modelos?.length) problemas.push(`${nome}: sem modelos.`);
    for (const m of med.modelos ?? []) {
      if (!["continuo", "determinado", "necessario"].includes(m.tipo)) problemas.push(`${nome}: tipo inválido.`);
      if (!["guia", null].includes(m.fonte)) problemas.push(`${nome}: fonte inválida.`);
      if (!m.apresentacao || !m.uso) problemas.push(`${nome}: apresentação ou uso vazio.`);
      if (m.tipo === "determinado" && !m.quantidade && !(m.unidade && m.por_dia > 0 && diasValidos(m.dias))) {
        problemas.push(`${nome}: faltam dados para calcular a quantidade.`);
      }
      if (m.tipo === "necessario" && !m.quantidade) problemas.push(`${nome}: falta a quantidade.`);
    }
  }
  return problemas;
}
