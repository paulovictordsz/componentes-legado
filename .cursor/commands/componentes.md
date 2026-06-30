# Catálogo de Componentes Legado

Referência de props para o comando `/nova-tela-sprint`. Todos ficam em `src/components/<Nome>/`.
Em caso de dúvida, **leia o arquivo-fonte** — esta é a fonte de verdade resumida.

Estética legada: bordas/cabeçalhos cor `#D2B48C`, linhas zebradas `#FAFAD2` / `#EEE8AA`,
foco laranja, fonte sans. Modais usam visual moderno (Poppins, cantos arredondados).

---

## Form / FormField / HelpIcon — `components/Form/Form.tsx`

Layout label-à-direita + campo, com linhas zebradas automáticas.

```tsx
<Form border labelWidth="250px">
  <FormField label="Cliente" required hint="texto do tooltip ?">
    <Select ... />
  </FormField>
</Form>
```

- `Form`: `border?: boolean` (default true), `labelWidth?: string` (default `13rem`).
- `FormField`: `label: string` (`:` é adicionado automático), `required?: boolean`
  (mostra `*` vermelho), `hint?: string` (ícone `?` com tooltip), `children`.
- `HelpIcon`: `text?: string` — use solto quando precisar de um `?` extra.

---

## Input — `components/Input/Input.tsx`

Input HTML padrão estilizado. Aceita todas as props de `<input>`.

```tsx
<Input value={v} onChange={(e) => setV(e.target.value)} width="100px" placeholder="dd/mm/aaaa" />
<Input value={x} readOnly width="80px" className="bg-gray-100 text-gray-700" />
```

- `width?: string`, + qualquer prop nativa (`value`, `onChange`, `readOnly`, `disabled`, `placeholder`…).

---

## Select — `components/Select/Select.tsx`

Dropdown com busca embutida.

```tsx
<Select options={opts} value={v} onChange={setV} width="260px" />
```

- `options: { value: string; label: string }[]`
- `value?: string`, `onChange?: (value: string) => void`
- `placeholder?: string` (default `[Selecione...]`)
- `disabled?`, `searchable?` (default true), `width?` (default `220px`)

---

## SelectList — `components/SelectList/SelectList.tsx`

Select + lista de itens adicionados, com Adicionar/Excluir e opção "Principal".

```tsx
<SelectList
  options={opts}
  value={lista} onChange={setLista}
  principal={principal} onPrincipalChange={setPrincipal}
  width="420px" listHeight="90px"
/>
```

- `options`, `value?: string[]`, `onChange?: (string[]) => void`
- `principal?: string`, `onPrincipalChange?: (string) => void` (item marcado como Principal)
- `placeholder?`, `width?` (default `300px`), `listHeight?` (default `100px`)

---

## RadioGroup — `components/RadioGroup/RadioGroup.tsx`

Botões coloridos exclusivos (ex.: grau de risco GR1..GR4).

```tsx
const opts: RadioOption[] = [{ value: 'gr1', label: 'GR1', color: '#cc3300' }, ...]
<RadioGroup options={opts} value={v} onChange={setV} />
```

- `options: { value: string; label: string; color: string }[]`
- `value?: string`, `onChange?: (value: string) => void`

> Para Sim/Não simples, o padrão do projeto é um par de `<input type="radio">` inline
> (ver `SimNao` em `historico_contratos/Screen.tsx`), não o RadioGroup.

---

## Table — `components/Table/Table.tsx`

Tabela genérica tipada, com helpers de ação de linha.

```tsx
const cols: TableColumn<Row>[] = [
  { key: 'nome', header: 'Nome' },
  { key: 'qtd', header: 'Qtd', align: 'center', width: '90px' },
  { key: 'editar', header: 'Editar', align: 'center', render: () => <ActionIcon type="edit" /> },
  { key: 'ver', header: 'Atividade', render: () => <ActionLink /> },
]
<Table columns={cols} rows={rows} rowKey={(r) => r.id} emptyMessage="Nenhum registro." />
```

- `TableColumn<T>`: `key`, `header: ReactNode`, `render?: (row) => ReactNode`,
  `align?: 'left'|'center'|'right'`, `width?: string`.
- `Table<T>`: `columns`, `rows: T[]`, `rowKey: (row) => string|number`, `emptyMessage?`.
- `ActionLink`: `onClick?`, `children?` (default "Visualizar").
- `ActionIcon`: `type: 'edit' | 'delete'`, `onClick?`, `title?`.

---

## Modal / ModalFooterButton — `components/Modal/Modal.tsx`

Modal centralizado (overlay, fecha no backdrop / X). Também exporta `ActionTimeline`.

```tsx
<Modal
  open={open}
  title="Histórico de Alterações"
  description="Trilha de auditoria…"
  onClose={() => setOpen(false)}
  footer={<ModalFooterButton onClick={() => setOpen(false)}>Fechar</ModalFooterButton>}
>
  {/* conteúdo */}
</Modal>
```

- `Modal`: `open: boolean`, `title: string`, `description?: string`, `onClose: () => void`,
  `children`, `footer?: ReactNode`.
- `ModalFooterButton`: `onClick?`, `children`.
- `ActionTimeline`: `title?`, `items: { label; date; details? }[]` — linha do tempo
  com "Mais detalhes" expansível.

---

## Button — `components/Button/Button.tsx`

```tsx
<Button variant="primary">Salvar</Button>
<Button variant="default" size="sm" onClick={...}>Histórico</Button>
```

- `variant?: 'default' | 'primary' | 'danger' | 'ghost'` (default `default`)
- `size?: 'sm' | 'md' | 'lg'` (default `md`), `loading?: boolean`
- + props nativas de `<button>` (`onClick`, `disabled`, `type`…).

---

## Padrões de tela (ver `src/sprints/historico_contratos/Screen.tsx`)

- Título principal: `<h1 className="text-center font-bold ... uppercase">`.
- Faixa de seção: `<div style={{ background: '#D2B48C', border: '1px solid #b8975a' }}>`.
- Rodapé de ações à direita: `Salvar` (primary), `Cancelar` / `Histórico` (default).
- Conteúdo de modal de histórico: lista colapsável com tabela zebrada `#FAFAD2`/`#EEE8AA`
  e cabeçalho `#D2B48C`; badges de ação (Inclusão=verde, Edição=azul, Exclusão=vermelho).
