# PRD

> **O que o produto deve fazer?**

## Problema

No plantão, escrever a receita e conferir doses toma tempo e abre espaço para erro. A internet da unidade não é confiável.

## Usuários

O responsável pelo projeto e colegas médicos. Não é uma ferramenta para pacientes.

## Objetivo

Gerar, em poucos toques, uma receita objetiva, completa, clinicamente coerente e pronta para transcrição, sem informações supérfluas.

## Definido

- Pacientes a partir de **18 anos**.
- O site parte dos **medicamentos**, não de sintomas ou condições.
- Catálogo de 608 medicamentos.
- Ficam ACLS, CAD, Hidratação e Encaminhamento, em versão para adultos.

## Formato da receita

```text
1. [NOME] [APRESENTAÇÃO] -------------------- [QUANTIDADE OU USO CONTÍNUO]
   USO: [INSTRUÇÕES COMPLETAS]
```

- Medicamentos numerados, com uma linha em branco entre eles e campos alinhados.
- Nome do medicamento e `USO:` em maiúsculas.
- Instruções em frases completas, no imperativo.
- Uso contínuo: sem duração arbitrária.
- Uso por tempo determinado: número de dias e quantidade total.
- Uso se necessário: indicação, intervalo mínimo e dose máxima diária.

## Fora do escopo

- Pacientes com menos de 18 anos.
- Seleção por sintomas ou condições.
- Prontuário, login, assinatura digital ou envio da receita.
- Verificação completa de interações.

## Perguntas em aberto

1. As posologias de [REVISAO_DOSES](REVISAO_DOSES.md) estão corretas?
2. Quais referências serão registradas?
3. Quais dos medicamentos sem modelo devem ganhar um primeiro?
4. Quais apresentações a unidade dispensa?
5. Qual será o nome do site?
