import type { ComponentStory } from './types'
import { buttonStories } from '../components/Button/Button.stories'
import { selectStories } from '../components/Select/Select.stories'
import { formStories } from '../components/Form/Form.stories'
import { tableStories } from '../components/Table/Table.stories'
import { modalStories } from '../components/Modal/Modal.stories'

export const registry: ComponentStory[] = [
  tableStories,
  formStories,
  selectStories,
  buttonStories,
  modalStories,
]
