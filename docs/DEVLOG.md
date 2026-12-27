# DEVLOG

> **Qual trabalho foi executado?**

Mais recente primeiro. O DEVLOG registra o trabalho; o [CHANGELOG](CHANGELOG.md), o que mudou para o usuário.

## 26/12/2026 — versão adulto

- Analisado o material solto: 600 medicamentos sem repetição, formato da receita e padronização. Não havia doses.
- Refeita a página principal, por medicamento; redigido um primeiro lote de posologias.
- PALS virou ACLS; CAD, Hidratação e Encaminhamento foram adaptados.
- Removidos o código e os dados pediátricos, preservados no repositório pediátrico (`85465d5`).
- Verificação: 20 testes passando; no Chrome, todas as páginas abriram e geraram resultado, também sem internet.

- Incluídos 8 medicamentos ausentes da lista original: amoxicilina, sais para reidratação oral, nistatina, permetrina, miconazol, cetoconazol, norfloxacino e mupirocina.
- Lido e importado `Medicamentos_600.md`. Modelos anteriores comparados ao guia; 192 medicamentos ganharam modelo.
- Cada modelo gerado do guia foi cruzado com ele por dose e intervalo. Copiar e Imprimir testados no Chrome.
- O responsável declarou corretas as 392 posologias, sem correções. Todas passaram a `revisado: true`.
- Criado o repositório `phmrios/receita-adulto` e feito o primeiro commit.
- O responsável aprovou as fichas de ACLS, CAD e Hidratação. Site publicado pelo GitHub Pages.
- Corrigidos no site pediátrico o choque ignorado na Hidratação e o conflito do modo offline. Os dois sites foram testados juntos, no mesmo endereço e sem internet.
- Ícone do adulto em verde, para não confundir com o pediátrico (azul), e versões PNG para a tela inicial do celular.
- Páginas do adulto em verde, para diferenciar do pediátrico (azul) também depois de abrir.

## 26/12/2026 — organização

**Organização**
- Arquivos separados em subpastas e caminhos corrigidos em HTML, JavaScript, manifest e `sw.js`.
- Cache offline passou para `receita-v2`.
- Verificação: 17 testes passando, todos os links respondendo e a página inicial carregando os 30 sintomas no Chrome. O uso sem internet não foi testado.

**Git**
- Conferido que todos os commits estavam no GitHub (último: `85465d5`).
- Git removido desta pasta, para separá-la do repositório pediátrico.

**Escopo**
- Definidos: idade mínima de 18 anos e site organizado por medicamento ([ADR 0007](ADR/0007-site-por-medicamento-18-anos.md)).
- Criado [material-solto](material-solto/) para o material que será enviado.

**Documentação**
- Criados README, PRD, REQUIREMENTS, ARCHITECTURE, ADR, ROADMAP, BACKLOG, DEVLOG, CHANGELOG, BUGS, TESTING, TECHDEBT, STATUS e HANDOFF.
- Durante a leitura do código foram encontrados os problemas listados em [BUGS](BUGS.md). Nenhum foi corrigido ainda.

## 23/10/2026 — versão pediátrica

- Corrigidos o cálculo das doses, a ficha PALS e o cadastro.
- Refeita a página de prescrição; adicionados Hidratação ao menu, modo offline e testes.
- Detalhes em [AVALIACAO](AVALIACAO.md).
