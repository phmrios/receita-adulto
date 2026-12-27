# 0002 — Dados clínicos em JSON, separados do código

**Situação:** aceita (herdada) · **Registrada em:** 26/12/2026

## Contexto

Doses mudam com mais frequência que a lógica e precisam ser revisadas por médico.

## Decisão

Manter medicamentos e sintomas em `data/`. O motor em `js/calculo.js` interpreta as regras e não acessa a tela, o que permite testá-lo no Node.js.

## Consequências

- Uma dose pode ser alterada sem mexer no código.
- Um erro no JSON pode gerar dose errada: cada mudança exige teste e revisão médica.
- `validarDados` cobre só parte dos erros possíveis (TD-04).
- As páginas CAD e Hidratação ainda não seguem este modelo (TD-01).
