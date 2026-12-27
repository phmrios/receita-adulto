# REQUIREMENTS

> **Quais requisitos devem ser atendidos?**

Situação: ✅ atendido · 🟡 parcial · ⬜ não atendido

## Funcionais

| ID | Requisito | Situação |
|---|---|---|
| RF-01 | Recusar idade menor que 18 anos | ✅ |
| RF-02 | Buscar medicamentos por nome, sem depender de acento, e por grupo | ✅ |
| RF-03 | Gerar a receita no formato definido no PRD | ✅ |
| RF-04 | Permitir editar apresentação, quantidade e uso | ✅ |
| RF-05 | Recalcular a quantidade ao mudar os dias | ✅ |
| RF-06 | Mostrar `[PREENCHER]` em vez de omitir um item | ✅ |
| RF-07 | Copiar e imprimir | ✅ |
| RF-08 | Oferecer ACLS, CAD, Hidratação e Encaminhamento para adulto | ✅ |
| RF-09 | Ter posologia pronta para os medicamentos do catálogo | 🟡 325 de 608; os demais mostram o esquema do guia |

## Segurança clínica

| ID | Requisito | Situação |
|---|---|---|
| RS-01 | Ter revisão médica de todas as posologias | ✅ Aprovadas pelo responsável em 26/12/2026; faltam as fichas |
| RS-02 | Ter fonte registrada em cada posologia | 🟡 314 de 392 apontam para o guia, que não foi validado contra as bulas |
| RS-03 | Alertar sobre classe repetida e associações de risco | 🟡 Algumas associações; só medicamentos com modelo |
| RS-04 | Alertar sobre alergia, gestação e função renal | 🟡 Texto por medicamento, sem dados do paciente |
| RS-05 | Tratar choque informado como quadro grave | ✅ |
| RS-06 | Não iniciar insulina na CAD com potássio < 3,5 | ✅ |

## Não funcionais

| ID | Requisito | Situação |
|---|---|---|
| RN-01 | Funcionar sem internet depois do primeiro acesso | ✅ |
| RN-02 | Funcionar no celular e no computador | 🟡 Testado em simulação; falta em aparelhos |
| RN-03 | Não enviar nem armazenar dados do paciente | ✅ |
| RN-04 | Funcionar sem build nem dependências | ✅ |
