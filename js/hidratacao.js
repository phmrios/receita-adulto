// Reidratação do adulto com diarreia (planos A, B e C da OMS).
import { fmt, validarIdade, validarPeso } from "./pagina.js";

export function gerarHidratacao({ idade, peso, estado, choque, cautela }) {
  const erros = [...validarIdade(idade), ...validarPeso(peso)];
  if (erros.length) return { erros };

  const grave = choque === "sim" || estado === "grave";
  let plano;
  if (grave) {
    plano = `${choque === "sim" ? "CHOQUE INFORMADO: tratar como desidratação grave.\nAvaliar outras causas, como sepse, sangramento e causa cardíaca.\n\n" : ""}PLANO C - DESIDRATAÇÃO GRAVE
Ringer lactato IV; se não houver, SF 0,9%.
Total: ${fmt(peso * 100, 0)} mL (100 mL/kg)
Fase 1: ${fmt(peso * 30, 0)} mL em 30 min (30 mL/kg)
Fase 2: ${fmt(peso * 70, 0)} mL em 2 h 30 min (70 mL/kg)
Reavaliar após a fase 1; repeti-la se persistirem sinais de gravidade.
Iniciar SRO assim que o paciente conseguir beber.`;
  } else if (estado === "alguma") {
    plano = `PLANO B - ALGUMA DESIDRATAÇÃO
SRO por via oral, na unidade de saúde.
Total: ${fmt(peso * 75, 0)} mL em 4 h (75 mL/kg)
Oferecer em pequenos volumes e reavaliar ao final.
Se piorar ou não tolerar a via oral, reavaliar para o Plano C.`;
  } else {
    plano = `PLANO A - SEM DESIDRATAÇÃO
Tratamento em casa: SRO após cada evacuação líquida, à vontade.
Manter a alimentação e aumentar os líquidos.
Retornar se houver sangue nas fezes, febre, vômitos persistentes, tontura ou pouca urina.`;
  }
  const alerta = cautela === "sim"
    ? "\n\nATENÇÃO: doença cardíaca, renal ou fragilidade. O volume calculado pode ser excessivo.\nUsar alíquotas menores e reavaliar congestão a cada uma."
    : "";
  return { texto: `REIDRATAÇÃO - ADULTO COM DIARREIA (${fmt(peso)} kg)\n\n${plano}${alerta}` };
}
