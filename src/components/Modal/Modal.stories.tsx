import { useState } from 'react'
import { Modal, ActionTimeline, ModalFooterButton, type HistoryItem } from './Modal'
import type { ComponentStory } from '../../showcase/types'

const historicoItems: HistoryItem[] = [
  {
    label: 'Execução recusada',
    date: '12/01/2025',
    details:
      'Após análise detalhada do Plano de Ação apresentado, identificamos que alguns dos dados e encaminhamentos propostos não estão completamente alinhados com as diretrizes ou critérios previamente estabelecidos no programa. Para garantir que todas as ações estejam em conformidade com o escopo definido e atendam às expectativas, recomendamos uma revisão.',
  },
  { label: 'Plano Aprovado', date: '12/01/2025' },
  { label: 'Plano Enviado', date: '02/01/2025' },
  { label: 'Rascunho', date: '10/07/2025' },
]

function ModalHistoricoDemo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="border border-[#d1d1d1] rounded-lg px-4 py-2 text-sm font-['Poppins',sans-serif] text-[#4f4f4f] hover:bg-[#f6f6f6]"
      >
        Abrir Modal
      </button>
      <Modal
        open={open}
        title="Histórico de Ações"
        description="O fornecedor possui o organograma das funções de supervisão da atividade e de saúde e segurança atualizado, para o serviço a ser realizado?"
        onClose={() => setOpen(false)}
        footer={<ModalFooterButton onClick={() => setOpen(false)}>Fechar</ModalFooterButton>}
      >
        <ActionTimeline items={historicoItems} />
      </Modal>
    </>
  )
}

function ModalSimpleDemo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="border border-[#d1d1d1] rounded-lg px-4 py-2 text-sm font-['Poppins',sans-serif] text-[#4f4f4f] hover:bg-[#f6f6f6]"
      >
        Abrir Modal Simples
      </button>
      <Modal
        open={open}
        title="Confirmar ação"
        onClose={() => setOpen(false)}
        footer={<ModalFooterButton onClick={() => setOpen(false)}>Fechar</ModalFooterButton>}
      >
        <p className="text-sm text-[#3d3d3d] font-['Poppins',sans-serif]">
          Conteúdo do modal pode ser qualquer coisa.
        </p>
      </Modal>
    </>
  )
}

export const modalStories: ComponentStory = {
  name: 'Modal',
  category: 'OVERLAY',
  description: 'Modal com header, conteúdo scrollável e footer.',
  variants: [
    {
      name: 'Histórico de Ações',
      render: () => <ModalHistoricoDemo />,
    },
    {
      name: 'Modal simples',
      render: () => <ModalSimpleDemo />,
    },
  ],
}
