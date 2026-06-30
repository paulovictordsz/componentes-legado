import { useState, type ReactNode } from 'react'

/* ── Tipos públicos ────────────────────────────────────────────────────────── */

export interface HistoryItem {
  label: string
  date: string
  details?: string
}

/* ── ActionTimeline ────────────────────────────────────────────────────────── */

interface ActionTimelineProps {
  title?: string
  items: HistoryItem[]
}

export function ActionTimeline({ title = 'Últimas ações', items }: ActionTimelineProps) {
  const [expanded, setExpanded] = useState<number | null>(null)

  return (
    <div className="flex flex-col gap-3">
      {title && (
        <p className="font-semibold text-base text-black leading-[30px] font-['Poppins',sans-serif]">
          {title}
        </p>
      )}

      <div className="flex flex-col gap-3">
        {items.map((item, i) => {
          const isLast = i === items.length - 1
          const isExpanded = expanded === i

          return (
            <div key={i} className="flex gap-1 items-start">
              {/* Coluna do bullet + linha */}
              <div className="flex flex-col items-center pt-[3px] self-stretch w-[11px] flex-shrink-0">
                <div className="w-2 h-2 rounded-full bg-[#3d3d3d] flex-shrink-0" />
                {!isLast && (
                  <div className="w-px flex-1 bg-[#c9c9c9] min-h-[8px]" />
                )}
              </div>

              {/* Conteúdo */}
              <div className="flex flex-col gap-0.5 flex-1 min-w-0 pb-1">
                <p className="font-medium text-base text-[#454545] font-['Poppins',sans-serif] leading-tight capitalize">
                  {item.label}
                </p>

                {item.details !== undefined && (
                  <div className="flex flex-col gap-0.5">
                    <button
                      type="button"
                      onClick={() => setExpanded(isExpanded ? null : i)}
                      className="flex items-center gap-1 text-[13.5px] text-[#0075ff] font-['Poppins',sans-serif] w-fit"
                    >
                      Mais detalhes
                      <svg
                        width="14" height="14" viewBox="0 0 16 16" fill="none"
                        className={`transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                      >
                        <path d="M3 6l5 5 5-5" stroke="#0075ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                    {isExpanded && (
                      <p className="text-[12.7px] text-black font-['Poppins',sans-serif] leading-relaxed">
                        {item.details}
                      </p>
                    )}
                  </div>
                )}

                <p className="text-xs text-[#888] font-['Poppins',sans-serif] capitalize">
                  {item.date}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ── Modal ─────────────────────────────────────────────────────────────────── */

interface ModalProps {
  open: boolean
  title: string
  description?: string
  onClose: () => void
  children: ReactNode
  footer?: ReactNode
}

export function Modal({ open, title, description, onClose, children, footer }: ModalProps) {
  if (!open) return null

  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="bg-white rounded-2xl shadow-[0px_4px_8px_0px_rgba(0,0,0,0.15)] flex flex-col w-full max-w-[771px] max-h-[90vh]">
        {/* Header */}
        <div className="flex items-start justify-between px-8 py-6 border-b border-[#d1d1d1] flex-shrink-0">
          <div className="flex flex-col gap-1 flex-1 min-w-0 pr-4">
            <h2 className="text-2xl font-semibold text-[#3d3d3d] font-['Poppins',sans-serif] leading-tight">
              {title}
            </h2>
            {description && (
              <p className="text-base text-[#888] font-['Poppins',sans-serif] leading-relaxed">
                {description}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="bg-[#f6f6f6] rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 hover:bg-[#e7e7e7] transition-colors mt-0.5"
            aria-label="Fechar"
          >
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M9 1L1 9M1 1l8 8" stroke="#3d3d3d" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 min-h-0 overflow-y-auto p-8">
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div className="bg-[#f6f6f6] flex items-center justify-end px-8 py-6 flex-shrink-0 rounded-b-2xl">
            {footer}
          </div>
        )}
      </div>
    </div>
  )
}

/* ── ModalFooterButton ─────────────────────────────────────────────────────── */

interface ModalFooterButtonProps {
  onClick?: () => void
  children: ReactNode
}

export function ModalFooterButton({ onClick, children }: ModalFooterButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="border border-[#d1d1d1] rounded-lg px-4 py-3 text-sm font-medium text-[#4f4f4f] font-['Poppins',sans-serif] leading-none hover:bg-white transition-colors"
    >
      {children}
    </button>
  )
}
