// Ficha de cetoacidose diabética no adulto.
// Fonte: consenso ADA/EASD 2024, consultado pela revisão do CCJM 2025;92(3):152.
import { fmt, validarIdade, validarPeso } from "./pagina.js";

export function condutaPotassio(k) {
  if (Number.isNaN(k)) return "K não informado: dosar ANTES de iniciar a insulina.";
  if (k < 3.5) return `K ${fmt(k)}: NÃO iniciar insulina. Repor 10 mmol/h, com monitorização, até K > 3,5.`;
  if (k < 5) return `K ${fmt(k)}: iniciar insulina e repor potássio, se houver diurese. Alvo: 4 a 5.`;
  return `K ${fmt(k)}: iniciar insulina sem repor potássio. Repetir em 2 h e repor quando K < 5.`;
}

export function gerarCAD({ nome, idade, peso, k, ph, cautela, choque }) {
  const erros = [...validarIdade(idade), ...validarPeso(peso)];
  if (!Number.isNaN(k) && (k < 1 || k > 10)) erros.push("O potássio deve estar entre 1 e 10 mmol/L.");
  if (!Number.isNaN(ph) && (ph < 6.5 || ph > 7.8)) erros.push("O pH deve estar entre 6,5 e 7,8.");
  if (erros.length) return { erros };

  const volume = cautela === "sim"
    ? "Doença cardíaca, renal ou fragilidade: alíquotas de 250 mL, reavaliando a cada uma."
    : "Cristaloide 500 a 1.000 mL/h nas primeiras 2 a 4 h; preferir solução balanceada.";
  const bicarbonato = Number.isNaN(ph)
    ? "Bicarbonato: considerar só se pH < 7,0."
    : ph < 7 ? `pH ${fmt(ph, 2)}: considerar bicarbonato e UTI.` : `pH ${fmt(ph, 2)}: bicarbonato não indicado.`;
  const insulina = !Number.isNaN(k) && k < 3.5
    ? `Dose quando K > 3,5: ${fmt(peso * 0.1)} U/h (0,1 U/kg/h).`
    : `Insulina regular IV: ${fmt(peso * 0.1)} U/h (0,1 U/kg/h).`;

  return {
    texto: `FICHA DE CETOACIDOSE DIABÉTICA - ADULTO
Nome: ${nome || "-"} | Idade: ${Number.isNaN(idade) ? "-" : fmt(idade, 0)} | Peso: ${fmt(peso)} kg

[CRITÉRIOS: OS TRÊS]
[ ] Glicemia >= 200 mg/dL ou diabetes conhecido
[ ] Beta-hidroxibutirato >= 3 mmol/L ou cetonúria >= 2+
[ ] pH < 7,3 e/ou bicarbonato < 18 mmol/L
Grave (UTI): pH < 7,0, bicarbonato < 10, beta-hidroxibutirato > 6 ou torpor/coma.

[1. VOLUME]
${choque === "sim" ? "CHOQUE: ressuscitar volume imediatamente, guiado pela perfusão; avaliar vasopressor, UTI e sepse.\n" : ""}${volume}
Depois, ajustar por hemodinâmica, balanço hídrico e sódio.

[2. POTÁSSIO]
${condutaPotassio(k)}

[3. INSULINA]
${insulina}
Glicemia < 250 mg/dL: associar glicose 5 a 10% e manter a insulina.
Não suspender a insulina antes de resolver a cetoacidose.

[4. BICARBONATO E FOSFATO]
${bicarbonato}
Fosfato: considerar só se < 1,0 mmol/L.

[5. MONITORIZAÇÃO]
Glicemia capilar: a cada 1 a 2 h.
Potássio: antes da insulina, após 2 h e depois a cada 4 h.
Eletrólitos, creatinina, pH venoso e cetona: a cada 4 h.
Procurar a causa: infecção, falha de insulina, infarto, iSGLT2.

[6. RESOLUÇÃO E TRANSIÇÃO]
Glicemia < 200 mg/dL, beta-hidroxibutirato < 0,6 mmol/L e pH >= 7,3 ou bicarbonato >= 18.
Aplicar insulina basal SC 1 a 2 h antes de desligar a infusão.

Glicemias: ____ ____ ____ ____ ____ ____
Potássio:  ____ ____ ____ ____`,
  };
}
