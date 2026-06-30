import { useState, useEffect, useCallback } from 'react'
import { registry } from './registry'
import { sprints } from '../sprints/registry'
import type { ComponentStory } from './types'
import type { SprintMeta } from '../sprints/types'

type View =
  | { kind: 'component'; item: ComponentStory }
  | { kind: 'sprint-gallery' }
  | { kind: 'sprint-detail'; item: SprintMeta }

const statusLabel: Record<SprintMeta['status'], string> = {
  'em-andamento': 'Em andamento',
  'concluido': 'Concluído',
  'aguardando': 'Aguardando',
}

const statusColor: Record<SprintMeta['status'], string> = {
  'em-andamento': 'bg-blue-100 text-blue-700',
  'concluido': 'bg-green-100 text-green-700',
  'aguardando': 'bg-yellow-100 text-yellow-700',
}

/* ── URL helpers ────────────────────────────────────────────────────────── */

function slugify(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

function hashToView(hash: string): View {
  const path = hash.replace(/^#\/?/, '')

  if (!path || path === 'sprints') {
    return { kind: 'sprint-gallery' }
  }
  if (path.startsWith('sprints/')) {
    const id = path.slice('sprints/'.length)
    const sprint = sprints.find((s) => s.id === id)
    if (sprint) return { kind: 'sprint-detail', item: sprint }
    return { kind: 'sprint-gallery' }
  }
  if (path.startsWith('components/')) {
    const slug = path.slice('components/'.length)
    const comp = registry.find((c) => slugify(c.name) === slug)
    if (comp) return { kind: 'component', item: comp }
  }

  return registry[0] ? { kind: 'component', item: registry[0] } : { kind: 'sprint-gallery' }
}

function viewToHash(view: View): string {
  if (view.kind === 'sprint-gallery') return '#/sprints'
  if (view.kind === 'sprint-detail') return `#/sprints/${view.item.id}`
  return `#/components/${slugify(view.item.name)}`
}

/* ── CopyLinkButton ─────────────────────────────────────────────────────── */

function CopyLinkButton({ hash }: { hash: string }) {
  const [copied, setCopied] = useState(false)

  const copy = useCallback((e: React.MouseEvent) => {
    e.stopPropagation()
    const url = `${window.location.origin}${window.location.pathname}${hash}`
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }, [hash])

  return (
    <button
      type="button"
      onClick={copy}
      title="Copiar link"
      className="flex items-center gap-1 text-xs text-gray-400 hover:text-gray-700 transition-colors flex-shrink-0 px-1.5 py-0.5 rounded hover:bg-gray-100"
    >
      {copied ? (
        <>
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
            <path d="M3 8l4 4 6-6" stroke="#22c55e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="text-green-600">Copiado!</span>
        </>
      ) : (
        <>
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
            <path d="M6.5 9.5a3.5 3.5 0 0 0 5 0l2-2a3.5 3.5 0 0 0-5-5L7 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
            <path d="M9.5 6.5a3.5 3.5 0 0 0-5 0l-2 2a3.5 3.5 0 0 0 5 5L9 12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
          </svg>
          <span>Copiar link</span>
        </>
      )}
    </button>
  )
}

/* ── Showcase ───────────────────────────────────────────────────────────── */

export function Showcase() {
  const [view, setView] = useState<View>(() => hashToView(window.location.hash))
  const [search, setSearch] = useState('')

  function navigate(next: View) {
    const hash = viewToHash(next)
    window.location.hash = hash
    setView(next)
  }

  useEffect(() => {
    function onHashChange() {
      setView(hashToView(window.location.hash))
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  /* ── Sprint detail — tela full (sem sidebar) ──────────────────────────── */
  if (view.kind === 'sprint-detail') {
    const S = view.item.screen
    return (
      <div className="flex flex-col h-full bg-white font-sans">
        <div className="flex items-center gap-3 px-4 py-2 border-b border-gray-200 bg-white flex-shrink-0">
          <button
            type="button"
            onClick={() => navigate({ kind: 'sprint-gallery' })}
            className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-800 transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Sprints
          </button>
          <span className="text-gray-300">/</span>
          <span className="text-sm font-medium text-gray-800">{view.item.name}</span>
          <div className="ml-auto flex items-center gap-2">
            <CopyLinkButton hash={viewToHash(view)} />
            <span className={`text-xs px-2 py-0.5 rounded-full ${statusColor[view.item.status]}`}>
              {statusLabel[view.item.status]}
            </span>
          </div>
        </div>
        <div className="flex-1 min-h-0 overflow-y-auto">
          <S />
        </div>
      </div>
    )
  }

  /* ── Layout com sidebar ───────────────────────────────────────────────── */
  const categories = [...new Set(registry.map((c) => c.category))]
  const filtered = registry.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()),
  )
  const byCategory = categories.reduce<Record<string, ComponentStory[]>>(
    (acc, cat) => {
      acc[cat] = filtered.filter((c) => c.category === cat)
      return acc
    },
    {},
  )

  return (
    <div className="flex h-full overflow-hidden bg-white font-sans">
      {/* Sidebar */}
      <aside className="w-56 flex-shrink-0 min-h-0 border-r border-gray-200 bg-white flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <h1 className="text-xs font-semibold text-gray-900 tracking-wide uppercase">Componentes</h1>
          <p className="text-xs text-gray-400 mt-0.5">Sistema Legado</p>
        </div>

        <div className="p-3">
          <input
            type="text"
            placeholder="Buscar..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-2 py-1 text-xs border border-gray-200 rounded outline-none focus:border-blue-400"
          />
        </div>

        <nav className="flex-1 overflow-y-auto px-2 pb-4">
          <div className="mt-1 mb-3">
            <button
              onClick={() => navigate({ kind: 'sprint-gallery' })}
              className={`w-full text-left px-3 py-1.5 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${
                view.kind === 'sprint-gallery'
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="flex-shrink-0">
                <rect x="1" y="1" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.4"/>
                <rect x="9" y="1" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.4"/>
                <rect x="1" y="9" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.4"/>
                <rect x="9" y="9" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.4"/>
              </svg>
              Sprints
              <span className="ml-auto text-xs bg-gray-100 text-gray-500 rounded-full px-1.5 py-0.5">
                {sprints.length}
              </span>
            </button>
          </div>

          <div className="border-t border-gray-100 mb-2" />

          {Object.entries(byCategory).map(([category, components]) =>
            components.length === 0 ? null : (
              <div key={category} className="mt-3">
                <p className="px-2 py-1 text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                  {category}
                </p>
                {components.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => navigate({ kind: 'component', item: c })}
                    className={`w-full text-left px-3 py-1.5 rounded-md text-sm transition-colors ${
                      view.kind === 'component' && view.item.name === c.name
                        ? 'bg-blue-50 text-blue-700 font-medium'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            ),
          )}
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1 min-h-0 overflow-y-auto">
        {view.kind === 'sprint-gallery' ? (
          <div className="p-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-1">Sprints</h2>
            <p className="text-sm text-gray-400 mb-6">Telas e fluxos em desenvolvimento</p>

            {sprints.length === 0 ? (
              <p className="text-sm text-gray-400 italic">Nenhuma sprint cadastrada.</p>
            ) : (
              <div className="grid grid-cols-3 gap-4">
                {sprints.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => navigate({ kind: 'sprint-detail', item: s })}
                    className="text-left border border-gray-200 rounded-xl p-5 hover:border-blue-300 hover:shadow-sm transition-all bg-white group"
                  >
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-100 transition-colors">
                        <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
                          <rect x="1" y="1" width="6" height="6" rx="1" stroke="#3b82f6" strokeWidth="1.4"/>
                          <rect x="9" y="1" width="6" height="6" rx="1" stroke="#3b82f6" strokeWidth="1.4"/>
                          <rect x="1" y="9" width="6" height="6" rx="1" stroke="#3b82f6" strokeWidth="1.4"/>
                          <rect x="9" y="9" width="6" height="6" rx="1" stroke="#3b82f6" strokeWidth="1.4"/>
                        </svg>
                      </div>
                      <span className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${statusColor[s.status]}`}>
                        {statusLabel[s.status]}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900 leading-snug">{s.name}</p>
                    {s.description && (
                      <p className="text-xs text-gray-400 mt-1 leading-relaxed">{s.description}</p>
                    )}
                    <div className="flex items-center justify-between mt-3">
                      <p className="text-xs text-blue-500 group-hover:underline">Abrir tela →</p>
                      <CopyLinkButton hash={`#/sprints/${s.id}`} />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

        ) : (
          <div className="p-8">
            <div className="mb-6">
              <div className="flex items-start justify-between gap-4">
                <h2 className="text-2xl font-semibold text-gray-900">{view.item.name}</h2>
                <CopyLinkButton hash={viewToHash(view)} />
              </div>
              {view.item.description && (
                <p className="mt-1 text-sm text-gray-500">{view.item.description}</p>
              )}
              <span className="inline-block mt-2 text-[11px] px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full">
                {view.item.category}
              </span>
            </div>
            <div className="grid gap-6">
              {view.item.variants.map((variant) => (
                <div key={variant.name} className="bg-white border border-gray-200 rounded-xl">
                  <div className="px-4 py-2 border-b border-gray-100 bg-gray-50 rounded-t-xl">
                    <span className="text-xs font-medium text-gray-500">{variant.name}</span>
                  </div>
                  <div className="p-8 flex items-center justify-center min-h-[100px]">
                    {variant.render()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
