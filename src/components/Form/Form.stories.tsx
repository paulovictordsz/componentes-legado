import { useState } from 'react'
import type { ComponentStory } from '../../showcase/types'
import { Form, FormField, HelpIcon } from './Form'
import { Select } from '../Select/Select'
import { Button } from '../Button/Button'

const clienteOptions = [
  { value: '1', label: 'Cliente 2091 S.A' },
  { value: '2', label: 'Cliente 3045 Ltda' },
  { value: '3', label: 'Cliente 1234 ME' },
]

function FormDemo() {
  const [cliente, setCliente] = useState('1')
  const [doc, setDoc] = useState('4600065545')
  const [multiplanta, setMultiplanta] = useState('nao')

  return (
    <Form>
      <FormField label="Cliente">
        <Select options={clienteOptions} value={cliente} onChange={setCliente} width="260px" />
      </FormField>

      <FormField label="Documento de Compra" hint="Número do documento de compra">
        <input
          type="text"
          value={doc}
          onChange={(e) => setDoc(e.target.value)}
          className="border border-gray-300 px-1.5 py-0.5 text-sm w-64 focus:outline-none focus:border-orange-400"
        />
      </FormField>

      <FormField label="Contrato Multiplanta (Várias Unidades)" hint="Indica se o contrato abrange múltiplas unidades">
        <label className="flex items-center gap-1 cursor-pointer">
          <input
            type="radio"
            name="multiplanta"
            value="sim"
            checked={multiplanta === 'sim'}
            onChange={() => setMultiplanta('sim')}
            className="accent-blue-600"
          />
          <span>Sim</span>
        </label>
        <label className="flex items-center gap-1 cursor-pointer ml-2">
          <input
            type="radio"
            name="multiplanta"
            value="nao"
            checked={multiplanta === 'nao'}
            onChange={() => setMultiplanta('nao')}
            className="accent-blue-600"
          />
          <span>Não</span>
        </label>
      </FormField>
    </Form>
  )
}

function FormWithActions() {
  return (
    <div className="w-full">
      <Form>
        <FormField label="Nome" required>
          <input
            type="text"
            placeholder="Digite o nome"
            className="border border-gray-300 px-1.5 py-0.5 text-sm w-64 focus:outline-none focus:border-orange-400"
          />
        </FormField>
        <FormField label="Observação">
          <textarea
            rows={3}
            className="border border-gray-300 px-1.5 py-0.5 text-sm w-64 resize-none focus:outline-none focus:border-orange-400"
          />
        </FormField>
      </Form>
      <div className="mt-2 flex gap-2 justify-end">
        <Button variant="default">Cancelar</Button>
        <Button variant="primary">Salvar</Button>
      </div>
    </div>
  )
}

export const formStories: ComponentStory = {
  name: 'Form / FormField',
  category: 'Formulários',
  description: 'Layout de formulário com label lateral e linhas alternadas.',
  variants: [
    {
      name: 'Exemplo do sistema (Cliente, Documento, Radio)',
      render: () => <FormDemo />,
    },
    {
      name: 'Com campo obrigatório e textarea',
      render: () => <FormWithActions />,
    },
    {
      name: 'HelpIcon — tooltip visível',
      render: () => (
        <div className="flex items-center gap-2 pl-4 pt-2 pb-8">
          <span className="text-sm">Número de empregados</span>
          <HelpIcon
            text="Número total de empregados que terão acesso nas unidades da Gerdau."
            forceOpen
          />
        </div>
      ),
    },
  ],
}
