import { useState, useMemo } from 'react'
import { Form, FormField, HelpIcon } from '../../components/Form/Form'
import { Select } from '../../components/Select/Select'
import { Button } from '../../components/Button/Button'
import { Input } from '../../components/Input/Input'
import { Table, ActionLink, ActionIcon, type TableColumn } from '../../components/Table/Table'
import { RadioGroup, type RadioOption } from '../../components/RadioGroup/RadioGroup'
import { SelectList } from '../../components/SelectList/SelectList'
import { Modal, ModalFooterButton } from '../../components/Modal/Modal'

/* ── Opções dos selects ─────────────────────────────────────────────────── */
const clienteOptions = [
  { value: '1', label: 'Cliente 2091 S.A' },
  { value: '2', label: 'Cliente 3045 Ltda' },
]

const nivelRiscoOptions = [
  { value: '', label: '[Selecione...]' },
  { value: 'baixo', label: 'Baixo' },
  { value: 'medio', label: 'Médio' },
  { value: 'alto', label: 'Alto' },
  { value: 'critico', label: 'Crítico' },
]

const respSuprimentosOptions = [
  { value: '1', label: '07091972 – Adelaide 43944' },
  { value: '2', label: '07091973 – Carlos 44001' },
]

const respSegurancaOptions = [
  { value: '1', label: '37056475 – Abel 6932' },
  { value: '2', label: '37056476 – Beatriz 7012' },
]

const fornecedorOptions = [
  { value: '1', label: '97.066.846/0001-66 – Ana Martell 2727 LTDA' },
  { value: '2', label: '12.345.678/0001-99 – Beta Serviços LTDA' },
]

const respFornecedorOptions = [
  { value: '1', label: 'lhassane3236' },
  { value: '2', label: 'joao.silva' },
]

const tipoServicoOptions = [
  { value: '1', label: 'CONTROLE DE PRAGAS' },
  { value: '2', label: 'COBRANÇA DE PESSOA' },
  { value: '3', label: 'LIMPEZA E CONSERVAÇÃO' },
  { value: '4', label: 'MANUTENÇÃO ELÉTRICA' },
]

const tipoContratacaoOptions = [
  { value: '1', label: 'Spot Reforma' },
  { value: '2', label: 'Contrato Fixo' },
  { value: '3', label: 'Contrato Variável' },
]

const centroCustoOptions = [
  { value: '1', label: '3451102001 - FIL CSS-C DE DISTRIB' },
  { value: '2', label: '3407102002 - FIL-CRS-G DE LOGIST' },
  { value: '3', label: '3407102003 - FIL-CRS-G DE MANUT' },
]

const subContratadasOptions = [
  { value: '1', label: 'Empresa Alpha Serviços' },
  { value: '2', label: 'Beta Manutenção Ltda' },
  { value: '3', label: 'Gama Soluções SA' },
]

/* ── Histórico de alterações — tipos e dados mock ──────────────────────── */
interface AuditField {
  campo: string
  valor: string
  acao?: 'Inclusão' | 'Edição' | 'Exclusão'
}

interface AuditRecord {
  id: number
  dataHora: string
  usuario: string
  campos: AuditField[]
}

const historicoMock: AuditRecord[] = [
  {
    id: 3,
    dataHora: '20/03/2026 09:05:33',
    usuario: 'Maria Lima',
    campos: [
      { campo: 'Centro de Custo / PEP', valor: 'CC-1234 / PEP-5678', acao: 'Inclusão' },
      { campo: 'SubContratadas', valor: 'Empresa XYZ', acao: 'Edição' },
      { campo: 'Fim da execução do serviço', valor: '20/08/2026' },
    ],
  },
  {
    id: 2,
    dataHora: '19/03/2026 11:40:12',
    usuario: 'João Souza',
    campos: [
      { campo: 'Tipo de Serviço', valor: 'Manutenção Industrial' },
      { campo: 'Início da execução do serviço', valor: '01/04/2026' },
      { campo: 'Fornecedor', valor: 'Empresa ABC LTDA' },
    ],
  },
  {
    id: 1,
    dataHora: '18/03/2026 10:15:00',
    usuario: 'Ana Silva',
    campos: [
      { campo: 'Nível de risco', valor: 'Alto' },
    ],
  },
]

/* ── Grau de risco ──────────────────────────────────────────────────────── */
const grauRiscoOptions: RadioOption[] = [
  { value: 'gr1', label: 'GR1', color: '#cc3300' },
  { value: 'gr2', label: 'GR2', color: '#e07820' },
  { value: 'gr3', label: 'GR3', color: '#b8a800' },
  { value: 'gr4', label: 'GR4', color: '#2e7d32' },
  { value: 'adm', label: 'ADM', color: '#888888' },
]

/* ── Tabela de unidades ─────────────────────────────────────────────────── */
interface Unidade {
  id: number; unidade: string; adminPrincipal: string; adminSuplente: string
  qtdEmpregados: number; gerencia: number; dataCadastro: string
}

const colunasUnidade: TableColumn<Unidade>[] = [
  { key: 'unidade', header: 'Unidade' },
  { key: 'adminPrincipal', header: <>Administrador<br />Principal</> },
  { key: 'adminSuplente', header: <>Administrador<br />Suplente</> },
  { key: 'qtdEmpregados', header: <>Quantidade<br />Empregados<br />Prevista</>, align: 'center', width: '90px' },
  { key: 'gerencia', header: 'Gerência', align: 'center', width: '70px' },
  { key: 'atividade', header: 'Atividade', align: 'center', width: '90px', render: () => <ActionLink /> },
  { key: 'dataCadastro', header: 'Data Cadastro', align: 'center', width: '100px' },
  { key: 'editar', header: 'Editar', align: 'center', width: '50px', render: () => <ActionIcon type="edit" /> },
  { key: 'excluir', header: 'Excluir', align: 'center', width: '50px', render: () => <ActionIcon type="delete" /> },
]

/* ── Helpers ────────────────────────────────────────────────────────────── */
function calcDias(inicio: string, fim: string): string {
  const parse = (s: string) => {
    const [d, m, a] = s.split('/')
    if (!d || !m || !a) return null
    return new Date(Number(a), Number(m) - 1, Number(d))
  }
  const d1 = parse(inicio), d2 = parse(fim)
  if (!d1 || !d2 || isNaN(d1.getTime()) || isNaN(d2.getTime())) return ''
  const diff = Math.round((d2.getTime() - d1.getTime()) / 86_400_000)
  return diff >= 0 ? String(diff) : ''
}

/* ── Histórico de unidades — tipos e dados mock ────────────────────────── */
interface UnidadeAuditRecord {
  id: number
  data: string
  usuario: string
  tipoAlteracao: 'Inclusão' | 'Alteração'
  unidade: string
  administradorPrincipal: string
  administradorSuplente: string
  qtdEmpregadosPrevista: number
  emailNotificacaoSuplente: string
}

const historicoUnidadeMock: UnidadeAuditRecord[] = [
  {
    id: 3,
    data: '06/02/2026 17:46:44',
    usuario: 'Felipe Santos de Moraes',
    tipoAlteracao: 'Alteração',
    unidade: 'Unidade 3256',
    administradorPrincipal: 'Sigfrido',
    administradorSuplente: '-',
    qtdEmpregadosPrevista: 10,
    emailNotificacaoSuplente: 'Sim',
  },
  {
    id: 2,
    data: '30/03/2023 14:06:17',
    usuario: 'Edjares 8211',
    tipoAlteracao: 'Alteração',
    unidade: 'Unidade 3256',
    administradorPrincipal: 'Edjares 8211',
    administradorSuplente: '-',
    qtdEmpregadosPrevista: 10,
    emailNotificacaoSuplente: 'Sim',
  },
  {
    id: 1,
    data: '27/12/2022 18:09:38',
    usuario: 'Rotinas Automáticas',
    tipoAlteracao: 'Inclusão',
    unidade: 'Unidade 3256',
    administradorPrincipal: 'Edjares 8211',
    administradorSuplente: '-',
    qtdEmpregadosPrevista: 10,
    emailNotificacaoSuplente: 'Sim',
  },
]

/* ── Badge de ação ─────────────────────────────────────────────────────── */
const acaoBadge: Record<NonNullable<AuditField['acao']>, string> = {
  'Inclusão':  'bg-green-100 text-green-700',
  'Edição':    'bg-blue-100 text-blue-700',
  'Exclusão':  'bg-red-100 text-red-700',
}

const tipoAlteracaoBadge: Record<UnidadeAuditRecord['tipoAlteracao'], string> = {
  'Inclusão':  'bg-green-100 text-green-700',
  'Alteração': 'bg-blue-100 text-blue-700',
}

/* ── AuditHistoryContent — conteúdo do modal de histórico ──────────────── */
function AuditHistoryContent({ records }: { records: AuditRecord[] }) {
  const [expanded, setExpanded] = useState<number | null>(null)

  if (records.length === 0) {
    return <p className="text-sm text-gray-400 italic">Nenhuma alteração registrada.</p>
  }

  return (
    <div className="flex flex-col divide-y divide-[#D2B48C] border border-[#D2B48C] rounded overflow-hidden">
      {records.map((rec) => {
        const isOpen = expanded === rec.id
        return (
          <div key={rec.id}>
            {/* Cabeçalho do registro */}
            <button
              type="button"
              onClick={() => setExpanded(isOpen ? null : rec.id)}
              className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                {/* Ícone de clock */}
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="flex-shrink-0 text-gray-400">
                  <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.3"/>
                  <path d="M8 4.5V8l2.5 1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <div>
                  <span className="text-sm font-semibold text-gray-800 font-['Poppins',sans-serif]">
                    {rec.dataHora}
                  </span>
                  <span className="text-xs text-gray-400 font-['Poppins',sans-serif] ml-2">
                    por {rec.usuario}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 flex-shrink-0 ml-4">
                <span className="text-xs text-[#0075ff] font-['Poppins',sans-serif]">
                  {isOpen ? 'Ocultar' : `${rec.campos.length} campo${rec.campos.length > 1 ? 's' : ''}`}
                </span>
                <svg
                  width="13" height="13" viewBox="0 0 16 16" fill="none"
                  className={`transition-transform flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`}
                >
                  <path d="M3 6l5 5 5-5" stroke="#0075ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </button>

            {/* Tabela de campos alterados — estilo legado */}
            {isOpen && (
              <div className="border-t border-[#D2B48C]">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr style={{ background: '#D2B48C' }}>
                      <th className="px-3 py-1.5 text-left font-bold text-gray-800 w-[40%]">Campo</th>
                      <th className="px-3 py-1.5 text-left font-bold text-gray-800 w-[18%]">Ação</th>
                      <th className="px-3 py-1.5 text-left font-bold text-gray-800">Valor</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rec.campos.map((campo, i) => (
                      <tr key={i} style={{ background: i % 2 === 0 ? '#FAFAD2' : '#EEE8AA' }}>
                        <td className="px-3 py-1.5 text-gray-800">{campo.campo}</td>
                        <td className="px-3 py-1.5">
                          {campo.acao
                            ? <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${acaoBadge[campo.acao]}`}>{campo.acao}</span>
                            : <span className="text-gray-400">—</span>
                          }
                        </td>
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

/* ── UnidadeHistoryContent — conteúdo do modal de histórico de unidades ── */
function UnidadeHistoryContent({ records }: { records: UnidadeAuditRecord[] }) {
  const [expanded, setExpanded] = useState<number | null>(null)

  if (records.length === 0) {
    return <p className="text-sm text-gray-400 italic">Nenhuma alteração registrada.</p>
  }

  const campos = [
    { key: 'unidade',                  label: 'Unidade' },
    { key: 'administradorPrincipal',   label: 'Administrador Principal' },
    { key: 'administradorSuplente',    label: 'Administrador Suplente' },
    { key: 'qtdEmpregadosPrevista',    label: 'Qtd. Empregados Prevista' },
    { key: 'emailNotificacaoSuplente', label: 'E-mail Notificação Suplente' },
  ] as const

  return (
    <div className="flex flex-col divide-y divide-[#D2B48C] border border-[#D2B48C] rounded overflow-hidden">
      {records.map((rec) => {
        const isOpen = expanded === rec.id
        return (
          <div key={rec.id}>
            {/* Cabeçalho do registro */}
            <button
              type="button"
              onClick={() => setExpanded(isOpen ? null : rec.id)}
              className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="flex-shrink-0 text-gray-400">
                  <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.3"/>
                  <path d="M8 4.5V8l2.5 1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-semibold text-gray-800 font-['Poppins',sans-serif]">
                    {rec.data}
                  </span>
                  <span className="text-xs text-gray-400 font-['Poppins',sans-serif]">
                    por {rec.usuario}
                  </span>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${tipoAlteracaoBadge[rec.tipoAlteracao]}`}>
                    {rec.tipoAlteracao}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 flex-shrink-0 ml-4">
                <span className="text-xs text-[#0075ff] font-['Poppins',sans-serif]">
                  {isOpen ? 'Ocultar' : 'Detalhes'}
                </span>
                <svg
                  width="13" height="13" viewBox="0 0 16 16" fill="none"
                  className={`transition-transform flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`}
                >
                  <path d="M3 6l5 5 5-5" stroke="#0075ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </button>

            {/* Tabela de campos — estilo legado */}
            {isOpen && (
              <div className="border-t border-[#D2B48C]">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr style={{ background: '#D2B48C' }}>
                      <th className="px-3 py-1.5 text-left font-bold text-gray-800 w-[45%]">Campo</th>
                      <th className="px-3 py-1.5 text-left font-bold text-gray-800">Valor</th>
                    </tr>
                  </thead>
                  <tbody>
                    {campos.map(({ key, label }, i) => (
                      <tr key={key} style={{ background: i % 2 === 0 ? '#FAFAD2' : '#EEE8AA' }}>
                        <td className="px-3 py-1.5 text-gray-800">{label}</td>
                        <td className="px-3 py-1.5 text-gray-800">{String(rec[key])}</td>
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

/* ── Tela ───────────────────────────────────────────────────────────────── */
export function Screen() {
  const [cliente, setCliente] = useState('1')
  const [docCompra, setDocCompra] = useState('4600065545')
  const [multiplanta, setMultiplanta] = useState('nao')
  const [unidades] = useState<Unidade[]>([
    { id: 1, unidade: 'Unidade 3256', adminPrincipal: 'Sigfrido', adminSuplente: '-', qtdEmpregados: 10, gerencia: 10, dataCadastro: '27/12/2022' },
  ])
  const [grauRisco, setGrauRisco] = useState('gr1')
  const [nivelRisco, setNivelRisco] = useState('')
  const [qtdEmpregados, setQtdEmpregados] = useState('10')
  const [inicioExecucao, setInicioExecucao] = useState('11/05/2017')
  const [fimExecucao, setFimExecucao] = useState('01/06/2026')
const [respSuprimentos, setRespSuprimentos] = useState('1')
  const [respSeguranca, setRespSeguranca] = useState('1')
  const [fornecedor, setFornecedor] = useState('1')
  const [respFornecedor, setRespFornecedor] = useState('1')
  const [tipoServico, setTipoServico] = useState('1')
  const [contratoGrandeParada, setContratoGrandeParada] = useState('nao')
  const [tipoContratacao, setTipoContratacao] = useState('1')
  const [fornPagaRefeicao, setFornPagaRefeicao] = useState('nao')
  const [fornFretado, setFornFretado] = useState('nao')
  const [centrosCusto, setCentrosCusto] = useState<string[]>(['1'])
  const [centroPrincipal, setCentroPrincipal] = useState('1')
  const [subContratadas, setSubContratadas] = useState<string[]>([])
  const [historicoOpen, setHistoricoOpen] = useState(false)
  const [historicoUnidadeOpen, setHistoricoUnidadeOpen] = useState(false)

  const periodo = useMemo(() => calcDias(inicioExecucao, fimExecucao), [inicioExecucao, fimExecucao])

  const SimNao = ({ name, val, setVal, hint }: { name: string; val: string; setVal: (v: string) => void; hint?: string }) => (
    <>
      <label className="flex items-center gap-1 cursor-pointer">
        <input type="radio" name={name} value="sim" checked={val === 'sim'} onChange={() => setVal('sim')} className="accent-blue-600" />
        <span className="text-sm">Sim</span>
      </label>
      <label className="flex items-center gap-1 cursor-pointer ml-2">
        <input type="radio" name={name} value="nao" checked={val === 'nao'} onChange={() => setVal('nao')} className="accent-blue-600" />
        <span className="text-sm">Não</span>
      </label>
      {hint && <HelpIcon text={hint} />}
    </>
  )

  return (
    <div className="min-h-full bg-white py-6 px-4">
      <div className="mx-auto" style={{ maxWidth: '900px' }}>

        <h1 className="text-center font-bold text-gray-900 text-base mb-3 tracking-wide uppercase">
          Cadastro de Contratos
        </h1>

        <div className="text-center text-sm font-bold text-gray-800 px-3 py-1"
          style={{ background: '#D2B48C', border: '1px solid #b8975a' }}>
          Dados do Cadastro
        </div>

        <Form border labelWidth="250px">

          {/* 1. Cliente */}
          <FormField label="Cliente">
            <Select options={clienteOptions} value={cliente} onChange={setCliente} width="260px" />
          </FormField>

          {/* 2. Documento de Compra */}
          <FormField label="Documento de Compra" hint="Número do documento de compra">
            <Input value={docCompra} onChange={(e) => setDocCompra(e.target.value)} width="200px" />
          </FormField>

          {/* 3. Contrato Multiplanta */}
          <FormField label="Contrato Multiplanta (Várias Unidades)" hint="Indica se o contrato abrange múltiplas unidades">
            <SimNao name="multiplanta" val={multiplanta} setVal={setMultiplanta} />
          </FormField>

          {/* 4. Unidade (Planta) */}
          <FormField label="Unidade (Planta)">
            <div className="flex flex-col gap-1 flex-1 min-w-0">
              <div className="overflow-x-auto w-full">
                <Table columns={colunasUnidade} rows={unidades} rowKey={(r) => r.id} />
              </div>
              <div className="flex gap-1">
                <Button size="sm">Incluir</Button>
                <Button size="sm" onClick={() => setHistoricoUnidadeOpen(true)}>Histórico</Button>
              </div>
            </div>
          </FormField>

          {/* 5. Grau de Risco */}
          <FormField label="Grau de risco do escopo do serviço" hint="Grau de risco conforme matriz de risco">
            <RadioGroup options={grauRiscoOptions} value={grauRisco} onChange={setGrauRisco} />
            <HelpIcon text="Grau de risco do serviço conforme matriz de risco." />
          </FormField>

          {/* 6. Nível de Risco */}
          <FormField label="Nível de Risco" hint="Nível de risco vinculado ao grau selecionado">
            <Select options={nivelRiscoOptions} value={nivelRisco} onChange={setNivelRisco} width="200px" />
          </FormField>

          {/* 7. Quantidade Empregados Prevista */}
          <FormField label="Quantidade Empregados Prevista" hint="Total de empregados previstos no contrato">
            <Input value={qtdEmpregados} onChange={(e) => setQtdEmpregados(e.target.value)} width="100px" />
          </FormField>

          {/* 8. Início da Execução */}
          <FormField label="Início da Execução do Serviço" hint="Data de início da execução">
            <Input value={inicioExecucao} onChange={(e) => setInicioExecucao(e.target.value)} width="100px" placeholder="dd/mm/aaaa" />
          </FormField>

          {/* 9. Fim da Execução */}
          <FormField label="Fim da Execução do Serviço" hint="Data de término da execução">
            <Input value={fimExecucao} onChange={(e) => setFimExecucao(e.target.value)} width="100px" placeholder="dd/mm/aaaa" />
          </FormField>

          {/* 10. Período de Contrato — calculado */}
          <FormField label="Período de Contrato">
            <Input value={periodo} readOnly width="80px" className="bg-gray-100 text-gray-700" />
            <span className="text-sm text-gray-600 ml-1">(Dias)</span>
          </FormField>

          {/* 11. Questionário de Risco Ocupacional */}
          <FormField label="Questionário de Risco Ocupacional" hint="Questionário de risco vinculado ao contrato">
            <Button size="sm" variant="default">Exibir Questionário</Button>
          </FormField>

          {/* 12. Responsável Suprimentos */}
          <FormField label="Responsável Suprimentos" hint="Responsável pela área de suprimentos">
            <Select options={respSuprimentosOptions} value={respSuprimentos} onChange={setRespSuprimentos} width="280px" />
          </FormField>

          {/* 13. Responsável Segurança */}
          <FormField label="Responsável Segurança" hint="Responsável pela área de segurança do trabalho">
            <Select options={respSegurancaOptions} value={respSeguranca} onChange={setRespSeguranca} width="280px" />
          </FormField>

          {/* 14. Fornecedor */}
          <FormField label="Fornecedor" hint="Fornecedor vinculado ao contrato">
            <Select options={fornecedorOptions} value={fornecedor} onChange={setFornecedor} width="320px" />
          </FormField>

          {/* 15. Responsável Fornecedor */}
          <FormField label="Responsável Fornecedor" hint="Responsável pelo lado do fornecedor">
            <Select options={respFornecedorOptions} value={respFornecedor} onChange={setRespFornecedor} width="220px" />
          </FormField>

          {/* 16. Tipo de Serviço */}
          <FormField label="Tipo de Serviço" hint="Tipo de serviço prestado no contrato">
            <Select options={tipoServicoOptions} value={tipoServico} onChange={setTipoServico} width="240px" />
          </FormField>

          {/* 17. Contrato Grande Parada */}
          <FormField label="Contrato Grande Parada" hint="Indica se o contrato é classificado como Grande Parada">
            <SimNao name="contratoGrandeParada" val={contratoGrandeParada} setVal={setContratoGrandeParada} />
          </FormField>

          {/* 18. Tipo de Contratação */}
          <FormField label="Tipo de Contratação" hint="Modalidade de contratação">
            <Select options={tipoContratacaoOptions} value={tipoContratacao} onChange={setTipoContratacao} width="200px" />
          </FormField>

          {/* 19. Fornecedor Paga Refeição */}
          <FormField label="Fornecedor Paga Refeição">
            <SimNao name="fornPagaRefeicao" val={fornPagaRefeicao} setVal={setFornPagaRefeicao} />
          </FormField>

          {/* 20. Fornecedor pode utilizar fretado */}
          <FormField label="Fornecedor pode utilizar fretado da Gerdau">
            <SimNao name="fornFretado" val={fornFretado} setVal={setFornFretado} />
          </FormField>

          {/* 21. Centro de Custo/PEP */}
          <FormField label="Centro de Custo/PEP" hint="Centro de custo ou PEP vinculado ao contrato">
            <SelectList
              options={centroCustoOptions}
              value={centrosCusto}
              onChange={setCentrosCusto}
              principal={centroPrincipal}
              onPrincipalChange={setCentroPrincipal}
              width="420px"
              listHeight="90px"
            />
          </FormField>

          {/* 22. SubContratadas */}
          <FormField label="SubContratadas" hint="Empresas subcontratadas vinculadas ao contrato">
            <SubContratadasList
              options={subContratadasOptions}
              value={subContratadas}
              onChange={setSubContratadas}
            />
          </FormField>

        </Form>

        <div className="flex justify-end gap-2 mt-3">
          <Button variant="primary">Salvar</Button>
          <Button variant="default">Cancelar</Button>
          <Button variant="default" onClick={() => setHistoricoOpen(true)}>Histórico</Button>
        </div>

      </div>

      {/* Modal de histórico de alterações */}
      <Modal
        open={historicoOpen}
        title="Histórico de Alterações"
        description="Trilha de auditoria das alterações realizadas no cadastro de contratos."
        onClose={() => setHistoricoOpen(false)}
        footer={
          <ModalFooterButton onClick={() => setHistoricoOpen(false)}>Fechar</ModalFooterButton>
        }
      >
        <AuditHistoryContent records={historicoMock} />
      </Modal>

      {/* Modal de histórico de unidades (planta) */}
      <Modal
        open={historicoUnidadeOpen}
        title="Histórico de Unidade (Planta)"
        description="Trilha de auditoria das alterações realizadas nas unidades do contrato."
        onClose={() => setHistoricoUnidadeOpen(false)}
        footer={
          <ModalFooterButton onClick={() => setHistoricoUnidadeOpen(false)}>Fechar</ModalFooterButton>
        }
      >
        <UnidadeHistoryContent records={historicoUnidadeMock} />
      </Modal>

    </div>
  )
}

/* ── SubContratadas — select + lista com Adicionar/Editar/Excluir ────────── */
function SubContratadasList({
  options,
  value,
  onChange,
}: {
  options: { value: string; label: string }[]
  value: string[]
  onChange: (v: string[]) => void
}) {
  const [selectValue, setSelectValue] = useState('')
  const [highlighted, setHighlighted] = useState<string | null>(null)

  const added = options.filter((o) => value.includes(o.value))

  return (
    <div className="flex flex-col gap-1" style={{ width: '420px' }}>
      <div className="flex items-center gap-1">
        <Select
          options={options.filter((o) => !value.includes(o.value))}
          value={selectValue}
          onChange={setSelectValue}
          placeholder="[Selecione...]"
          width="100%"
        />
        <Button size="sm" onClick={() => {
          if (!selectValue || value.includes(selectValue)) return
          onChange([...value, selectValue])
          setSelectValue('')
        }} disabled={!selectValue}>Adicionar</Button>
      </div>
      <div className="flex gap-1 items-start">
        <div className="flex-1 border border-gray-400 bg-white overflow-y-auto text-sm" style={{ height: '90px' }}>
          {added.length === 0
            ? <div className="px-2 py-1 text-gray-400 text-xs italic">Nenhum item adicionado</div>
            : added.map((opt) => (
              <div key={opt.value} onClick={() => setHighlighted(opt.value)}
                className="px-2 py-0.5 cursor-pointer select-none"
                style={{ background: highlighted === opt.value ? '#3b82f6' : 'transparent', color: highlighted === opt.value ? '#fff' : '#111' }}>
                {opt.label}
              </div>
            ))}
        </div>
        <div className="flex flex-col gap-1">
          <Button size="sm" disabled={!highlighted}>Editar</Button>
          <Button size="sm" disabled={!highlighted}
            onClick={() => { onChange(value.filter((v) => v !== highlighted)); setHighlighted(null) }}>
            Excluir
          </Button>
        </div>
      </div>
    </div>
  )
}
