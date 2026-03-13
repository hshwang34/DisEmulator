import { create } from 'zustand'
import type { GestureEvent, GestureType, GestureCalibration } from '@/types/gesture'

interface GestureState {
  currentGesture: GestureType
  gestureHistory: GestureEvent[]
  isConnected: boolean
  connectionUrl: string
  showLandmarks: boolean
  calibration: GestureCalibration
  twistValue: number

  fireGesture: (type: GestureType, value?: number) => void
  setConnected: (connected: boolean) => void
  setConnectionUrl: (url: string) => void
  toggleLandmarks: () => void
  setCalibration: (cal: Partial<GestureCalibration>) => void
  setTwistValue: (value: number) => void
  clearHistory: () => void
}

const DEFAULT_CALIBRATION: GestureCalibration = {
  pinchThreshold: 0.05,
  swipeVelocity: 0.3,
  twistAngle: 15,
}

export const useGestureStore = create<GestureState>()((set) => ({
  currentGesture: 'none',
  gestureHistory: [],
  isConnected: false,
  connectionUrl: 'ws://localhost:8080',
  showLandmarks: false,
  calibration: DEFAULT_CALIBRATION,
  twistValue: 0,

  fireGesture: (type, value) =>
    set((state) => {
      const event: GestureEvent = {
        type,
        timestamp: Date.now(),
        value,
      }
      return {
        currentGesture: type,
        gestureHistory: [event, ...state.gestureHistory].slice(0, 20),
      }
    }),

  setConnected: (connected) => set({ isConnected: connected }),
  setConnectionUrl: (url) => set({ connectionUrl: url }),
  toggleLandmarks: () => set((state) => ({ showLandmarks: !state.showLandmarks })),
  setCalibration: (cal) =>
    set((state) => ({ calibration: { ...state.calibration, ...cal } })),
  setTwistValue: (value) => set({ twistValue: value }),
  clearHistory: () => set({ gestureHistory: [], currentGesture: 'none' }),
}))
