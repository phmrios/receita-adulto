# 0005 — Organização em subpastas

**Situação:** aceita · **Data:** 26/12/2026

## Contexto

Páginas, estilo, ícone e documentos estavam misturados na raiz. O responsável pediu tudo em subpastas.

## Decisão

Separar em `paginas/`, `css/`, `js/`, `data/`, `assets/`, `docs/` e `tests/`. Ficam na raiz apenas:

- `index.html`: responde no endereço principal.
- `sw.js`: por padrão, só controla a própria pasta e as que estão abaixo dela.
- `package.json`, `.gitignore` e `README.md`: são procurados na raiz pelas ferramentas e pelo GitHub.

Os módulos usam `import.meta.url` para achar dados e service worker, e assim funcionam de qualquer página.

## Consequências

- Endereços mudaram: `/pals.html` agora é `/paginas/pals.html`.
- Páginas novas em `paginas/` precisam usar `../` nos caminhos.
