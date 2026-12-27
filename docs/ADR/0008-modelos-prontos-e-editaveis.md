# 0008 — Modelos prontos e campos editáveis

**Situação:** aceita · **Data:** 26/12/2026

## Contexto

O responsável enviou 600 medicamentos, o formato da receita e as regras de escrita, sem doses nem referências. Muitos itens são de uso hospitalar, injetável ou de especialista.

## Decisão

- Os 600 ficam em `data/catalogo.json` e podem ser incluídos na receita.
- Um primeiro lote, de uso ambulatorial comum, tem posologia em `data/modelos.json`, marcada como não revisada.
- Quem não tem modelo entra com campos vazios. A receita mostra `[PREENCHER]`; o item nunca some.
- Todos os campos podem ser editados antes de copiar.
- Alertas aparecem só na tela, para manter a receita objetiva.

## Consequências

- O site já é utilizável para testes, mas depende da revisão em `REVISAO_DOSES.md`.
- Não se inventa dose para medicamento de risco sem referência.
