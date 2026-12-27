# 0004 — Arredondamento e dose alvo

**Situação:** substituída pelo [ADR 0008](0008-modelos-prontos-e-editaveis.md): não há mais cálculo por peso na receita · **Data da decisão:** 23/10/2026

## Contexto

Arredondar para mL inteiro gerava erros grandes em crianças pequenas. O responsável pediu passos de meio mL e deixou a escolha da dose dentro da faixa a critério técnico.

## Decisão

| Forma | Arredondamento |
|---|---|
| mL | 0,5 mL; abaixo de 1 mL, 0,1 mL |
| Gotas | Inteiras |
| Comprimido | Metades |
| Cápsula ou `fracionavel: false` | Inteiras |

- O arredondamento vai para o valor **mais próximo**, não sempre para cima.
- Sem `alvo_mgkg`, usa-se a média da faixa.
- Se o arredondamento de um sólido passar da dose calculada em mais de 25%, o item vira aviso.

## Consequências

- As doses são fáceis de medir, e a dose real aparece na conferência.
- O arredondamento vem depois do teto e pode ultrapassá-lo um pouco (TD-05).
- Em adultos, com doses fixas, essas regras devem ser menos usadas.
