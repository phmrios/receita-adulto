# HANDOFF

> **De onde o próximo desenvolvedor deve continuar?**

**Atualizado em:** 26/12/2026

## Onde paramos

O site foi refeito para adultos e funciona por medicamento. As posologias foram aprovadas em bloco pelo responsável em 26/12/2026. As fichas de ACLS, CAD e Hidratação foram aprovadas no mesmo dia. O site está em <https://phmrios.github.io/receita-adulto/>, publicado a partir da `main`: todo push atualiza o site.

## Comece por aqui

1. Leia [STATUS](STATUS.md) e [ARCHITECTURE](ARCHITECTURE.md).
2. Rode `npm test`: devem passar 22 testes.
3. Veja [REVISAO_DOSES](REVISAO_DOSES.md). `[x]` em um item significa **errado**: aplique a correção escrita na linha em `data/modelos.json`. Só mude `revisado` para `true` nos grupos com **GRUPO CONFERIDO** marcado; item sem marca em grupo não conferido ainda não foi visto.
4. Veja se há material novo em [material-solto](material-solto/).

## Cuidados

- O guia pode trazer doses de outros países e usos fora de bula, como ele próprio avisa.
- Ao criar ou mudar uma posologia, volte `revisado` para `false` até nova aprovação.
- Não crie dose sem fonte e revisão médica.
- O repositório é `phmrios/receita-adulto`. Nunca envie este projeto para o pediátrico, `phmrios/receita`.

## Pontos clínicos sem confirmação na fonte

- **CAD:** glicemia < 200 mg/dL e pH >= 7,3 ou bicarbonato >= 18 na resolução não puderam ser lidos na fonte. A conduta em choque também não consta nela.
- **CAD:** o consenso original não abriu; foi usada a revisão do CCJM.
- **Hidratação:** o manual do Ministério da Saúde não foi consultado. O Plano A é orientação geral.
- **Receita:** os tipos de receituário precisam ser conferidos com as normas vigentes da Anvisa.

## Fontes consultadas

- AHA, algoritmos de ACLS 2025: <https://irishheart.ie/wp-content/uploads/2026/02/JN-2788_ACLS-Posters-International-English.pdf>
- Revisão do consenso de crises hiperglicêmicas de 2024: <https://www.ccjm.org/content/92/3/152>
- Planos de reidratação da OMS, por MSF: <https://medicalguidelines.msf.org/en/node/858>
