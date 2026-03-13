export type GestureType =
  | 'index-pinch'
  | 'middle-pinch'
  | 'double-middle-pinch'
  | 'swipe-left'
  | 'swipe-right'
  | 'swipe-up'
  | 'swipe-down'
  | 'twist'
  | 'none'

export interface GestureEvent {
  type: GestureType
  timestamp: number
  value?: number
  confidence?: number
}

export interface GestureCalibration {
  pinchThreshold: number
  swipeVelocity: number
  twistAngle: number
}
