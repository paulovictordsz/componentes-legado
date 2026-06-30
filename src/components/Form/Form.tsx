import { createContext, useContext, useState, type ReactNode } from 'react'

/* -------------------------------------------------------------------------- */
/*  Contexto interno para largura do label                                     */
/* -------------------------------------------------------------------------- */
const FormContext = createContext({ labelWidth: '13rem' })

/* -------------------------------------------------------------------------- */
/*  Form — container com linhas alternadas                                     */
/* -------------------------------------------------------------------------- */
interface FormProps {
  children: ReactNode
  border?: boolean
  /** Largura da coluna de labels (default: 13rem ~208px) */
  labelWidth?: string
}

export function Form({ children, border = true, labelWidth = '13rem' }: FormProps) {
  return (
    <FormContext.Provider value={{ labelWidth }}>
      <div
        className={[
          'w-full text-sm',
          border ? 'border border-[#D2B48C]' : '',
          '[&>*:nth-child(odd)]:bg-[#FAFAD2]',
          '[&>*:nth-child(even)]:bg-[#EEE8AA]',
        ].join(' ')}
      >
        {children}
      </div>
    </FormContext.Provider>
  )
}

/* -------------------------------------------------------------------------- */
/*  FormField — linha label + campo                                            */
/* -------------------------------------------------------------------------- */
interface FormFieldProps {
  label: string
  required?: boolean
  children: ReactNode
  hint?: string
}

export function FormField({ label, required, children, hint }: FormFieldProps) {
  const { labelWidth } = useContext(FormContext)

  const labelText = label.endsWith(':') ? label : `${label}:`

  return (
    <div className="flex items-start min-h-[26px]">
      {/* Coluna do label */}
      <div
        className="flex-shrink-0 px-2 py-1 text-right"
        style={{ width: labelWidth }}
      >
        <span className="font-bold text-gray-800">
          {required && <span className="text-red-600 mr-0.5">*</span>}
          {labelText}
        </span>
      </div>

      {/* Coluna do campo */}
      <div className="flex-1 px-2 py-1 flex items-center gap-1.5 min-w-0 flex-wrap">
        {children}
        {hint && <HelpIcon text={hint} />}
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  HelpIcon — ícone ? com tooltip customizado                                 */
/* -------------------------------------------------------------------------- */
interface HelpIconProps {
  text?: string
  /** Força tooltip visível — usar apenas em stories/preview */
  forceOpen?: boolean
}

export function HelpIcon({ text, forceOpen = false }: HelpIconProps) {
  const [visible, setVisible] = useState(false)
  const show = forceOpen || visible

  return (
    <span className="relative inline-flex items-center flex-shrink-0">
      {/* Botão ? */}
      <span
        onMouseEnter={() => setVisible(true)}
        onMouseLeave={() => setVisible(false)}
        className="inline-flex items-center justify-center w-4 h-4 rounded-full border border-gray-500 text-gray-600 text-[10px] font-bold leading-none cursor-help select-none bg-white"
      >
        ?
      </span>

      {/* Tooltip */}
      {show && text && (
        <span
          className="absolute left-full top-1/2 -translate-y-1/2 ml-2 z-50 pointer-events-none"
          style={{ minWidth: '220px', maxWidth: '360px' }}
        >
          {/* Seta apontando para esquerda */}
          <span
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-full"
            style={{
              borderTop: '6px solid transparent',
              borderBottom: '6px solid transparent',
              borderRight: '6px solid #7ab3d9',
            }}
          />
          {/* Caixa */}
          <span
            className="block px-3 py-1.5 text-sm text-gray-800 shadow-sm"
            style={{
              background: '#d6eaf8',
              border: '1px solid #7ab3d9',
            }}
          >
            {text}
          </span>
        </span>
      )}
    </span>
  )
}
