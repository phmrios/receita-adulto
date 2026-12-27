# ADR — Registro de decisões

> **Por que determinada decisão técnica foi tomada?**

| Nº | Decisão | Situação |
|---|---|---|
| [0001](0001-site-estatico-sem-build.md) | Site estático, sem build nem dependências | Aceita |
| [0002](0002-dados-clinicos-em-json.md) | Dados clínicos em JSON, separados do código | Aceita |
| [0003](0003-offline-rede-primeiro.md) | Modo offline com rede primeiro | Aceita |
| [0004](0004-arredondamento-e-dose-alvo.md) | Arredondamento e dose alvo | Substituída pelo 0008 |
| [0005](0005-organizacao-em-subpastas.md) | Organização em subpastas | Aceita |
| [0006](0006-projeto-separado-do-pediatrico.md) | Projeto separado do pediátrico | Aceita |
| [0007](0007-site-por-medicamento-18-anos.md) | Site por medicamento, a partir de 18 anos | Aceita |
| [0008](0008-modelos-prontos-e-editaveis.md) | Modelos prontos e campos editáveis | Aceita |
| [0009](0009-guia-como-fonte-das-doses.md) | Guia de 600 medicamentos como fonte das doses | Aceita |

Os ADRs 0001 a 0004 foram escritos em 26/12/2026 a partir do código e de `AVALIACAO.md`; descrevem decisões herdadas da versão pediátrica.

## Novo ADR

Crie `NNNN-titulo-curto.md` com: situação, data, contexto, decisão e consequências. Não reescreva uma decisão antiga: crie outra e marque a anterior como substituída.
