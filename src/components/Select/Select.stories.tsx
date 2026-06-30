import { useState } from 'react'
import type { ComponentStory } from '../../showcase/types'
import { Select } from './Select'

const riskOptions = [
  { value: '1', label: 'Sério - Muito Alta - 20' },
  { value: '2', label: 'Catastrófico - Media - 22' },
  { value: '3', label: 'Moderado - Baixa - 10' },
  { value: '4', label: 'Insignificante - Alta - 5' },
]

function SelectControlled({ initialValue = '' }: { initialValue?: string }) {
  const [value, setValue] = useState(initialValue)
  return (
    <Select
      options={riskOptions}
      value={value}
      onChange={setValue}
    />
  )
}

function SelectOpen() {
  // Renderiza já aberto simulando o estado open
  const [value, setValue] = useState('')
  return (
    <div style={{ height: 200, display: 'flex', alignItems: 'flex-start' }}>
      <Select
        options={riskOptions}
        value={value}
        onChange={setValue}
      />
    </div>
  )
}

export const selectStories: ComponentStory = {
  name: 'Select',
  category: 'Formulários',
  description: 'Campo de seleção com busca integrada.',
  variants: [
    {
      name: 'Default (sem seleção)',
      render: () => <SelectControlled />,
    },
    {
      name: 'Com valor selecionado',
      render: () => <SelectControlled initialValue="1" />,
    },
    {
      name: 'Desabilitado',
      render: () => (
        <Select options={riskOptions} disabled />
      ),
    },
    {
      name: 'Aberto (interaja para ver)',
      render: () => <SelectOpen />,
    },
    {
      name: 'Lado a lado (vários)',
      render: () => (
        <div className="flex gap-4">
          <SelectControlled />
          <SelectControlled initialValue="2" />
        </div>
      ),
    },
  ],
}
