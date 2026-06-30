import type { ReactNode } from 'react'

export interface StoryVariant {
  name: string
  render: () => ReactNode
}

export interface ComponentStory {
  name: string
  category: string
  description?: string
  variants: StoryVariant[]
}
