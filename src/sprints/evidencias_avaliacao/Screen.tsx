import { useState, useRef, useCallback } from 'react'
import { Button } from '../../components/Button/Button'

/* ── Constantes de validação ────────────────────────────────────────────── */
const MAX_TOTAL_BYTES = 20 * 1024 * 1024
const MAX_NAME_LENGTH = 100
const ALLOWED_TYPES: Record<string, string> = {
  'application/pdf': 'PDF',
  'image/jpeg': 'JPG',
  'image/png': 'PNG',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'DOCX',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'XLSX',
}

/* ── Tipos ──────────────────────────────────────────────────────────────── */
interface Arquivo {
  id: string
  name: string
  displayName: string
  size: number
  mimeType: string
}

interface Requisito {
  id: string
  numero: string
  texto: string
  resposta: 'atende' | 'nao-atende' | null
  arquivos: Arquivo[]
}

interface Secao {
  id: string
  titulo: string
  requisitos: Requisito[]
}

interface Toast {
  id: string
  type: 'success' | 'error'
  message: string
}

/* ── Dados mock ─────────────────────────────────────────────────────────── */
const secoesMock: Secao[] = [
  {
    id: 'obrigatorias',
    titulo: 'Requisitos Obrigatórios',
    requisitos: [
      { id: 'ob1', numero: '1', texto: 'A empresa possui PPRA/PGR atualizado e disponível para consulta?', resposta: null, arquivos: [] },
      { id: 'ob2', numero: '2', texto: 'Os trabalhadores possuem ASO (Atestado de Saúde Ocupacional) em dia?', resposta: null, arquivos: [] },
      { id: 'ob3', numero: '3', texto: 'A empresa possui PCMSO elaborado por médico do trabalho?', resposta: null, arquivos: [] },
      { id: 'ob4', numero: '4', texto: 'Os EPIs exigidos para as atividades são fornecidos e controlados?', resposta: null, arquivos: [] },
      { id: 'ob5', numero: '5', texto: 'Há registro de treinamentos de segurança realizados nos últimos 12 meses?', resposta: null, arquivos: [] },
      { id: 'ob6', numero: '6', texto: 'A empresa possui CIPA constituída e em funcionamento (quando aplicável)?', resposta: null, arquivos: [] },
    ],
  },
  {
    id: 'opcionais',
    titulo: 'Requisitos Opcionais',
    requisitos: [
      { id: 'op1', numero: '1', texto: 'A empresa possui certificação ISO 45001 ou equivalente?', resposta: null, arquivos: [] },
      { id: 'op2', numero: '2', texto: 'Existe programa de gestão de saúde e bem-estar dos trabalhadores?', resposta: null, arquivos: [] },
      { id: 'op3', numero: '3', texto: 'A empresa realiza auditorias internas de segurança periodicamente?', resposta: null, arquivos: [] },
      { id: 'op4', numero: '4', texto: 'Há indicadores de desempenho em segurança monitorados mensalmente?', resposta: null, arquivos: [] },
    ],
  },
]

/* ── Toast ──────────────────────────────────────────────────────────────── */
function ToastContainer({ toasts, onRemove }: { toasts: Toast[]; onRemove: (id: string) => void }) {
  if (toasts.length === 0) return null
  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 flex flex-col gap-2 w-full max-w-md px-4">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg text-sm font-['Poppins',sans-serif] transition-all
            ${t.type === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'}`}
        >
          {t.type === 'success' ? (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="flex-shrink-0">
              <circle cx="8" cy="8" r="7" stroke="white" strokeWidth="1.3"/>
              <path d="M4.5 8l2.5 2.5 4.5-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="flex-shrink-0">
              <circle cx="8" cy="8" r="7" stroke="white" strokeWidth="1.3"/>
              <path d="M8 5v4M8 11v.5" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          )}
          <span className="flex-1">{t.message}</span>
          <button type="button" onClick={() => onRemove(t.id)} className="flex-shrink-0 opacity-80 hover:opacity-100">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M9 1L1 9M1 1l8 8" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      ))}
    </div>
  )
}

/* ── EvidenciaUpload — área de upload de um requisito ───────────────────── */
function EvidenciaUpload({
  requisito,
  onAddArquivo,
  onRemoveArquivo,
  onToast,
}: {
  requisito: Requisito
  onAddArquivo: (reqId: string, arquivo: Arquivo) => void
  onRemoveArquivo: (reqId: string, arquivoId: string) => void
  onToast: (type: Toast['type'], message: string) => void
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const totalBytes = requisito.arquivos.reduce((acc, f) => acc + f.size, 0)

  const handleFiles = useCallback((files: FileList | null) => {
    if (!files) return

    for (const file of Array.from(files)) {
      if (!ALLOWED_TYPES[file.type]) {
        onToast('error', `Formato não permitido: "${file.name}". Use PDF, JPG, PNG, DOCX ou XLSX.`)
        continue
      }
      if (file.name.length > MAX_NAME_LENGTH) {
        onToast('error', `Nome do arquivo excede ${MAX_NAME_LENGTH} caracteres.`)
        continue
      }
      if (file.size + totalBytes > MAX_TOTAL_BYTES) {
        onToast('error', 'Upload não realizado. O arquivo excede o limite máximo permitido (20 MB).')
        continue
      }
      if (totalBytes >= MAX_TOTAL_BYTES) {
        onToast('error', 'Upload não realizado. O arquivo excede o limite máximo permitido (20 MB).')
        break
      }

      const displayName = file.name.length > MAX_NAME_LENGTH
        ? file.name.slice(0, MAX_NAME_LENGTH - 3) + '...'
        : file.name

      onAddArquivo(requisito.id, {
        id: `${Date.now()}-${Math.random()}`,
        name: file.name,
        displayName,
        size: file.size,
        mimeType: file.type,
      })
      onToast('success', `Arquivo "${displayName}" anexado com sucesso.`)
    }

    if (inputRef.current) inputRef.current.value = ''
  }, [requisito.id, requisito.arquivos, totalBytes, onAddArquivo, onToast])

  const usadoMB = (totalBytes / (1024 * 1024)).toFixed(2)
  const limiteMB = 20
  const percentual = Math.min((totalBytes / MAX_TOTAL_BYTES) * 100, 100)

  return (
    <div className="ml-4 mt-2 mb-1">
      {/* Barra de uso */}
      <div className="flex items-center gap-2 mb-2">
        <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all ${percentual >= 100 ? 'bg-red-500' : percentual >= 80 ? 'bg-yellow-500' : 'bg-green-500'}`}
            style={{ width: `${percentual}%` }}
          />
        </div>
        <span className="text-xs text-gray-500 font-['Poppins',sans-serif] whitespace-nowrap">
          {usadoMB} / {limiteMB} MB
        </span>
      </div>

      {/* Botão de upload */}
      <div className="flex items-center gap-2 mb-2">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={totalBytes >= MAX_TOTAL_BYTES}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs border border-gray-400 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed rounded transition-colors font-['Poppins',sans-serif] text-gray-700"
        >
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
            <path d="M13.5 10v2a1.5 1.5 0 01-1.5 1.5H4A1.5 1.5 0 012.5 12v-2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
            <path d="M8 10V3M5.5 5.5L8 3l2.5 2.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Anexar evidência
        </button>
        <span className="text-xs text-gray-400 font-['Poppins',sans-serif]">
          PDF, JPG, PNG, DOCX, XLSX
        </span>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept=".pdf,.jpg,.jpeg,.png,.docx,.xlsx"
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>

      {/* Lista de arquivos */}
      {requisito.arquivos.length > 0 && (
        <div className="border border-[#D2B48C] rounded overflow-hidden">
          {requisito.arquivos.map((arq, i) => (
            <div
              key={arq.id}
              className="flex items-center gap-2 px-3 py-1.5 text-xs font-['Poppins',sans-serif]"
              style={{ background: i % 2 === 0 ? '#f9f9f9' : '#ffffff' }}
            >
              {/* Ícone de tipo */}
              <span className="flex-shrink-0 text-gray-400">
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
                  <rect x="2.5" y="1.5" width="9" height="13" rx="1" stroke="currentColor" strokeWidth="1.3"/>
                  <path d="M5 5h6M5 8h6M5 11h4" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/>
                </svg>
              </span>
              {/* Nome */}
              <span className="flex-1 truncate text-gray-800" title={arq.name}>
                {arq.displayName}
              </span>
              {/* Tamanho */}
              <span className="text-gray-400 flex-shrink-0">
                {arq.size >= 1024 * 1024
                  ? `${(arq.size / (1024 * 1024)).toFixed(1)} MB`
                  : `${Math.round(arq.size / 1024)} KB`}
              </span>
              {/* Check de sucesso */}
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none" className="flex-shrink-0 text-green-500">
                <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.3"/>
                <path d="M4.5 8l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              {/* Excluir */}
              <button
                type="button"
                onClick={() => onRemoveArquivo(requisito.id, arq.id)}
                className="flex-shrink-0 text-gray-400 hover:text-red-500 transition-colors"
                title="Remover arquivo"
              >
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                  <path d="M2 4h12M5 4V2.5A.5.5 0 015.5 2h5a.5.5 0 01.5.5V4M6 7v5M10 7v5M3 4l1 10a1 1 0 001 1h6a1 1 0 001-1L13 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

/* ── RequisitoRow ────────────────────────────────────────────────────────── */
function RequisitoRow({
  requisito,
  index,
  onResposta,
  onAddArquivo,
  onRemoveArquivo,
  onToast,
}: {
  requisito: Requisito
  index: number
  onResposta: (reqId: string, valor: 'atende' | 'nao-atende') => void
  onAddArquivo: (reqId: string, arquivo: Arquivo) => void
  onRemoveArquivo: (reqId: string, arquivoId: string) => void
  onToast: (type: Toast['type'], message: string) => void
}) {
  const bg = index % 2 === 0 ? '#FAFAD2' : '#EEE8AA'
  const temEvidencias = requisito.arquivos.length > 0

  return (
    <tr>
      <td style={{ background: bg }} className="border border-[#D2B48C] px-3 py-2 w-[40px] text-sm font-bold text-gray-800 text-center align-top">
        {requisito.numero}
      </td>
      <td style={{ background: bg }} className="border border-[#D2B48C] px-3 py-2 text-sm text-gray-800">
        {/* Texto + indicador de evidência */}
        <div className="flex items-center gap-2 mb-2">
          <span>{requisito.texto}</span>
          {temEvidencias && (
            <span title={`${requisito.arquivos.length} evidência(s) anexada(s)`} className="flex-shrink-0">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="text-green-600">
                <path d="M13.5 8.5V12A1.5 1.5 0 0112 13.5H4A1.5 1.5 0 012.5 12V4A1.5 1.5 0 014 2.5h3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
                <path d="M9.5 2l3 3-5 5H5V7.5l5-5z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="12.5" cy="3.5" r="2.5" fill="#22c55e"/>
                <path d="M11.2 3.5l1 1 1.5-1.5" stroke="white" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          )}
        </div>

        {/* Radio Atende / Não Atende */}
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-1.5 cursor-pointer text-sm">
            <input
              type="radio"
              name={`req-${requisito.id}`}
              value="atende"
              checked={requisito.resposta === 'atende'}
              onChange={() => onResposta(requisito.id, 'atende')}
              className="accent-blue-600"
            />
            Atende
          </label>
          <label className="flex items-center gap-1.5 cursor-pointer text-sm">
            <input
              type="radio"
              name={`req-${requisito.id}`}
              value="nao-atende"
              checked={requisito.resposta === 'nao-atende'}
              onChange={() => onResposta(requisito.id, 'nao-atende')}
              className="accent-blue-600"
            />
            Não Atende
          </label>
        </div>

        {/* Área de evidência — só quando Atende */}
        {requisito.resposta === 'atende' && (
          <EvidenciaUpload
            requisito={requisito}
            onAddArquivo={onAddArquivo}
            onRemoveArquivo={onRemoveArquivo}
            onToast={onToast}
          />
        )}
      </td>
    </tr>
  )
}

/* ── SecaoAvaliacao ──────────────────────────────────────────────────────── */
function SecaoAvaliacao({
  secao,
  onResposta,
  onAddArquivo,
  onRemoveArquivo,
  onToast,
}: {
  secao: Secao
  onResposta: (secaoId: string, reqId: string, valor: 'atende' | 'nao-atende') => void
  onAddArquivo: (secaoId: string, reqId: string, arquivo: Arquivo) => void
  onRemoveArquivo: (secaoId: string, reqId: string, arquivoId: string) => void
  onToast: (type: Toast['type'], message: string) => void
}) {
  return (
    <div className="mb-4">
      <div
        className="text-sm font-bold text-gray-800 px-3 py-1.5 mb-0"
        style={{ background: '#D2B48C', border: '1px solid #b8975a' }}
      >
        {secao.titulo}
      </div>
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr style={{ background: '#D2B48C' }}>
            <th className="border border-[#D2B48C] px-3 py-1.5 text-left font-bold text-gray-800 w-[40px]">Nº</th>
            <th className="border border-[#D2B48C] px-3 py-1.5 text-left font-bold text-gray-800">Requisito</th>
          </tr>
        </thead>
        <tbody>
          {secao.requisitos.map((req, i) => (
            <RequisitoRow
              key={req.id}
              requisito={req}
              index={i}
              onResposta={(reqId, val) => onResposta(secao.id, reqId, val)}
              onAddArquivo={(reqId, arq) => onAddArquivo(secao.id, reqId, arq)}
              onRemoveArquivo={(reqId, arqId) => onRemoveArquivo(secao.id, reqId, arqId)}
              onToast={onToast}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}

/* ── Tela ────────────────────────────────────────────────────────────────── */
export function Screen() {
  const [secoes, setSecoes] = useState<Secao[]>(secoesMock)
  const [toasts, setToasts] = useState<Toast[]>([])

  const addToast = useCallback((type: Toast['type'], message: string) => {
    const id = `${Date.now()}-${Math.random()}`
    setToasts((prev) => [...prev, { id, type, message }])
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 4000)
  }, [])

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const handleResposta = useCallback((secaoId: string, reqId: string, valor: 'atende' | 'nao-atende') => {
    setSecoes((prev) => prev.map((s) =>
      s.id !== secaoId ? s : {
        ...s,
        requisitos: s.requisitos.map((r) =>
          r.id !== reqId ? r : {
            ...r,
            resposta: valor,
            arquivos: valor === 'nao-atende' ? [] : r.arquivos,
          }
        ),
      }
    ))
  }, [])

  const handleAddArquivo = useCallback((secaoId: string, reqId: string, arquivo: Arquivo) => {
    setSecoes((prev) => prev.map((s) =>
      s.id !== secaoId ? s : {
        ...s,
        requisitos: s.requisitos.map((r) =>
          r.id !== reqId ? r : { ...r, arquivos: [...r.arquivos, arquivo] }
        ),
      }
    ))
  }, [])

  const handleRemoveArquivo = useCallback((secaoId: string, reqId: string, arquivoId: string) => {
    setSecoes((prev) => prev.map((s) =>
      s.id !== secaoId ? s : {
        ...s,
        requisitos: s.requisitos.map((r) =>
          r.id !== reqId ? r : { ...r, arquivos: r.arquivos.filter((a) => a.id !== arquivoId) }
        ),
      }
    ))
  }, [])

  return (
    <div className="min-h-full bg-white py-6 px-4">
      <ToastContainer toasts={toasts} onRemove={removeToast} />

      <div className="mx-auto" style={{ maxWidth: '900px' }}>

        <h1 className="text-center font-bold text-gray-900 text-base mb-3 tracking-wide uppercase">
          Avaliação de Requisitos
        </h1>

        {/* Cabeçalho do contrato */}
        <div className="text-sm font-bold text-gray-800 px-3 py-2 mb-4 flex flex-wrap gap-x-6 gap-y-1"
          style={{ background: '#D2B48C', border: '1px solid #b8975a' }}>
          <span><strong>Contratada:</strong> Demarco</span>
          <span><strong>Unidade:</strong> MG – Belo Horizonte</span>
          <span><strong>Documento de Compra:</strong> 12345</span>
          <span><strong>Referência:</strong> 01/2024</span>
          <span><strong>Pontuação:</strong> 0.00</span>
        </div>

        {/* Seções */}
        {secoes.map((secao) => (
          <SecaoAvaliacao
            key={secao.id}
            secao={secao}
            onResposta={handleResposta}
            onAddArquivo={handleAddArquivo}
            onRemoveArquivo={handleRemoveArquivo}
            onToast={addToast}
          />
        ))}

        {/* Botões */}
        <div className="flex justify-end gap-2 mt-4">
          <Button variant="primary" onClick={() => addToast('success', 'Avaliação salva com sucesso.')}>
            Salvar
          </Button>
          <Button variant="default">Cancelar</Button>
        </div>

      </div>
    </div>
  )
}
