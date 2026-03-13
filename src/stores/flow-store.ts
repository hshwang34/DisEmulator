import { create } from 'zustand'

type TabId = 'left' | 'center' | 'right'

interface FlowState {
  activeTab: TabId
  setActiveTab: (tab: TabId) => void
}

export const useFlowStore = create<FlowState>()((set) => ({
  activeTab: 'center',
  setActiveTab: (tab) => set({ activeTab: tab }),
}))
