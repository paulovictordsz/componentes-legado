# Cadastro de Pedidos (Contratos) — Integração CSN / Torre

**Tela:** Bancodoc → Lançamentos → Cadastro de Pedidos (Contratos)
**Cliente:** CSN

Conjunto de **6 histórias** sobre a mesma tela. Implementadas uma a uma.

## Índice
- [H1 — Renomeações e novos campos (nomes e exibição)](#h1)
- [H2 — Mesmo nº de pedido em unidades diferentes (chave pedido + unidade)](#h2)
- [H3 — Campos manuais (não vêm da Torre) e editáveis](#h3)
- [H4 — Integração Torre cria/atualiza o pedido (campos bloqueados + histórico)](#h4)
- [H5 — Subcontratadas (SC01, SC02…) e separação de empregados](#h5)
- [H6 — Migração do cadastro de unidades CSN (de/para SAP)](#h6) — _outra tela; toca o pedido só no de/para SAP_

---

<a id="h1"></a>
## H1 — Renomeações e novos campos (nomes e exibição)

### Em poucas palavras
Alguns campos da tela de pedidos têm nomes antigos. Trocamos pelos nomes que a CSN usa
hoje e incluímos campos novos que ainda não existem na tela. Neste card tratamos **apenas
de nomes e exibição** — quem preenche cada campo está nos cards **#25651 (manual)** e
**#25652 (Torre)**.

### Onde fica
Bancodoc → Lançamentos → Cadastro de Pedidos (Contratos)

### Para quem
Cliente CSN

### O que muda na tela
| Hoje na tela | Passa a ser |
|---|---|
| Fiscal do Contrato | Contraparte CSN |
| Responsável H&S | Coordenador de Segurança |
| Horas Contratadas | (some) → entra Tipo de Contratação |
| — | Negócio (nome final a confirmar) |
| — | Responsável de Saúde |
| — | Responsável Patrimonial |

### Quem preenche cada campo
- **Responsável de Saúde e Responsável Patrimonial:** o sistema preenche sozinho conforme
  a unidade do pedido. O usuário não altera no cadastro do pedido.
- **Origem dos dados:** cadastro já existente em Configurações → Cadastro CSN Responsável
  (por unidade). Uma pessoa por unidade para cada papel.
- **Manutenção:** time corporativo CSN (Patrícia, Joyce, Suzana) mantém o cadastro atualizado.
- **Primeira implantação:** carga em massa a partir da matriz da CSN (limpar cadastro antigo
  e subir dados novos).
- **Uso futuro:** direcionar notificações (ex.: divergência de ASO para responsável de saúde)
  e aprovações (equipe patrimonial).
- **Contraparte CSN e Negócio:** neste card só mudamos nome e exibição; preenchimento
  automático pela Torre está no card **#25652**.
- **Tipo de Contratação e Coordenador de Segurança:** neste card aparecem na tela; regras de
  preenchimento estão no card **#25651**.

### Ainda falta definir
- Nome final do campo: "Negócio" ou "Tipo de Negócio" (Patrícia).
- Patrícia ainda pode solicitar outros campos na tela — validação pendente.

### Fora deste card
- Regras de preenchimento manual → #25651
- Dados automáticos da Torre → #25652
- Migração do cadastro de unidades → PBI de unidades CSN

### Critérios de aceite
1. Na tela, "Fiscal do Contrato" não aparece mais; no lugar aparece **Contraparte CSN**.
2. "Responsável H&S" não aparece mais; no lugar aparece **Coordenador de Segurança**.
3. "Horas Contratadas" não existe mais; no lugar existe **Tipo de Contratação**.
4. O campo **Negócio** (ou nome final definido) aparece na tela.
5. Os campos **Responsável de Saúde** e **Responsável Patrimonial** aparecem na tela.
6. Ao escolher a unidade do pedido, Saúde e Patrimonial são preenchidos automaticamente.
7. No cadastro do pedido, Saúde e Patrimonial não podem ser editados.
8. Os valores vêm do cadastro Configurações → Cadastro CSN Responsável (por unidade).
9. Na primeira implantação, responsáveis são carregados em massa conforme matriz da CSN.

### Critérios técnicos
- Nomes atualizados refletem em relatórios, exportações e integrações do cadastro de pedidos.

### Status da implementação (protótipo de tela)
- ✅ Renomeações já refletidas na tela (Contraparte CSN, Coordenador de Segurança, Tipo de
  Contratação) — não há mais Fiscal do Contrato / Responsável H&S / Horas Contratadas.
- ✅ Campo **Negócio** adicionado (readonly, origem Torre — nome final a confirmar).
- ✅ **Responsável de Saúde** e **Responsável Patrimonial** adicionados, readonly,
  derivados da unidade via mock `csnResponsaveisPorUnidade` (Cadastro CSN Responsável).
- ℹ️ Critério técnico (relatórios/exportações/integrações) é de backend — fora do protótipo de UI.

---

<a id="h2"></a>
## H2 — Mesmo número de pedido em unidades diferentes (chave pedido + unidade)

### Em poucas palavras
Hoje um número de pedido só pode existir uma vez no sistema. A CSN precisa usar o mesmo
número em unidades (plantas) diferentes, cada uma com seus próprios dados — sem um cadastro
apagar ou conflitar com o outro.

### Onde fica
Bancodoc → Lançamentos → Cadastro de Pedidos (Contratos)

### Para quem
Cliente CSN

### Exemplo
Pedido 12345 na unidade Volta Redonda e pedido 12345 na unidade João Monlevade são dois
cadastros separados. Cada um pode ter, por exemplo, Data de Mobilização diferente.

### Regras simples
- O pedido é identificado por **número do pedido + unidade**.
- A unidade usa o **código da unidade no SAP** da CSN.
- Quando o SAP envia um código "secundário" de uma planta, o sistema aloca na **unidade
  principal** do Bancodoc (ex.: Pedro Leopoldo C141 → unidade principal C093). Ver card de
  migração de unidades.
- Busca, listagem, vínculos com colaboradores e mobilizações consideram sempre pedido + unidade.
- Alterar um pedido/unidade não pode mudar outro pedido com o mesmo número em unidade diferente.

### Exceção — Todas as unidades (manter funcionalidade atual)
Para fornecedores que atuam em muitas plantas com mobilidade rápida (ex.: manutenção de
fibra óptica, empresa Claro no cimento), o Bancodoc mantém a opção de vincular o pedido a
todas as unidades.
- É caso raro (pouquíssimas empresas).
- Ativado **somente manualmente** pelo time corporativo CSN (Patrícia, Joyce ou Suzana).
- **Nunca virá pela Torre/API** — o SAP da CSN não envia essa informação.
- Pedidos ativos hoje com essa opção serão listados para análise da CSN (manter ou corrigir).

### Ainda falta definir
- Lista completa de equivalências unidade Torre ↔ SAP (Patrícia) — ver também PBI de migração de unidades.

### Fora deste card
- Migração do cadastro de unidades (incluir, desativar, renomear) → PBI de unidades CSN
- Integração automática com a Torre → #25652

### Critérios de aceite (negócio)
1. Consigo cadastrar o mesmo número de pedido em duas unidades diferentes sem erro de
   duplicidade indevida.
2. Cada combinação pedido + unidade tem seus próprios dados (ex.: Data de Mobilização).
3. Na busca e na listagem, consigo distinguir pedidos pelo número + unidade.
4. Se altero o pedido na unidade A, o pedido com o mesmo número na unidade B não muda.
5. A funcionalidade Todas as unidades continua disponível para ativação manual pelo time
   corporativo CSN.
6. Pedidos com "Todas as unidades" não são criados nem alterados pela integração com a Torre.
7. Código SAP secundário de uma planta é alocado na unidade principal correta do Bancodoc.

### Critérios técnicos
- Regras de unicidade no banco e validações atualizadas para chave composta (pedido + unidade).
- APIs e integrações utilizam a chave pedido + unidade onde aplicável.

### Status da implementação (protótipo de tela)
- ℹ️ Núcleo da história é **modelo de dados** (chave composta) e busca/listagem — backend,
  fora do protótipo de tela única.
- ✅ Campo **Unidade** e hint deixam explícita a chave **pedido + unidade** e o código SAP,
  incluindo a regra de alocação do código secundário na unidade principal (critério 7).
- ✅ Tabela **Unidades vinculadas ao pedido** reforça que cada unidade é um cadastro
  independente, com Data de Mobilização própria (critérios 2 e 4).
- ✅ Exceção **Todas as unidades** exibida como controle bloqueado no cadastro (ativação só
  pelo corporativo CSN) com nota de que não vem pela Torre (critérios 5 e 6).

---

<a id="h3"></a>
## H3 — Campos manuais (não vêm da Torre) e editáveis (#25651)

### Em poucas palavras
Nem tudo vem da Torre (sistema da CSN que envia pedidos). Alguns campos são preenchidos
manualmente no Bancodoc — pelo fornecedor ou pela operação — e precisam continuar editáveis
mesmo quando o pedido foi criado pela integração.

### Onde fica
Bancodoc → Lançamentos → Cadastro de Pedidos (Contratos)

### Para quem
Cliente CSN

### Campos e quem preenche
| Campo | Quem preenche | Observação |
|---|---|---|
| Gestor do Contrato | Operação (lista interna) | Opcional; ligado à unidade; não vem da Torre |
| Coordenador de Segurança | Operação (lista fixa) | Por unidade ou negócio; não vem da Torre |
| Tipo de Contratação | Manual (lista parametrizada) | Até existir integração com questionário |
| Data de Mobilização | Fornecedor | Não vem da Torre; regras de data início/fim já existentes |

### Regras simples
- Campos manuais continuam editáveis em pedidos que vieram da Torre.
- Mudar data de início da mobilização segue a aprovação/controle que já existe hoje.
- Mudar data fim segue a regra de autorização que já existe hoje.

### Ainda falta definir
- Listas de Tipo de Contratação, gestores e coordenadores (Patrícia).
- Regras finais da Data de Mobilização (Patrícia).

### Fora deste card
- Só renomear/exibir campos na tela → #25649 (H1)
- Torre preenchendo campos automaticamente → #25652

### Critérios de aceite
1. Gestor do Contrato aparece como campo opcional, com lista para escolher; não é preenchido
   pela Torre.
2. Coordenador de Segurança aparece com lista para escolher; não é preenchido pela Torre.
3. Tipo de Contratação aparece como lista para escolher manualmente.
4. Data de Mobilização é preenchida pelo fornecedor; não vem da Torre.
5. Alterar data de início exige a mesma aprovação/controle de hoje.
6. Alterar data fim segue a mesma regra de autorização de hoje.
7. Em pedido criado pela Torre, os campos manuais ainda podem ser editados.

### Status da implementação (protótipo de tela)
- 🔄 **Coordenador de Segurança** convertido de campo Torre (readonly) para **Select editável**
  manual — corrige o que a H1 deixou pendente para este card (critério 2).
- ✅ **Gestor do Contrato** (Select opcional, lista interna) e **Tipo de Contratação** (Select
  manual parametrizado) — já editáveis e não vindos da Torre (critérios 1 e 3).
- ✅ **Data de Mobilização** — Input manual do fornecedor; hint registra as regras de
  aprovação de início e autorização de fim já existentes (critérios 4, 5 e 6).
- ✅ Todos os manuais permanecem editáveis independentemente de o pedido ter vindo da Torre
  (os campos Torre é que ficam readonly) — critério 7.

---

<a id="h4"></a>
## H4 — Integração Torre cria/atualiza o pedido (campos bloqueados + histórico) (#25652)

### Em poucas palavras
A Torre (sistema da CSN de onde saem os pedidos) vai enviar os dados para o Bancodoc. O
pedido é criado ou atualizado sozinho. O que veio da Torre não pode ser alterado à mão na
tela (onde a regra mandar). O fornecedor só completa o que ficou manual (ver card #25651).

### Onde fica
Bancodoc → Lançamentos → Cadastro de Pedidos (Contratos)

### Para quem
Cliente CSN

### O que a Torre envia (preenchimento automático)
Número do Pedido · Unidade · Negócio · Contraparte CSN · Comprador · Responsável Fornecedor ·
Número do Contrato · Data de Início · Data de Término

### O que NÃO deve ser apagado pela Torre
- Gestor do Contrato, Coordenador de Segurança, Tipo de Contratação e Data de Mobilização
  (preenchidos manualmente — card #25651 / H3).
- Pedidos com opção Todas as unidades (exceção manual — card #25650 / H2).

### Regras simples
- Pedido novo na Torre → Bancodoc cria (identificado por pedido + unidade).
- Pedido que já existe → Bancodoc atualiza.
- Se a Torre reenviar a mesma informação, o sistema não duplica nem quebra o cadastro.
- Toda alteração recebida da Torre fica registrada no histórico.
- Unidade da Torre é convertida para o código SAP conforme tabela de equivalência.
- Unidade desconhecida: integração não cadastra automaticamente — gera alerta para Patrícia
  (ponto focal), que autoriza ou não (evitar duplicidade de nome de unidade).
- Divergência de contrato: número de contrato inexistente na base CSN → acionar Patrícia
  para investigar causa raiz.

### Ainda falta definir
- Tabela unidade Torre ↔ SAP (Patrícia).
- Lista exata do que entra no histórico de auditoria (time técnico).

### Dependência
- Torre já conseguindo enviar pedidos para o Bancodoc (Feature #24038).

### Observação importante (reunião 23/06)
O cadastro manual de pedidos não deve ser eliminado — apenas desativado se necessário. O
segmento cimento pode sair do grupo CSN no futuro e o processo pode voltar a ser manual.

### Fora deste card
- Migração do cadastro de unidades → PBI de unidades CSN
- Campos manuais e regras de preenchimento → #25651 (H3)

### Critérios de aceite (negócio)
1. Quando a Torre envia um pedido novo, os campos integrados aparecem preenchidos na tela.
2. Campos integrados ficam bloqueados para edição manual (onde aplicável).
3. Se o pedido (número + unidade) não existia, o sistema cria.
4. Se já existia, o sistema atualiza com o que a Torre enviou.
5. Negócio, Comprador e Responsável Fornecedor vindos da Torre aparecem na tela e não podem
   ser editados manualmente.
6. Gestor, Coordenador, Tipo de Contratação e Data de Mobilização não são apagados quando a
   Torre reenvia dados.
7. Consigo consultar o histórico das alterações que vieram da Torre.
8. A unidade do pedido corresponde à unidade certa no SAP (tabela de equivalência).
9. Unidade desconhecida não é cadastrada automaticamente — alerta é enviado para Patrícia.
10. Pedidos com "Todas as unidades" não são alterados pela integração.

### Critérios técnicos
- Reenvios automáticos da Torre tratados de forma idempotente (sem duplicar registros).

### Status da implementação (protótipo de tela)
- ✅ Campos integrados aparecem preenchidos e **bloqueados** (readonly cinza): Número do
  Pedido, Unidade, Negócio, Contraparte CSN, Comprador, Responsável Fornecedor, Número de
  Contrato, Data de Início e Data de Término (critérios 1, 2, 5).
- ✅ **Legenda** na tela explica que campos em cinza são da integração Torre e bloqueados.
- ✅ Botão **Histórico da Torre** abre modal de auditoria com eventos **Criação/Atualização**
  recebidos da Torre, com detalhe dos campos (critério 7).
- ✅ Campos manuais (H3) e exceção "Todas as unidades" (H2) preservados — não apagados/
  alterados pela integração (critérios 6 e 10).
- ℹ️ Backend / fora do protótipo de tela: criar vs atualizar por chave (3, 4), conversão
  unidade→SAP (8), alerta de unidade desconhecida (9), divergência de contrato e
  idempotência (critério técnico).

---

<a id="h5"></a>
## H5 — Subcontratadas (SC01, SC02…) e separação de empregados

### Em poucas palavras
Um pedido principal pode ter subcontratadas (empresas terceiras ligadas a esse pedido). Cada
subcontratada recebe um código sequencial (SC01, SC02, SC03…) por fornecedor no pedido
principal. Funcionários da contratada principal e da subcontratada precisam aparecer separados
no sistema.

### Onde fica
Bancodoc → Lançamentos → Cadastro de Pedidos (Contratos)

### Para quem
Cliente CSN

### Exemplo
Pedido 12345, unidade Volta Redonda, fornecedor ABC. São cadastradas 2 subcontratadas desse
fornecedor → ficam SC01 e SC02. Quem trabalha na SC01 não aparece como se fosse da contratada
principal.

### Regras simples
- Subcontratada sempre depende do pedido principal; não substitui o pedido.
- O pedido/contrato principal é mantido; a SC é entidade vinculada a ele.
- Numeração SC01, SC02, SC03… em sequência por fornecedor no pedido principal (confirmado na
  reunião 23/06 com Patrícia).
- Herda contexto do pedido (unidade, contrato) conforme regra de negócio.
- Listagens e mobilizações mostram claramente contratada principal vs subcontratada.

### Fora deste card
- Integração com a Torre → #25652 (H4)
- Múltiplas unidades por pedido → #25650 (H2)

### Critérios de aceite
1. Consigo cadastrar subcontratadas vinculadas a um pedido principal.
2. As subcontratadas recebem códigos SC01, SC02, SC03 em sequência por fornecedor no pedido
   principal.
3. O pedido/contrato principal permanece; a SC não o substitui.
4. Na tela e nas mobilizações, funcionários da contratada principal e da subcontratada
   aparecem separados.
5. A subcontratada respeita a unidade e o contexto do contrato do pedido principal.

### Status da implementação (protótipo de tela)
- ✅ Bloco **Subcontratadas** (reposicionado acima de Terceiros) permite cadastrar SCs
  vinculadas ao pedido, com numeração automática **SC01, SC02…** re-sequenciada ao remover
  (critérios 1 e 2).
- ✅ A SC é tratada como entidade vinculada — o pedido principal permanece; hint reforça que
  a SC não o substitui e herda unidade/contrato (critérios 3 e 5).
- ✅ Em **Terceiros**, ao escolher origem **Subcontratada** aparece um seletor da **SC
  específica**; o empregado fica vinculado àquela SC e não à contratada principal (critério 4).
- ✅ Separação visual clara na tabela de Terceiros: **badge de Origem** (Contratada ×
  Subcontratada) + coluna **Subcontratada (SC)** com o código (critério 4).

---

<a id="h6"></a>
## H6 — Migração do cadastro de unidades CSN (de/para SAP)

> ⚠️ **Escopo:** esta história atua no **Cadastro de Unidades do Bancodoc** (tela diferente)
> e é majoritariamente **migração de dados** a partir da matriz "Centros da CSN". Toca o
> Cadastro de Pedidos apenas no **de/para SAP → unidade principal** e no **alerta de unidade
> desconhecida**. Tela de unidades e carga em massa ficam fora deste protótipo.

### Em poucas palavras
A CSN enviou a matriz "Centros da CSN" com a lista oficial de unidades. Precisamos ajustar o
cadastro de unidades do Bancodoc: incluir novas, desativar as que saíram, renomear, consolidar
duplicatas e configurar equivalências de códigos SAP.

### Onde fica
Cadastro de unidades do Bancodoc (impacta Cadastro de Pedidos e integrações)

### Para quem
Cliente CSN

### O que fazer (conforme planilha da Patrícia)
- **Incluir:** 48 unidades novas.
- **Manter:** 37 unidades (algumas com renomeação).
- **Desativar:** unidades indicadas como inativas.
- **Consolidar:** duplicatas (ex.: duas "Verbo Divina" para uma só, código C137).
- **De/para SAP:** vários códigos SAP para uma unidade Bancodoc (ex.: Pedro Leopoldo C141 →
  principal C093).

### Regras simples
- No Bancodoc existe uma unidade por planta; códigos SAP secundários convertem para a unidade
  principal.
- Subgrupos de cimento (fábrica, mina, revalora) conforme matriz.
- Unidade corporativa mantida para exceção "Todas as unidades".
- Consolidação não exige aprovação adicional da CSN (Patrícia confirmou).
- Unidade nova vinda da Torre: não cadastrar automaticamente; alertar Patrícia.

### Exemplo de de/para
Pedido chega com centro SAP C141 (distribuição Pedro Leopoldo) e aloca na unidade Pedro
Leopoldo (principal C093). Cerca de 22 unidades têm múltiplos centros.

### Fora deste card
- Regra pedido + unidade → #25650 (H2)
- Integração Torre → #25652 (H4)
- Responsáveis por unidade → #25649 (H1)

### Critérios de aceite
1. As 48 unidades novas estão cadastradas e ativas no Bancodoc.
2. As 37 unidades mantidas refletem os nomes atualizados da matriz.
3. Unidades marcadas para desativação estão inativas.
4. Duplicatas consolidadas (ex.: Verbo Divina) com registros migrados para unidade única C137.
5. Código SAP secundário convertido para unidade principal correta.
6. Subgrupos cimento (fábrica, mina, revalora) configurados conforme matriz.
7. Unidade desconhecida recebida da Torre não é criada automaticamente; gera alerta para Patrícia.

### Status da implementação (protótipo de tela)
- ✅ **De/para SAP** tangível no Cadastro de Pedidos: sob o campo **Unidade**, legenda lista
  os centros SAP vinculados à unidade principal e explica que secundários convertem para a
  principal (critério 5).
- ✅ **Unidade desconhecida → alerta Patrícia** já tratado na H4 (critério 7) e **unidade
  corporativa** para "Todas as unidades" na H2.
- ℹ️ **Fora deste protótipo (outra tela + migração de dados):** incluir 48 / manter 37 /
  desativar / consolidar duplicatas / subgrupos de cimento (critérios 1, 2, 3, 4, 6). Pertencem
  à tela de **Cadastro de Unidades** e à carga em massa a partir da matriz CSN.





