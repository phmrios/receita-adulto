# 0003 — Modo offline com rede primeiro

**Situação:** aceita (herdada) · **Registrada em:** 26/12/2026

## Contexto

A internet da unidade não é confiável, mas uma dose corrigida precisa chegar logo ao usuário.

## Decisão

Usar um service worker que busca na rede e só recorre à cópia guardada se ela falhar.

## Consequências

- Com internet, o usuário recebe as doses mais recentes.
- Sem internet, pode ver uma versão antiga sem ser avisado.
- Em rede muito lenta, a página espera a rede falhar antes de usar a cópia.
- É preciso manter `VERSAO` e `ARQUIVOS` à mão em `sw.js`.
