// Ficha de parada e arritmias no adulto.
// Fonte: AHA, algoritmos de ACLS 2025 (JN-2788, 12/2025).
import { fmt, validarIdade, validarPeso } from "./pagina.js";

export function dosesPorPeso(peso) {
  return {
    lidocaina1: [peso, peso * 1.5],
    lidocaina2: [peso * 0.5, peso * 0.75],
    dopamina: [peso * 5, peso * 20], // mcg/min
  };
}

export function gerarACLS({ nome, idade, peso }) {
  const erros = [...validarIdade(idade), ...validarPeso(peso, false)];
  if (erros.length) return { erros };
  const d = Number.isNaN(peso) ? null : dosesPorPeso(peso);
  const faixa = ([a, b], un) => (d ? ` = ${fmt(a)} a ${fmt(b)} ${un}` : "");
  const v = (chave, un) => (d ? faixa(d[chave], un) : "");

  return {
    texto: `FICHA DE ACLS - ADULTO
Nome: ${nome || "-"} | Idade: ${Number.isNaN(idade) ? "-" : fmt(idade, 0)} | Peso: ${d ? `${fmt(peso)} kg` : "-"}

[RCP]
- Comprimir pelo menos 5 cm, 100 a 120/min, com retorno completo do tórax.
- Sem via aérea avançada: 30:2.
- Com via aérea avançada: 1 ventilação a cada 6 s, compressões contínuas.
- Trocar quem comprime a cada 2 min. Usar capnografia contínua.

[FV / TV SEM PULSO]
- Choque bifásico: energia do fabricante (ex.: 120 a 200 J no primeiro).
  Se desconhecida, usar a máxima. Seguintes: igual ou maior.
- Choque monofásico: 360 J.
- Adrenalina 1 mg IV/IO a cada 3 a 5 min, após o 2º choque.
- Após o 3º choque, amiodarona OU lidocaína:
  Amiodarona: 300 mg em bolus; 2ª dose de 150 mg.
  Lidocaína: 1 a 1,5 mg/kg${v("lidocaina1", "mg")}; 2ª dose 0,5 a 0,75 mg/kg${v("lidocaina2", "mg")}.

[ASSISTOLIA / AESP]
- Adrenalina 1 mg IV/IO o quanto antes; repetir a cada 3 a 5 min.
- Não chocar. Checar o ritmo a cada 2 min.

[CAUSAS REVERSÍVEIS]
[ ] Hipovolemia       [ ] Pneumotórax hipertensivo
[ ] Hipóxia           [ ] Tamponamento cardíaco
[ ] Acidose           [ ] Toxinas
[ ] Hipo/hipercalemia [ ] Trombose pulmonar
[ ] Hipotermia        [ ] Trombose coronariana

[BRADICARDIA COM INSTABILIDADE]
- Atropina 1 mg IV; repetir a cada 3 a 5 min; máximo de 3 mg.
- Se não responder: marca-passo transcutâneo e/ou infusão:
  Dopamina: 5 a 20 mcg/kg/min${v("dopamina", "mcg/min")}.
  Adrenalina: 2 a 10 mcg/min.

[TAQUICARDIA COM PULSO]
- Instável: cardioversão sincronizada, com sedação se possível.
  Energia recomendada pelo aparelho; se desconhecida, a máxima.
- Regular de QRS estreito: adenosina 6 mg IV rápido + flush; 2ª dose 12 mg.
- QRS largo estável: amiodarona 150 mg em 10 min; depois 1 mg/min por 6 h.

[APÓS O RETORNO DA CIRCULAÇÃO]
- SpO2 90 a 98% | PaCO2 35 a 45 mmHg | PAM >= 65 mmHg
- ECG de 12 derivações.
- Se não obedece a comandos: controle de temperatura entre 32 e 37,5 °C.
- Evitar glicemia < 70 ou > 180 mg/dL.

HORÁRIOS
Início da RCP: ____ | Choques: ____ ____ ____ ____
Adrenalina: ____ ____ ____ ____ | Antiarrítmico: ____ ____
Retorno da circulação: ____`,
  };
}
