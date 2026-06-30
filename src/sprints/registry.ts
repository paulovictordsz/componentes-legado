import type { SprintMeta } from './types'
import { sprint as historicoContratos } from './historico_contratos'
import { sprint as evidenciasAvaliacao } from './evidencias_avaliacao'
import { sprint as cadastroPedidos } from './cadastro_pedidos'

export const sprints: SprintMeta[] = [
  historicoContratos,
  evidenciasAvaliacao,
  cadastroPedidos,
]
