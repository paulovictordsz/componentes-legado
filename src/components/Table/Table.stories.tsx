import type { ComponentStory } from '../../showcase/types'
import { Table, ActionLink, ActionIcon, type TableColumn } from './Table'

interface Unidade {
  id: number
  unidade: string
  adminPrincipal: string
  adminSuplente: string
  qtdEmpregados: number
  gerencia: number
  dataCadastro: string
}

const unidades: Unidade[] = [
  {
    id: 1,
    unidade: 'Unidade 3256',
    adminPrincipal: 'Sigfrido',
    adminSuplente: '-',
    qtdEmpregados: 10,
    gerencia: 10,
    dataCadastro: '27/12/2022',
  },
  {
    id: 2,
    unidade: 'Unidade 4100',
    adminPrincipal: 'Mariana Costa',
    adminSuplente: 'Pedro Alves',
    qtdEmpregados: 25,
    gerencia: 15,
    dataCadastro: '03/01/2023',
  },
  {
    id: 3,
    unidade: 'Unidade 5012',
    adminPrincipal: 'Carlos Mendes',
    adminSuplente: '-',
    qtdEmpregados: 8,
    gerencia: 8,
    dataCadastro: '15/03/2023',
  },
]

const columns: TableColumn<Unidade>[] = [
  { key: 'unidade', header: 'Unidade' },
  { key: 'adminPrincipal', header: <>Administrador<br />Principal</> },
  { key: 'adminSuplente', header: <>Administrador<br />Suplente</> },
  {
    key: 'qtdEmpregados',
    header: <>Quantidade<br />Empregados<br />Prevista</>,
    align: 'center',
    width: '90px',
  },
  { key: 'gerencia', header: 'Gerência:', align: 'center', width: '70px' },
  {
    key: 'atividade',
    header: 'Atividade',
    align: 'center',
    width: '90px',
    render: () => <ActionLink />,
  },
  { key: 'dataCadastro', header: 'Data Cadastro', align: 'center', width: '100px' },
  {
    key: 'editar',
    header: 'Editar',
    align: 'center',
    width: '50px',
    render: () => <ActionIcon type="edit" />,
  },
  {
    key: 'excluir',
    header: 'Excluir',
    align: 'center',
    width: '50px',
    render: () => <ActionIcon type="delete" />,
  },
]

export const tableStories: ComponentStory = {
  name: 'Table',
  category: 'Dados',
  description: 'Tabela de listagem com ações por linha.',
  variants: [
    {
      name: 'Exemplo do sistema (Unidades)',
      render: () => (
        <Table
          columns={columns}
          rows={unidades}
          rowKey={(r) => r.id}
        />
      ),
    },
    {
      name: 'Tabela vazia',
      render: () => (
        <Table
          columns={columns}
          rows={[]}
          rowKey={(r) => r.id}
        />
      ),
    },
  ],
}
