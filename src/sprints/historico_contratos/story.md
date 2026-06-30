Descrição

Como usuário da tela de Cadastro de Contratos,
Quero visualizar o histórico de alterações do contrato em um único ponto,
Para acompanhar as mudanças realizadas, garantindo rastreabilidade, transparência e melhor controle das informações.

Objetivo

Disponibilizar uma trilha de auditoria das alterações realizadas no cadastro de contratos, garantindo rastreabilidade das mudanças, transparência entre as áreas envolvidas e suporte a análises operacionais futuras.

A funcionalidade deve permitir identificar de forma clara quem realizou cada alteração, quando ocorreu e quais informações foram modificadas, reduzindo divergências operacionais e fortalecendo o controle do processo.

Além disso, padronizar a experiência do usuário concentrando todas as informações de histórico em um único ponto de acesso.

Campos contemplados no histórico

O histórico deve registrar alterações exclusivamente nos seguintes campos:

Unidade (Planta)
Grau de risco do escopo do serviço
Nível de risco
Início da execução do serviço
Fim da execução do serviço
Fornecedor
Responsável Fornecedor
Tipo de Serviço
Tipo de Contratação
Centro de Custo/PEP (registrar inclusão, edição ou exclusão)
SubContratadas (registrar inclusão, edição ou exclusão)

Critérios de Aceite

01 – Padronização do Acesso ao Histórico

Deve existir dois botões de histórico na tela de cadastro de contratos
O botão de histórico já existente na parte de alteração de unidades não deve ser alterado
Deve ser criado um novo botão de histórico para centralização das informações
O botão de histórico existente no grau de risco deve ser removido
02 – Acesso ao Histórico

Ao clicar no novo botão “Histórico”, o sistema deve abrir um modal (ou tela dedicada)
O modal deve exibir os registros de alterações do contrato
03 – Estrutura e Exibição do Histórico

O histórico deve ser exibido em lista ordenada por data/hora da mais recente para a mais antiga
Cada registro deve apresentar:
Data e hora no formato DD/MM/AAAA HH:mm:ss
Usuário responsável pela alteração
Os registros devem iniciar colapsados por padrão
Ao clicar no registro, o sistema deve expandir exibindo o detalhamento das alterações realizadas
04 – Geração do Histórico

O sistema deve gerar registro de histórico somente ao clicar no botão “Salvar”
O sistema deve registrar histórico apenas quando houver alteração real nos dados persistidos no banco
Não deve ser gerado histórico quando não houver alteração de valor nos campos monitorados
05 – Detalhamento das Alterações

Ao expandir um registro de histórico, o sistema deve exibir:
Nome do campo alterado
Valor gravado para o campo naquela alteração
Não deve ser exibido valor anterior
A leitura da evolução das alterações deve ocorrer por meio da ordenação cronológica dos registros
Para campos de data:
O valor deve seguir o padrão de exibição do sistema
Para campos de lista (Centro de Custo/PEP e SubContratadas):
O sistema deve apresentar os itens conforme o estado registrado na alteração
Deve ser informado o tipo de ação realizada: inclusão, edição ou exclusão
Deve registrar quando houver inclusão, edição ou exclusão
06 – Padronização de Data e Hora

Todas as datas exibidas no histórico devem seguir o padrão: DD/MM/AAAA HH:mm:ss
07 – Regras de Auditoria

O histórico não pode ser editado ou excluído por usuários
Todos os registros devem ser armazenados em base para auditoria
O histórico deve garantir rastreabilidade completa das alterações realizadas

Exemplo de exibição

Exemplo 1 – Alteração única

Alteração em: 18/03/2026 10:15:00
Usuário: Ana Silva
▸ Detalhes da alteração
Campos alterados:
Nível de risco: Alto

Exemplo 2 – Múltiplas alterações

Alteração em: 19/03/2026 11:40:12
Usuário: João Souza
▸ Detalhes da alteração
Campos alterados:
Tipo de Serviço: Manutenção Industrial
Início da execução do serviço: 01/04/2026
Fornecedor: Empresa ABC

Exemplo 3 – Múltiplas alterações com lista (Centro de Custo / PEP e SubContratadas)

Alteração em: 20/03/2026 09:05:33
Usuário: Maria Lima
▸ Detalhes da alteração
Campos alterados:
Centro de Custo / PEP
Ação: Inclusão
Valor: CC-1234 / PEP-5678

SubContratadas
Ação: Edição
Valor: Empresa XYZ

Fim da execução do serviço: 20/08/2026