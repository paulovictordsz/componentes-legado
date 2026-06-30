import type { ComponentStory } from '../../showcase/types'
import { Button } from './Button'

export const buttonStories: ComponentStory = {
  name: 'Button',
  category: 'Ações',
  description: 'Botão de ação do sistema legado.',
  variants: [
    {
      name: 'Default',
      render: () => <Button>Histórico</Button>,
    },
    {
      name: 'Variantes',
      render: () => (
        <div className="flex gap-3 items-center">
          <Button variant="default">Histórico</Button>
          <Button variant="primary">Salvar</Button>
          <Button variant="danger">Excluir</Button>
          <Button variant="ghost">Cancelar</Button>
        </div>
      ),
    },
    {
      name: 'Disabled',
      render: () => (
        <div className="flex gap-3 items-center">
          <Button variant="default" disabled>Histórico</Button>
          <Button variant="primary" disabled>Salvar</Button>
          <Button variant="danger" disabled>Excluir</Button>
        </div>
      ),
    },
    {
      name: 'Loading',
      render: () => <Button variant="primary" loading>Salvando...</Button>,
    },
    {
      name: 'Tamanhos',
      render: () => (
        <div className="flex items-center gap-3">
          <Button size="sm">Pequeno</Button>
          <Button size="md">Médio</Button>
          <Button size="lg">Grande</Button>
        </div>
      ),
    },
  ],
}
