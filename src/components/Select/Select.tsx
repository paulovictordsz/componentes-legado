import { useState, useRef, useEffect } from 'react'

export interface SelectOption {
  value: string
  label: string
}

interface SelectProps {
  options: SelectOption[]
  value?: string
  onChange?: (value: string) => void
  placeholder?: string
  disabled?: boolean
  searchable?: boolean
  width?: string
}

export function Select({
  options,
  value,
  onChange,
  placeholder = '[Selecione...]',
  disabled = false,
  searchable = true,
  width = '220px',
}: SelectProps) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const containerRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)

  const selected = options.find((o) => o.value === value)

  const filtered = options.filter((o) =>
    o.label.toLowerCase().includes(search.toLowerCase()),
  )

  useEffect(() => {
    if (open && searchable) {
      setTimeout(() => searchRef.current?.focus(), 50)
    } else {
      setSearch('')
    }
  }, [open, searchable])

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSelect = (opt: SelectOption) => {
    onChange?.(opt.value)
    setOpen(false)
  }

  return (
    <div
      ref={containerRef}
      style={{ width }}
      className="relative select-none text-sm font-sans"
    >
      {/* Trigger */}
      <button
        type="button"
        disabled={disabled}
        onClick={() => !disabled && setOpen((v) => !v)}
        className={[
          'w-full text-left px-2 py-1 bg-white border',
          'focus:outline-none',
          open
            ? 'border-orange-400 border-b-0'
            : 'border-orange-400',
          disabled
            ? 'text-gray-400 cursor-not-allowed bg-gray-50'
            : 'text-gray-800 cursor-pointer',
        ].join(' ')}
      >
        <span className={selected ? 'text-gray-800' : 'text-gray-500'}>
          {selected ? selected.label : placeholder}
        </span>
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute left-0 right-0 z-50 bg-white border border-orange-400 border-t-0 shadow-md">
          {/* Search */}
          {searchable && (
            <div className="flex items-center border-b border-gray-200 px-1 py-1">
              <input
                ref={searchRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 px-1 py-0.5 text-sm outline-none text-gray-700"
              />
              <span className="text-gray-400 px-1">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <circle cx="6.5" cy="6.5" r="5" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </span>
            </div>
          )}

          {/* Options */}
          <ul className="max-h-48 overflow-y-auto">
            {/* Placeholder option */}
            <li
              className={[
                'px-2 py-1 cursor-pointer text-sm',
                !value
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-blue-600 hover:text-white',
              ].join(' ')}
              onMouseDown={() => handleSelect({ value: '', label: placeholder })}
            >
              {placeholder}
            </li>

            {filtered.length === 0 ? (
              <li className="px-2 py-1 text-gray-400 text-sm">Nenhum resultado</li>
            ) : (
              filtered.map((opt) => (
                <li
                  key={opt.value}
                  onMouseDown={() => handleSelect(opt)}
                  className={[
                    'px-2 py-1 cursor-pointer text-sm',
                    opt.value === value
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-800 hover:bg-blue-600 hover:text-white',
                  ].join(' ')}
                >
                  {opt.label}
                </li>
              ))
            )}
          </ul>
        </div>
      )}
    </div>
  )
}
