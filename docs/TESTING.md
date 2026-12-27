# TESTING

> **Como verificar o funcionamento?**

## Testes automáticos

```bash
npm test
```

Precisa do Node.js 21 ou mais recente (verificado na versão 26). Em 26/12/2026: **22 testes, 22 passando**.

| Arquivo | O que confere |
|---|---|
| `receita.test.mjs` | Cadastro, formato, quantidades, padronização dos textos, busca, avisos e coerência com o guia |
| `fichas.test.mjs` | Idade mínima, ACLS, CAD, Hidratação e Encaminhamento |
| `offline.test.mjs` | Lista de arquivos do modo offline |

Os testes conferem contas e formato. **Não conferem se a posologia está clinicamente correta.**

## Teste manual

```bash
python3 -m http.server 8000
```

Em <http://localhost:8000>:

- [ ] Buscar "losartana" e adicionar mostra "USO CONTÍNUO"
- [ ] Cefalexina com 10 dias mostra 40 cápsulas
- [ ] Morfina aparece com `[PREENCHER]`
- [ ] Idade 17 bloqueia a receita
- [ ] Copiar e imprimir funcionam em todas as páginas
- [ ] Hidratação com choque mostra o Plano C
- [ ] CAD com potássio 3,2 manda não iniciar insulina
- [ ] Com o servidor parado, todas as páginas ainda abrem

## Antes de publicar

- [ ] Testes automáticos e manuais passando
- [ ] Posologias e fichas revisadas por médico
- [ ] `VERSAO` aumentada em `sw.js`
- [ ] Repositório conferido: não pode ser o pediátrico
