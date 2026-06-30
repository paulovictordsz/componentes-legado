import { useState } from 'react'
import { Form, FormField } from '../../components/Form/Form'
import { Select } from '../../components/Select/Select'
import { Button } from '../../components/Button/Button'
import { Input } from '../../components/Input/Input'
import { Table, type TableColumn } from '../../components/Table/Table'
import { Modal, ModalFooterButton } from '../../components/Modal/Modal'

/* ── Opções dos selects ─────────────────────────────────────────────────── */
const clienteOptions = [
  { value: 'csn', label: 'Grupo CSN' },
  { value: 'gerdau', label: 'Grupo Gerdau' },
]

const fornecedorOptions = [
  { value: '1', label: '97.066.846/0001-66 – Ana Martell 2727 LTDA' },
  { value: '2', label: '12.345.678/0001-99 – Beta Serviços LTDA' },
]

const gestorContratoOptions = [
  { value: '', label: '[Selecione...]' },
  { value: '1', label: 'Marcos Oliveira – Gerência Suprimentos' },
  { value: '2', label: 'Patrícia Lima – Gerência Contratos' },
  { value: '3', label: 'Ricardo Souza – Gerência Operações' },
]

/* Coordenador de Segurança — preenchimento manual pela operação (lista fixa por
 * unidade/negócio). Não vem da Torre. (Card #25651 — H3) */
const coordenadorSegurancaOptions = [
  { value: '', label: '[Selecione...]' },
  { value: '1', label: '37056476 – Beatriz Almeida 7012' },
  { value: '2', label: '37056477 – Caio Nogueira 7105' },
  { value: '3', label: '37056478 – Débora Carvalho 7210' },
]

const tipoServicoOptions = [
  { value: '', label: '[Selecione...]' },
  { value: '1', label: 'CONTROLE DE PRAGAS' },
  { value: '2', label: 'COBRANÇA DE PESSOA' },
  { value: '3', label: 'LIMPEZA E CONSERVAÇÃO' },
  { value: '4', label: 'MANUTENÇÃO ELÉTRICA' },
]

const tipoContratacaoOptions = [
  { value: '', label: '[Selecione...]' },
  { value: '1', label: 'Spot Reforma' },
  { value: '2', label: 'Contrato Fixo' },
  { value: '3', label: 'Contrato Variável' },
  { value: '4', label: 'Mão de Obra Terceirizada' },
]

const subcontratadasOptions = [
  { value: '1', label: 'Alpha Serviços Industriais Ltda' },
  { value: '2', label: 'Beta Manutenção e Montagem SA' },
  { value: '3', label: 'Gama Soluções em Engenharia' },
]

/* ── Mock de dados recebidos da Torre ───────────────────────────────────── */
const torreMock = {
  numeroPedido: '4500123456',
  unidade: {
    value: '3256',
    label: 'Unidade 3256 – Volta Redonda/RJ',
    // De/para SAP: códigos SAP secundários convertem para a unidade principal (matriz CSN — H6)
    centrosSap: [
      { codigo: '3256', descricao: 'Volta Redonda/RJ', principal: true },
      { codigo: '3299', descricao: 'Distribuição Volta Redonda', principal: false },
    ],
  },
  contraparteCsn: '37056475 – Abel Ferreira 6932',
  negocio: 'Siderurgia',
  comprador: '07091972 – Adelaide Martins 43944',
  responsavelFornecedor: 'lhassane3236 – Gestor Suprimentos',
  numeroContrato: '4600065545',
  dataInicio: '01/04/2026',
  dataTermino: '31/03/2027',
}

/* ── Responsáveis CSN por unidade ───────────────────────────────────────────
 * Origem: Configurações → Cadastro CSN Responsável (por unidade).
 * Uma pessoa por unidade para cada papel; preenchidos automaticamente conforme
 * a unidade do pedido e não editáveis no cadastro. (Card de nomes/exibição — H1)
 */
const csnResponsaveisPorUnidade: Record<string, { saude: string; patrimonial: string }> = {
  '3256': {
    saude: '37056480 – Carla Mendes 8841',
    patrimonial: '37056490 – Daniel Rocha 9920',
  },
  '4102': {
    saude: '37056481 – Eduardo Pires 8842',
    patrimonial: '37056491 – Fernanda Lopes 9921',
  },
}

interface UnidadeVinculada {
  id: number
  unidade: string
  dataMobilizacao: string
  status: string
}

interface Terceiro {
  id: number
  cpf: string
  nome: string
  cargo: string
  origem: 'Contratada' | 'Subcontratada'
  subcontratada?: string
}

interface SubcontratadaItem {
  id: string
  codigo: string
  label: string
}

const unidadesVinculadasMock: UnidadeVinculada[] = [
  { id: 1, unidade: 'Unidade 3256 – Volta Redonda/RJ', dataMobilizacao: '15/04/2026', status: 'Em cadastro' },
  { id: 2, unidade: 'Unidade 4102 – Congonhas/MG', dataMobilizacao: '—', status: 'Pendente mobilização' },
]

const colunasUnidades: TableColumn<UnidadeVinculada>[] = [
  { key: 'unidade', header: 'Unidade' },
  { key: 'dataMobilizacao', header: 'Data de Mobilização', align: 'center', width: '140px' },
  { key: 'status', header: 'Status', align: 'center', width: '160px' },
]

/* Separação visual clara entre contratada principal e subcontratada */
const origemBadge: Record<Terceiro['origem'], string> = {
  'Contratada': 'bg-blue-100 text-blue-700',
  'Subcontratada': 'bg-amber-100 text-amber-700',
}

const colunasTerceiros: TableColumn<Terceiro>[] = [
  { key: 'cpf', header: 'CPF', width: '120px' },
  { key: 'nome', header: 'Nome' },
  { key: 'cargo', header: 'Cargo', width: '160px' },
  {
    key: 'origem', header: 'Origem', align: 'center', width: '130px',
    render: (r) => (
      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${origemBadge[r.origem]}`}>
        {r.origem}
      </span>
    ),
  },
  { key: 'subcontratada', header: 'Subcontratada (SC)', width: '200px', render: (r) => r.subcontratada ?? '—' },
]

/* ── Histórico de integração com a Torre (auditoria) ────────────────────────
 * Toda alteração recebida da Torre fica registrada. Eventos de criação e
 * atualização do pedido (idempotentes — reenvios não duplicam). (Card #25652 — H4)
 */
interface TorreAuditField {
  campo: string
  valor: string
}

interface TorreAuditRecord {
  id: number
  dataHora: string
  evento: 'Criação' | 'Atualização'
  campos: TorreAuditField[]
}

const torreHistoricoMock: TorreAuditRecord[] = [
  {
    id: 2,
    dataHora: '24/06/2026 14:32:10',
    evento: 'Atualização',
    campos: [
      { campo: 'Data de Término', valor: '31/03/2027' },
      { campo: 'Comprador', valor: '07091972 – Adelaide Martins 43944' },
    ],
  },
  {
    id: 1,
    dataHora: '20/06/2026 09:05:00',
    evento: 'Criação',
    campos: [
      { campo: 'Número do Pedido', valor: '4500123456' },
      { campo: 'Unidade', valor: 'Unidade 3256 – Volta Redonda/RJ (SAP 3256)' },
      { campo: 'Negócio', valor: 'Siderurgia' },
      { campo: 'Contraparte CSN', valor: '37056475 – Abel Ferreira 6932' },
      { campo: 'Responsável Fornecedor', valor: 'lhassane3236 – Gestor Suprimentos' },
      { campo: 'Número de Contrato', valor: '4600065545' },
      { campo: 'Data de Início', valor: '01/04/2026' },
    ],
  },
]

const eventoTorreBadge: Record<TorreAuditRecord['evento'], string> = {
  'Criação': 'bg-green-100 text-green-700',
  'Atualização': 'bg-blue-100 text-blue-700',
}

/* Aparência dos campos que vêm da Torre / preenchidos pelo sistema: desabilitados,
 * acinzentados e claramente não clicáveis. */
const torreReadOnlyClass = 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'

function formatSubcontratadaCodigo(index: number): string {
  return `SC${String(index + 1).padStart(2, '0')}`
}

/* Máscara de data dd/mm/aaaa — aceita só dígitos e insere as barras enquanto digita */
function maskData(value: string): string {
  const d = value.replace(/\D/g, '').slice(0, 8)
  if (d.length <= 2) return d
  if (d.length <= 4) return `${d.slice(0, 2)}/${d.slice(2)}`
  return `${d.slice(0, 2)}/${d.slice(2, 4)}/${d.slice(4)}`
}

/* ── Tela ───────────────────────────────────────────────────────────────── */
export function Screen() {
  const [cliente, setCliente] = useState('csn')
  const [semNumeroPedido, setSemNumeroPedido] = useState(false)
  const [fornecedor, setFornecedor] = useState('')
  const [gestorContrato, setGestorContrato] = useState('')
  const [coordenadorSeguranca, setCoordenadorSeguranca] = useState('')
  const [tipoServico, setTipoServico] = useState('')
  const [numEmpregados, setNumEmpregados] = useState('')
  const [tipoContratacao, setTipoContratacao] = useState('')
  const [adicaoContratual, setAdicaoContratual] = useState(false)
  const [dataMobilizacao, setDataMobilizacao] = useState('')
  const [terceiroCpf, setTerceiroCpf] = useState('')
  const [terceiroNome, setTerceiroNome] = useState('')
  const [terceiroCargo, setTerceiroCargo] = useState('')
  const [terceiroOrigem, setTerceiroOrigem] = useState<'Contratada' | 'Subcontratada'>('Contratada')
  const [terceiroSubcontratada, setTerceiroSubcontratada] = useState('')
  const [terceiros, setTerceiros] = useState<Terceiro[]>([])
  const [subcontratadas, setSubcontratadas] = useState<SubcontratadaItem[]>([])
  const [historicoTorreOpen, setHistoricoTorreOpen] = useState(false)

  /* Saúde e Patrimonial são preenchidos automaticamente conforme a unidade do
   * pedido (cadastro CSN por unidade) e não são editáveis aqui. */
  const responsaveisUnidade = csnResponsaveisPorUnidade[torreMock.unidade.value]
    ?? { saude: '—', patrimonial: '—' }

  /* "Todas as unidades": exceção ativada apenas manualmente pelo time corporativo
   * CSN — não editável no cadastro do pedido e nunca vinda pela Torre. */
  const todasUnidades = false

  const handleAddTerceiro = () => {
    if (!terceiroCpf.trim() || !terceiroNome.trim()) return
    // Empregado de subcontratada precisa estar vinculado a uma SC específica
    if (terceiroOrigem === 'Subcontratada' && !terceiroSubcontratada) return
    const sc = subcontratadas.find((s) => s.id === terceiroSubcontratada)
    setTerceiros((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        cpf: terceiroCpf,
        nome: terceiroNome,
        cargo: terceiroCargo,
        origem: terceiroOrigem,
        subcontratada: terceiroOrigem === 'Subcontratada' && sc
          ? `${sc.codigo} – ${sc.label}`
          : undefined,
      },
    ])
    setTerceiroCpf('')
    setTerceiroNome('')
    setTerceiroCargo('')
    setTerceiroSubcontratada('')
  }

  return (
    <div className="min-h-full bg-white py-4 px-4 w-full">
      <div className="mx-auto w-[80%]">

        <h1 className="text-center font-bold text-gray-900 text-base mb-3 tracking-wide uppercase">
          Cadastro de Pedidos
        </h1>

        <div
          className="text-center text-sm font-bold text-gray-800 px-3 py-1"
          style={{ background: '#D2B48C', border: '1px solid #b8975a' }}
        >
          Dados do Cadastro
        </div>

        <div className="flex items-center justify-between gap-2 px-1 py-1.5 text-xs text-gray-500">
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-3 h-3 rounded-sm border border-gray-400 bg-gray-100" />
            Campos em cinza são preenchidos pela integração Torre e ficam bloqueados para edição.
          </span>
          <Button size="sm" variant="default" onClick={() => setHistoricoTorreOpen(true)}>
            Histórico da Torre
          </Button>
        </div>

        <Form border labelWidth="250px">

          <FormField label="Cliente">
            <Select options={clienteOptions} value={cliente} onChange={setCliente} width="100%" />
          </FormField>

          <FormField label="Número do Pedido">
            <div className="flex flex-col gap-1 w-full">
              <Input
                value={semNumeroPedido ? '' : torreMock.numeroPedido}
                disabled
                width="100%"
                className={semNumeroPedido ? 'bg-gray-100 cursor-not-allowed' : torreReadOnlyClass}
              />
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={semNumeroPedido}
                  onChange={(e) => setSemNumeroPedido(e.target.checked)}
                  className="accent-blue-600"
                />
                <span className="text-xs text-gray-700">
                  Marque esta opção caso não tenha o número do pedido
                </span>
              </label>
            </div>
          </FormField>

          <FormField label="Unidade" hint="Código da unidade no SAP da CSN. O pedido é identificado por número do pedido + unidade. Código SAP secundário de uma planta é alocado na unidade principal do Bancodoc.">
            <div className="flex flex-col gap-1 w-full">
              <Input
                value={torreMock.unidade.label}
                disabled
                width="100%"
                className={torreReadOnlyClass}
              />
              <span className="text-xs text-gray-500">
                De/para SAP — centros vinculados a esta unidade principal:{' '}
                {torreMock.unidade.centrosSap
                  .map((c) => `${c.codigo}${c.principal ? ' (principal)' : ''} – ${c.descricao}`)
                  .join('; ')}
                . Códigos SAP secundários convertem para a unidade principal (matriz CSN).
              </span>
            </div>
          </FormField>

          <FormField label="Unidades vinculadas ao pedido" hint="O mesmo número de pedido pode existir em unidades diferentes. Cada combinação pedido + unidade é um cadastro separado — alterar uma não afeta a outra.">
            <div className="flex flex-col gap-1 flex-1 min-w-0">
              <div className="overflow-x-auto w-full">
                <Table
                  columns={colunasUnidades}
                  rows={unidadesVinculadasMock}
                  rowKey={(r) => r.id}
                  emptyMessage="Nenhuma unidade vinculada."
                />
              </div>
              <span className="text-xs text-gray-500">
                Cada unidade (chave pedido + unidade) possui mobilização e dados complementares independentes.
              </span>
            </div>
          </FormField>

          <FormField label="Todas as unidades" hint="Exceção: vincula o pedido a todas as plantas (caso raro). Ativada apenas manualmente pelo time corporativo CSN (Patrícia, Joyce, Suzana) — nunca vem pela Torre.">
            <div className="flex flex-col gap-1 w-full">
              <label className="flex items-center gap-1.5 cursor-not-allowed">
                <input
                  type="checkbox"
                  checked={todasUnidades}
                  disabled
                  readOnly
                  className="accent-blue-600"
                />
                <span className="text-sm text-gray-700">
                  Vincular o pedido a todas as unidades
                </span>
              </label>
              <span className="text-xs text-gray-500">
                Controle exclusivo do time corporativo CSN. Pedidos com esta opção não são
                criados nem alterados pela integração com a Torre.
              </span>
            </div>
          </FormField>

          <FormField label="Fornecedor">
            <Select
              options={fornecedorOptions}
              value={fornecedor}
              onChange={setFornecedor}
              placeholder="Selecione uma opção"
              width="100%"
            />
          </FormField>

          <FormField label="Contraparte CSN" hint="Origem: integração Torre">
            <Input
              value={torreMock.contraparteCsn}
              disabled
              width="100%"
              className={torreReadOnlyClass}
            />
          </FormField>

          <FormField label="Negócio" hint="Nome final a confirmar (Negócio / Tipo de Negócio) — origem: integração Torre">
            <Input
              value={torreMock.negocio}
              disabled
              width="100%"
              className={torreReadOnlyClass}
            />
          </FormField>

          <FormField label="Gestor do Contrato" hint="Opcional — preenchido pela operação (lista interna ligada à unidade). Não vem da Torre.">
            <Select
              options={gestorContratoOptions}
              value={gestorContrato}
              onChange={setGestorContrato}
              width="100%"
            />
          </FormField>

          <FormField label="Coordenador de Segurança" hint="Preenchimento manual pela operação (lista fixa por unidade/negócio). Não vem da Torre.">
            <Select
              options={coordenadorSegurancaOptions}
              value={coordenadorSeguranca}
              onChange={setCoordenadorSeguranca}
              width="100%"
            />
          </FormField>

          <FormField label="Responsável de Saúde" hint="Preenchido automaticamente pela unidade — Configurações → Cadastro CSN Responsável. Não editável.">
            <Input
              value={responsaveisUnidade.saude}
              disabled
              width="100%"
              className={torreReadOnlyClass}
            />
          </FormField>

          <FormField label="Responsável Patrimonial" hint="Preenchido automaticamente pela unidade — Configurações → Cadastro CSN Responsável. Não editável.">
            <Input
              value={responsaveisUnidade.patrimonial}
              disabled
              width="100%"
              className={torreReadOnlyClass}
            />
          </FormField>

          <FormField label="Comprador" hint="Origem: integração Torre — validação RH">
            <Input
              value={torreMock.comprador}
              disabled
              width="100%"
              className={torreReadOnlyClass}
            />
          </FormField>

          <FormField label="Responsável Fornecedor" hint="Origem: integração Torre — Gestor de Suprimentos">
            <Input
              value={torreMock.responsavelFornecedor}
              disabled
              width="100%"
              className={torreReadOnlyClass}
            />
          </FormField>

          <FormField label="Tipo Serviço">
            <Select options={tipoServicoOptions} value={tipoServico} onChange={setTipoServico} width="100%" />
          </FormField>

          <FormField label="Número de Contrato" hint="Origem: integração Torre">
            <Input
              value={torreMock.numeroContrato}
              disabled
              width="100%"
              className={torreReadOnlyClass}
            />
          </FormField>

          {/* Flag manual — marca contrato em processo de adição contratual. */}
          <FormField
            label="Adição contratual"
            hint="Se esta opção estiver marcada, o contrato não será encerrado na data fim preenchida."
          >
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={adicaoContratual}
                onChange={(e) => setAdicaoContratual(e.target.checked)}
                className="accent-blue-600"
              />
              <span className="text-sm text-gray-700">
                Contrato em processo de adição contratual
              </span>
            </label>
          </FormField>

          <FormField label="Número de Empregados">
            <Input
              value={numEmpregados}
              onChange={(e) => setNumEmpregados(e.target.value)}
              width="100px"
            />
          </FormField>

          <FormField label="Data de Início" hint="Origem: integração Torre">
            <Input
              value={torreMock.dataInicio}
              disabled
              width="100px"
              className={torreReadOnlyClass}
            />
          </FormField>

          <FormField label="Data de Término" hint="Origem: integração Torre">
            <Input
              value={torreMock.dataTermino}
              disabled
              width="100px"
              className={torreReadOnlyClass}
            />
          </FormField>

          <FormField label="Tipo de Contratação" hint="Preenchimento manual via lista parametrizada (até existir integração com o questionário).">
            <Select
              options={tipoContratacaoOptions}
              value={tipoContratacao}
              onChange={setTipoContratacao}
              width="100%"
            />
          </FormField>

          <FormField label="Data de Mobilização" hint="Preenchida pelo fornecedor — não vem da Torre. Alterar data de início exige a aprovação/controle já existente; alterar data fim segue a autorização já existente.">
            <Input
              value={dataMobilizacao}
              onChange={(e) => setDataMobilizacao(maskData(e.target.value))}
              width="100px"
              placeholder="dd/mm/aaaa"
              inputMode="numeric"
              maxLength={10}
            />
          </FormField>

          <FormField label="Subcontratadas" hint="Empresas terceiras vinculadas ao pedido principal. Numeração sequencial SC01, SC02, SC03… por fornecedor. A SC não substitui o pedido principal e herda unidade/contrato dele.">
            <SubcontratadasPedidos
              options={subcontratadasOptions}
              value={subcontratadas}
              onChange={setSubcontratadas}
            />
          </FormField>

          <FormField label="Terceiros" hint="Empregados da contratada principal e das subcontratadas. Quem é de uma SC fica vinculado a ela e não aparece como da contratada principal.">
            <div className="flex flex-col gap-2 flex-1 min-w-0 w-full">
              <div className="flex flex-wrap items-end gap-2 w-full">
                <div className="flex flex-col gap-0.5" style={{ width: '140px' }}>
                  <span className="text-xs text-gray-600">CPF</span>
                  <Input value={terceiroCpf} onChange={(e) => setTerceiroCpf(e.target.value)} width="100%" />
                </div>
                <div className="flex flex-col gap-0.5 flex-1 min-w-[180px]">
                  <span className="text-xs text-gray-600">Nome</span>
                  <Input value={terceiroNome} onChange={(e) => setTerceiroNome(e.target.value)} width="100%" />
                </div>
                <div className="flex flex-col gap-0.5" style={{ width: '160px' }}>
                  <span className="text-xs text-gray-600">Cargo</span>
                  <Input value={terceiroCargo} onChange={(e) => setTerceiroCargo(e.target.value)} width="100%" />
                </div>
                <div className="flex flex-col gap-0.5" style={{ width: '150px' }}>
                  <span className="text-xs text-gray-600">Origem</span>
                  <Select
                    options={[
                      { value: 'Contratada', label: 'Contratada' },
                      { value: 'Subcontratada', label: 'Subcontratada' },
                    ]}
                    value={terceiroOrigem}
                    onChange={(v) => {
                      setTerceiroOrigem(v as 'Contratada' | 'Subcontratada')
                      if (v !== 'Subcontratada') setTerceiroSubcontratada('')
                    }}
                    searchable={false}
                    width="100%"
                  />
                </div>
                {terceiroOrigem === 'Subcontratada' && (
                  <div className="flex flex-col gap-0.5" style={{ width: '220px' }}>
                    <span className="text-xs text-gray-600">Subcontratada (SC)</span>
                    <Select
                      options={subcontratadas.map((s) => ({ value: s.id, label: `${s.codigo} – ${s.label}` }))}
                      value={terceiroSubcontratada}
                      onChange={setTerceiroSubcontratada}
                      placeholder={subcontratadas.length ? 'Selecione a SC' : 'Cadastre uma SC acima'}
                      searchable={false}
                      width="100%"
                    />
                  </div>
                )}
                <Button
                  size="sm"
                  onClick={handleAddTerceiro}
                  disabled={terceiroOrigem === 'Subcontratada' && !terceiroSubcontratada}
                >
                  Incluir
                </Button>
              </div>
              <div className="overflow-x-auto w-full">
                <Table
                  columns={colunasTerceiros}
                  rows={terceiros}
                  rowKey={(r) => r.id}
                  emptyMessage="Nenhum terceiro cadastrado."
                />
              </div>
            </div>
          </FormField>

        </Form>

        <div className="flex justify-end gap-2 mt-3">
          <Button variant="primary">Salvar</Button>
          <Button variant="default">Cancelar</Button>
        </div>

      </div>

      {/* Histórico de alterações recebidas da Torre (auditoria) */}
      <Modal
        open={historicoTorreOpen}
        title="Histórico da Integração Torre"
        description="Alterações recebidas da Torre neste pedido. Reenvios são idempotentes — não duplicam o cadastro."
        onClose={() => setHistoricoTorreOpen(false)}
        footer={<ModalFooterButton onClick={() => setHistoricoTorreOpen(false)}>Fechar</ModalFooterButton>}
      >
        <TorreHistoryContent records={torreHistoricoMock} />
      </Modal>
    </div>
  )
}

/* ── TorreHistoryContent — conteúdo do modal de histórico de integração ──── */
function TorreHistoryContent({ records }: { records: TorreAuditRecord[] }) {
  const [expanded, setExpanded] = useState<number | null>(null)

  if (records.length === 0) {
    return <p className="text-sm text-gray-400 italic">Nenhuma alteração recebida da Torre.</p>
  }

  return (
    <div className="flex flex-col divide-y divide-[#D2B48C] border border-[#D2B48C] rounded overflow-hidden">
      {records.map((rec) => {
        const isOpen = expanded === rec.id
        return (
          <div key={rec.id}>
            <button
              type="button"
              onClick={() => setExpanded(isOpen ? null : rec.id)}
              className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors text-left"
            >
              <div className="flex items-center gap-3 flex-wrap">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="flex-shrink-0 text-gray-400">
                  <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.3"/>
                  <path d="M8 4.5V8l2.5 1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="text-sm font-semibold text-gray-800 font-['Poppins',sans-serif]">{rec.dataHora}</span>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${eventoTorreBadge[rec.evento]}`}>
                  {rec.evento}
                </span>
                <span className="text-xs text-gray-400 font-['Poppins',sans-serif]">via Torre</span>
              </div>
              <div className="flex items-center gap-1.5 flex-shrink-0 ml-4">
                <span className="text-xs text-[#0075ff] font-['Poppins',sans-serif]">
                  {isOpen ? 'Ocultar' : `${rec.campos.length} campo${rec.campos.length > 1 ? 's' : ''}`}
                </span>
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none" className={`transition-transform flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`}>
                  <path d="M3 6l5 5 5-5" stroke="#0075ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </button>

            {isOpen && (
              <div className="border-t border-[#D2B48C]">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr style={{ background: '#D2B48C' }}>
                      <th className="px-3 py-1.5 text-left font-bold text-gray-800 w-[45%]">Campo</th>
                      <th className="px-3 py-1.5 text-left font-bold text-gray-800">Valor recebido</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rec.campos.map((campo, i) => (
                      <tr key={i} style={{ background: i % 2 === 0 ? '#FAFAD2' : '#EEE8AA' }}>
                        <td className="px-3 py-1.5 text-gray-800">{campo.campo}</td>
                        <td className="px-3 py-1.5 text-gray-800">{campo.valor}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

/* ── Subcontratadas — select + ícones +/- conforme layout legado ─────────── */
function SubcontratadasPedidos({
  options,
  value,
  onChange,
}: {
  options: { value: string; label: string }[]
  value: SubcontratadaItem[]
  onChange: (v: SubcontratadaItem[]) => void
}) {
  const [selectValue, setSelectValue] = useState('')
  const [highlighted, setHighlighted] = useState<string | null>(null)

  const usedValues = new Set(value.map((v) => v.id))
  const available = options.filter((o) => !usedValues.has(o.value))

  const handleAdd = () => {
    if (!selectValue || usedValues.has(selectValue)) return
    const opt = options.find((o) => o.value === selectValue)
    if (!opt) return
    const codigo = formatSubcontratadaCodigo(value.length)
    onChange([...value, { id: opt.value, codigo, label: opt.label }])
    setSelectValue('')
  }

  const handleRemove = () => {
    if (!highlighted) return
    const next = value.filter((v) => v.id !== highlighted)
    onChange(next.map((item, i) => ({ ...item, codigo: formatSubcontratadaCodigo(i) })))
    setHighlighted(null)
  }

  return (
    <div className="flex flex-col gap-1 w-full">
      <div className="flex items-center gap-1">
        <Select
          options={available}
          value={selectValue}
          onChange={setSelectValue}
          placeholder="Selecione uma opção"
          width="100%"
        />
        <button
          type="button"
          title="Adicionar subcontratada"
          onClick={handleAdd}
          disabled={!selectValue}
          className="flex items-center justify-center w-7 h-7 rounded border border-green-600 bg-green-50 text-green-700 hover:bg-green-100 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          +
        </button>
        <button
          type="button"
          title="Remover subcontratada"
          onClick={handleRemove}
          disabled={!highlighted}
          className="flex items-center justify-center w-7 h-7 rounded border border-red-600 bg-red-50 text-red-700 hover:bg-red-100 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          −
        </button>
      </div>
      <div
        className="border border-gray-400 bg-white overflow-y-auto text-sm"
        style={{ height: '90px' }}
      >
        {value.length === 0 ? (
          <div className="px-2 py-1 text-gray-400 text-xs italic">Nenhum item adicionado</div>
        ) : (
          value.map((item) => (
            <div
              key={item.id}
              onClick={() => setHighlighted(item.id)}
              className="px-2 py-0.5 cursor-pointer select-none"
              style={{
                background: highlighted === item.id ? '#3b82f6' : 'transparent',
                color: highlighted === item.id ? '#fff' : '#111',
              }}
            >
              {item.codigo} – {item.label}
            </div>
          ))
        )}
      </div>
    </div>
  )
}
