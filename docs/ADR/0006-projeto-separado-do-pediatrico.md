# 0006 — Projeto separado do pediátrico

**Situação:** aceita · **Data:** 26/12/2026

## Contexto

Esta pasta começou como cópia do repositório pediátrico e ainda apontava para ele. Um push daqui poderia alterar o site pediátrico.

## Decisão

Remover o git desta pasta e usar um repositório novo no GitHub, a ser criado pelo responsável. O histórico anterior continua no repositório pediátrico, até o commit `85465d5`.

## Consequências

- Os dois sites evoluem sem interferir um no outro.
- Correções no código comum precisam ser levadas de um projeto ao outro à mão.
- Até haver um repositório novo, não há histórico para desfazer alterações.
- Os dois são publicados em `phmrios.github.io`. Cada um usa um prefixo próprio de cache (`receita-adulto-` e `receita-pediatrica-`) e só apaga o que é seu. Não mude esses prefixos.
