import { create } from 'zustand'

interface ChatState {
  apiKey: string
  model: 'claude-haiku-4-5-20251001' | 'claude-sonnet-4-6'
  isGenerating: boolean

  setApiKey: (key: string) => void
  setModel: (model: ChatState['model']) => void
  setGenerating: (generating: boolean) => void
}

export const useChatStore = create<ChatState>()((set) => ({
  apiKey: localStorage.getItem('claude-api-key') ?? '',
  model: 'claude-sonnet-4-6',
  isGenerating: false,

  setApiKey: (key) => {
    localStorage.setItem('claude-api-key', key)
    set({ apiKey: key })
  },
  setModel: (model) => set({ model }),
  setGenerating: (generating) => set({ isGenerating: generating }),
}))
