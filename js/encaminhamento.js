// Encaminhamento da urgência para a Atenção Primária (APS).
import { validarIdade } from "./pagina.js";

export function gerarEncaminhamento({ nome, idade, diagnostico, conduta }) {
  const erros = validarIdade(idade);
  if (erros.length) return { erros };
  const paciente = [nome || "o(a) paciente", Number.isNaN(idade) ? "" : `(${idade} anos)`].filter(Boolean).join(" ");
  const partes = [
    "Ao colega médico da Atenção Primária,",
    `Encaminho ${paciente}, atendido(a) nesta unidade por quadro clínico sem critérios de urgência ou emergência, em bom estado geral, estável e sem sinais de gravidade.`,
  ];
  if (diagnostico) partes.push(`Hipótese diagnóstica / queixa: ${diagnostico}`);
  if (conduta) partes.push(`Conduta realizada: ${conduta}`);
  partes.push("Oriento seguimento na unidade de referência para continuidade do cuidado, observação evolutiva e eventuais ajustes terapêuticos.", "Atenciosamente,");
  return { texto: partes.join("\n\n") };
}
