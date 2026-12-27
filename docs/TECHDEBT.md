# TECHDEBT

> **Quais problemas técnicos precisam de correção?**

| ID | Prioridade | Problema | Correção sugerida |
|---|---|---|---|
| TD-01 | Média | Menu e cabeçalho repetidos em 5 páginas | Gerar o menu por script, se surgirem mais páginas |
| TD-02 | Média | A tela não tem testes em `npm test`; foi verificada por um roteiro avulso no Chrome | Incluir testes de tela no projeto |
| TD-03 | Média | Mudar uma dose no guia não atualiza `modelos.json` | Conferir à mão; o teste compara só os intervalos |
| TD-04 | Baixa | `VERSAO` em `sw.js` é alterada à mão | Automatizar ao publicar |
| TD-05 | Baixa | Mudar os dias refaz o texto de uso e descarta edições feitas nele | Avisar ou preservar a edição |
