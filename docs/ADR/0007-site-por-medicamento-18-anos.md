# 0007 — Site organizado por medicamento, a partir de 18 anos

**Situação:** aceita · **Data:** 26/12/2026

## Contexto

A versão pediátrica parte dos sintomas: cada um traz uma lista de medicamentos. O responsável definiu que o site adulto será diferente.

## Decisão

- O site parte dos **medicamentos**, sem sintomas nem condições.
- A idade mínima é **18 anos**.

## Consequências

- `data/sintomas.json`, a lista de sintomas da tela e a parte de `gerarPrescricao` que os percorre deixam de ser necessários.
- O critério de dose adulta (12 anos ou 40 kg), as regras pediátricas e a checagem de peso por idade também saem.
- O cálculo por medicamento (`calcularMedicamento`) pode ser reaproveitado.
- O funcionamento da tela e as referências das doses ainda serão definidos.
