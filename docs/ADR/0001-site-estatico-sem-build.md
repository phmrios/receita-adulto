# 0001 — Site estático, sem build nem dependências

**Situação:** aceita (herdada) · **Registrada em:** 26/12/2026

## Contexto

O site é usado por um grupo pequeno, não guarda dados e só faz cálculos. O motivo original não foi documentado; o texto abaixo descreve o que se observa no código.

## Decisão

Usar HTML, CSS e módulos ES puros. Os testes usam apenas o executor nativo do Node.js.

## Consequências

- Pode ser hospedado em qualquer servidor de arquivos.
- Não há pacotes para atualizar.
- Menu, cabeçalho e rodapé são repetidos em cada página (TD-02).
- Não funciona abrindo o arquivo direto do computador (`file://`).
