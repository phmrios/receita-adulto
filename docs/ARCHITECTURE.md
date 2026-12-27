# ARCHITECTURE

> **Como o sistema está estruturado?**

Site estático em HTML, CSS e JavaScript (módulos ES). Não tem servidor próprio, banco de dados, build ou dependências. Tudo é calculado no navegador.

## Estrutura

```text
├── index.html              Receita
├── sw.js                   Modo offline
├── paginas/                acls, cad, hidratacao, encaminhamento
├── js/
│   ├── main.js             Carrega o cadastro e inicia a receita
│   ├── ui.js               Tela da receita
│   ├── receita.js          Regras da receita, sem acesso à tela
│   ├── pagina.js           Formulário comum às fichas
│   ├── acls.js  cad.js  hidratacao.js  encaminhamento.js
│   └── comum.js            Mensagens, copiar, imprimir, registro do modo offline
├── data/
│   ├── catalogo.json       608 medicamentos em 12 grupos
│   ├── modelos.json        Posologias prontas
│   └── guia.json           Gerado de docs/Medicamentos_600.md
├── scripts/                importar-guia, gerar-revisao
├── css/  assets/  tests/  docs/
```

## Fluxo da receita

1. `main.js` carrega os três JSON e chama `validarCadastro`.
2. `ui.js` busca no catálogo e mantém a lista de itens escolhidos.
3. `criarItem` preenche o item a partir do modelo, ou o deixa vazio.
4. `gerarReceita` monta o texto; `gerarAvisos` aponta campos vazios, classes repetidas e algumas associações de risco.

## Modelo de medicamento

```json
"Cefalexina": {
  "classe": "Cefalosporina",
  "receituario": "antimicrobiano",
  "revisado": false,
  "alerta": "Texto mostrado só na tela.",
  "modelos": [{
    "apresentacao": "500 mg cápsula",
    "fonte": "guia",
    "tipo": "determinado",
    "unidade": "cápsula",
    "por_dia": 4,
    "dias": 7,
    "uso": "Tome 1 cápsula por via oral, a cada 6 horas, por {dias} dias."
  }]
}
```

| Campo | Uso |
|---|---|
| `fonte` | `guia` ou `null` (sem fonte) |
| `tipo` | `continuo`, `determinado` ou `necessario` |
| `por_dia` | Total de unidades por dia; multiplicado por `dias`, dá a quantidade |
| `frasco_ml` | Converte o total em mL para número de frascos |
| `quantidade` | Texto fixo; dispensa o cálculo e é obrigatório em `necessario` |
| `receituario` | Uma chave de `RECEITUARIOS`, em `receita.js`, ou `null` |

O nome precisa ser idêntico ao do catálogo.

## Guia de doses

Edite sempre `docs/Medicamentos_600.md`, nunca `guia.json`. Depois, rode `npm run guia`. Isso atualiza o painel de consulta, mas **não** muda `modelos.json`.

`npm run revisao` refaz `REVISAO_DOSES.md` e se recusa a apagar marcações já feitas.

## Modo offline

`sw.js` tenta a rede primeiro e usa a cópia guardada se ela falhar. Ao alterar um arquivo, aumente `VERSAO`. Ao criar ou remover um, atualize `ARQUIVOS`; um teste confere a lista.
