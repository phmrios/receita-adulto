# Assistente de Prescrição — Adulto

> **O que é este projeto?**

Site de apoio ao médico no plantão, para pacientes a partir de 18 anos. O médico escolhe os medicamentos, ajusta os campos e copia a receita em texto puro. Funciona no celular ou no computador e, depois do primeiro acesso, sem internet.

> Site: <https://phmrios.github.io/receita-adulto/>
>
> As posologias e as fichas foram aprovadas pelo responsável em 26/12/2026. Veja [STATUS](docs/STATUS.md).

## Páginas

| Página | Arquivo | O que faz |
|---|---|---|
| Receita | `index.html` | Busca entre 608 medicamentos e monta a receita |
| ACLS | `paginas/acls.html` | Ficha de parada e arritmias |
| CAD | `paginas/cad.html` | Ficha de cetoacidose diabética |
| Hidratação | `paginas/hidratacao.html` | Reidratação na diarreia |
| Encaminhamento | `paginas/encaminhamento.html` | Texto para a Atenção Primária |

## Como rodar

O site precisa de um servidor local; abrir o arquivo com dois cliques não funciona.

```bash
python3 -m http.server 8000
```

Depois, abra <http://localhost:8000>.

Para rodar os testes (precisa do Node.js, sem instalar dependências):

```bash
npm test
```

## Pastas

| Pasta             | Conteúdo                            |
| ----------------- | ----------------------------------- |
| `paginas/`        | Páginas além da inicial             |
| `js/`             | Código                              |
| `data/`           | Catálogo e modelos de receita       |
| `css/`, `assets/` | Estilo, ícone e manifest do app     |
| `tests/`          | Testes automáticos                  |
| `docs/`           | Documentação                        |

## Documentação

| Documento                            | Pergunta que responde                           |
| ------------------------------------ | ----------------------------------------------- |
| [PRD](docs/PRD.md)                   | O que o produto deve fazer?                     |
| [REQUIREMENTS](docs/REQUIREMENTS.md) | Quais requisitos devem ser atendidos?           |
| [ARCHITECTURE](docs/ARCHITECTURE.md) | Como o sistema está estruturado?                |
| [ADR](docs/ADR/README.md)            | Por que determinada decisão técnica foi tomada? |
| [ROADMAP](docs/ROADMAP.md)           | Qual o plano de desenvolvimento?                |
| [BACKLOG](docs/BACKLOG.md)           | O que falta fazer?                              |
| [DEVLOG](docs/DEVLOG.md)             | Qual trabalho foi executado?                    |
| [CHANGELOG](docs/CHANGELOG.md)       | O que mudou no produto?                         |
| [BUGS](docs/BUGS.md)                 | Quais erros foram identificados?                |
| [TESTING](docs/TESTING.md)           | Como verificar o funcionamento?                 |
| [TECHDEBT](docs/TECHDEBT.md)         | Quais problemas técnicos precisam de correção?  |
| [STATUS](docs/STATUS.md)             | Qual é o estado atual do projeto?               |
| [HANDOFF](docs/HANDOFF.md)           | De onde o próximo desenvolvedor deve continuar? |

[Medicamentos_600](docs/Medicamentos_600.md) é o guia de doses que alimenta o site.

[REVISAO_DOSES](docs/REVISAO_DOSES.md) lista as posologias para conferência.

[material-solto](docs/material-solto/) tem três arquivos para colar material ainda por organizar.

[AVALIACAO](docs/AVALIACAO.md) é o registro histórico da revisão da versão pediátrica; os caminhos citados nele são anteriores à reorganização das pastas.

## Aviso

Ferramenta de apoio. Não substitui o julgamento clínico: confira sempre as doses antes de prescrever.
