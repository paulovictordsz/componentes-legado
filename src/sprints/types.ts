import type { ComponentType } from 'react'

export interface SprintMeta {
  id: string
  name: string
  description?: string
  status: 'em-andamento' | 'concluido' | 'aguardando'
  screen: ComponentType
}
