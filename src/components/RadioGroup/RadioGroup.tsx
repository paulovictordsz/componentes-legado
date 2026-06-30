export interface RadioOption {
  value: string
  label: string
  color: string        // cor da borda e do círculo preenchido
}

interface RadioGroupProps {
  options: RadioOption[]
  value?: string
  onChange?: (value: string) => void
}

export function RadioGroup({ options, value, onChange }: RadioGroupProps) {
  return (
    <div className="flex items-center gap-1 flex-wrap">
      {options.map((opt) => {
        const selected = opt.value === value
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange?.(opt.value)}
            className="flex items-center gap-1 px-2 py-0.5 text-xs font-bold transition-colors"
            style={{
              border: `2px solid ${opt.color}`,
              background: selected ? `${opt.color}18` : 'transparent',
              color: '#333',
            }}
          >
            {/* Círculo radio */}
            <span
              className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full flex-shrink-0"
              style={{ border: `2px solid ${opt.color}` }}
            >
              {selected && (
                <span
                  className="w-2 h-2 rounded-full block"
                  style={{ background: opt.color }}
                />
              )}
            </span>
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}
