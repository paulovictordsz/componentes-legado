import { useState } from 'react'
import { Select, type SelectOption } from '../Select/Select'
import { Button } from '../Button/Button'

interface SelectListProps {
  options: SelectOption[]
  value?: string[]
  onChange?: (value: string[]) => void
  principal?: string
  onPrincipalChange?: (value: string) => void
  placeholder?: string
  width?: string
  listHeight?: string
}

export function SelectList({
  options,
  value = [],
  onChange,
  principal,
  onPrincipalChange,
  placeholder,
  width = '300px',
  listHeight = '100px',
}: SelectListProps) {
  const [selectValue, setSelectValue] = useState('')
  const [highlighted, setHighlighted] = useState<string | null>(null)

  const addedOptions = options.filter((o) => value.includes(o.value))

  const handleAdd = () => {
    if (!selectValue || value.includes(selectValue)) return
    onChange?.([...value, selectValue])
    setSelectValue('')
  }

  const handleRemove = () => {
    if (!highlighted) return
    const next = value.filter((v) => v !== highlighted)
    onChange?.(next)
    if (principal === highlighted) onPrincipalChange?.('')
    setHighlighted(null)
  }

  const handleDefinirPrincipal = () => {
    if (!highlighted) return
    onPrincipalChange?.(highlighted)
  }

  const labelOf = (val: string) => {
    const opt = options.find((o) => o.value === val)
    if (!opt) return val
    return opt.value === principal ? `${opt.label} (Principal)` : opt.label
  }

  return (
    <div className="flex flex-col gap-1" style={{ width }}>
      {/* Linha superior: select + botão Adicionar */}
      <div className="flex items-center gap-1">
        <Select
          options={options.filter((o) => !value.includes(o.value))}
          value={selectValue}
          onChange={setSelectValue}
          placeholder={placeholder ?? '[Selecione...]'}
          width="100%"
        />
        <Button size="sm" onClick={handleAdd} disabled={!selectValue}>
          Adicionar
        </Button>
      </div>

      {/* Lista + botões */}
      <div className="flex gap-1 items-start">
        {/* Listbox */}
        <div
          className="flex-1 border border-gray-400 bg-white overflow-y-auto text-sm"
          style={{ height: listHeight }}
        >
          {addedOptions.length === 0 ? (
            <div className="px-2 py-1 text-gray-400 text-xs italic">Nenhum item adicionado</div>
          ) : (
            addedOptions.map((opt) => (
              <div
                key={opt.value}
                onClick={() => setHighlighted(opt.value)}
                className="px-2 py-0.5 cursor-pointer select-none"
                style={{
                  background: highlighted === opt.value ? '#3b82f6' : 'transparent',
                  color: highlighted === opt.value ? '#fff' : '#111',
                }}
              >
                {labelOf(opt.value)}
              </div>
            ))
          )}
        </div>

        {/* Botões de ação */}
        <div className="flex flex-col gap-1">
          <Button size="sm" onClick={handleRemove} disabled={!highlighted}>
            Excluir
          </Button>
          <Button size="sm" onClick={handleDefinirPrincipal} disabled={!highlighted}>
            Definir Principal
          </Button>
        </div>
      </div>
    </div>
  )
}
