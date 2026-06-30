import type { ReactNode } from 'react'

/* -------------------------------------------------------------------------- */
/*  Tipos                                                                       */
/* -------------------------------------------------------------------------- */
export interface TableColumn<T> {
  key: string
  header: ReactNode
  render?: (row: T) => ReactNode
  align?: 'left' | 'center' | 'right'
  width?: string
}

interface TableProps<T> {
  columns: TableColumn<T>[]
  rows: T[]
  rowKey: (row: T) => string | number
  emptyMessage?: string
}

/* -------------------------------------------------------------------------- */
/*  Table                                                                       */
/* -------------------------------------------------------------------------- */
export function Table<T>({ columns, rows, rowKey, emptyMessage = 'Nenhum registro encontrado.' }: TableProps<T>) {
  return (
    <div className="w-full border border-[#D2B48C] overflow-x-auto">
      <table className="w-full border-collapse text-sm" style={{ fontFamily: 'verdana, helvetica, arial, sans-serif' }}>
        <thead>
          <tr className="bg-[#D2B48C]">
            {columns.map((col) => (
              <th
                key={col.key}
                style={{ width: col.width }}
                className={[
                  'border-b border-r border-[#D2B48C] px-2 py-1.5 font-bold text-gray-800',
                  'align-bottom last:border-r-0',
                  col.align === 'center' ? 'text-center' :
                  col.align === 'right'  ? 'text-right'  : 'text-left',
                ].join(' ')}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="px-2 py-3 text-center text-gray-500 border-b border-[#D2B48C]"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr
                key={rowKey(row)}
                className="odd:bg-[#FAFAD2] even:bg-[#EEE8AA] border-b border-[#D2B48C] transition-colors"
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={[
                      'px-2 py-1.5 border-r border-[#D2B48C] last:border-r-0 text-gray-800',
                      col.align === 'center' ? 'text-center' :
                      col.align === 'right'  ? 'text-right'  : 'text-left',
                    ].join(' ')}
                  >
                    {col.render
                      ? col.render(row)
                      : String((row as Record<string, unknown>)[col.key] ?? '')}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  Ações de linha prontas                                                      */
/* -------------------------------------------------------------------------- */
interface ActionLinkProps {
  onClick?: () => void
  children?: ReactNode
}

export function ActionLink({ onClick, children = 'Visualizar' }: ActionLinkProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="text-blue-700 underline hover:text-blue-900 text-sm bg-transparent border-none cursor-pointer p-0"
    >
      {children}
    </button>
  )
}

interface ActionIconProps {
  onClick?: () => void
  title?: string
  type: 'edit' | 'delete'
}

export function ActionIcon({ onClick, title, type }: ActionIconProps) {
  if (type === 'edit') {
    return (
      <button
        type="button"
        onClick={onClick}
        title={title ?? 'Editar'}
        className="inline-flex items-center justify-center text-blue-600 hover:text-blue-800 cursor-pointer bg-transparent border-none p-0"
      >
        {/* Ícone de página/editar */}
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <rect x="2" y="1" width="10" height="13" rx="1" stroke="currentColor" strokeWidth="1.5" fill="white"/>
          <path d="M5 5h6M5 7.5h6M5 10h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
          <path d="M10 12l2-2-1.5-1.5-2 2V12h1.5z" fill="currentColor"/>
        </svg>
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={onClick}
      title={title ?? 'Excluir'}
      className="inline-flex items-center justify-center text-red-600 hover:text-red-800 cursor-pointer bg-transparent border-none p-0 font-bold text-base leading-none"
    >
      ✕
    </button>
  )
}
