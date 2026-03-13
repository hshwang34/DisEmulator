import { useEffect, useRef, useCallback, useState } from 'react'
import { useGestureStore } from '@/stores/gesture-store'
import { handleGesture } from '@/lib/gestures'
import type { GestureType } from '@/types/gesture'

interface HandLandmark {
  x: number
  y: number
  z: number
}

// Gesture detection from hand landmarks
function detectGesture(
  landmarks: HandLandmark[],
  prevLandmarks: HandLandmark[] | null,
  calibration: { pinchThreshold: number; swipeVelocity: number; twistAngle: number }
): GestureType {
  if (landmarks.length < 21) return 'none'

  const thumbTip = landmarks[4]
  const indexTip = landmarks[8]
  const middleTip = landmarks[12]

  // Index pinch: thumb tip close to index tip
  const indexDist = Math.sqrt(
    (thumbTip.x - indexTip.x) ** 2 +
    (thumbTip.y - indexTip.y) ** 2 +
    (thumbTip.z - indexTip.z) ** 2
  )
  if (indexDist < calibration.pinchThreshold) return 'index-pinch'

  // Middle pinch: thumb tip close to middle tip
  const middleDist = Math.sqrt(
    (thumbTip.x - middleTip.x) ** 2 +
    (thumbTip.y - middleTip.y) ** 2 +
    (thumbTip.z - middleTip.z) ** 2
  )
  if (middleDist < calibration.pinchThreshold) return 'middle-pinch'

  // Swipe detection: palm center velocity between frames
  if (prevLandmarks && prevLandmarks.length >= 21) {
    const prevPalm = prevLandmarks[9] // middle finger base as palm center
    const currPalm = landmarks[9]
    const dx = currPalm.x - prevPalm.x
    const dy = currPalm.y - prevPalm.y
    const velocity = Math.sqrt(dx * dx + dy * dy)

    if (velocity > calibration.swipeVelocity) {
      if (Math.abs(dx) > Math.abs(dy)) {
        return dx > 0 ? 'swipe-right' : 'swipe-left'
      } else {
        return dy > 0 ? 'swipe-down' : 'swipe-up'
      }
    }
  }

  return 'none'
}

export function useMediaPipeHands(videoElement: HTMLVideoElement | null, enabled: boolean) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [fps, setFps] = useState(0)
  const handLandmarkerRef = useRef<any>(null)
  const prevLandmarksRef = useRef<HandLandmark[] | null>(null)
  const frameCountRef = useRef(0)
  const lastFpsTimeRef = useRef(Date.now())
  const animFrameRef = useRef<number>(0)
  const { fireGesture, calibration } = useGestureStore()

  const processFrame = useCallback(() => {
    if (!videoElement || !handLandmarkerRef.current || !enabled) return

    try {
      const results = handLandmarkerRef.current.detectForVideo(videoElement, performance.now())

      if (results?.landmarks?.length > 0) {
        const landmarks = results.landmarks[0]
        const gesture = detectGesture(landmarks, prevLandmarksRef.current, calibration)

        if (gesture !== 'none') {
          fireGesture(gesture)
          handleGesture(gesture)
        }

        prevLandmarksRef.current = landmarks
      } else {
        prevLandmarksRef.current = null
      }

      // FPS counter
      frameCountRef.current++
      const now = Date.now()
      if (now - lastFpsTimeRef.current >= 1000) {
        setFps(frameCountRef.current)
        frameCountRef.current = 0
        lastFpsTimeRef.current = now
      }
    } catch {
      // Frame processing error, skip
    }

    animFrameRef.current = requestAnimationFrame(processFrame)
  }, [videoElement, enabled, calibration, fireGesture])

  useEffect(() => {
    if (!enabled || !videoElement) return

    let cancelled = false

    async function init() {
      try {
        // Dynamic import of MediaPipe
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        const vision = await import(/* @vite-ignore */ 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/vision_bundle.mjs')
        if (cancelled) return

        const { HandLandmarker, FilesetResolver } = vision

        const filesetResolver = await FilesetResolver.forVisionTasks(
          'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm'
        )

        const handLandmarker = await HandLandmarker.createFromOptions(filesetResolver, {
          baseOptions: {
            modelAssetPath:
              'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task',
            delegate: 'GPU',
          },
          numHands: 1,
          runningMode: 'VIDEO',
          minHandDetectionConfidence: 0.5,
          minHandPresenceConfidence: 0.5,
          minTrackingConfidence: 0.5,
        })

        if (cancelled) return
        handLandmarkerRef.current = handLandmarker
        setIsLoaded(true)
        processFrame()
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load MediaPipe')
        }
      }
    }

    init()

    return () => {
      cancelled = true
      cancelAnimationFrame(animFrameRef.current)
      handLandmarkerRef.current?.close()
      handLandmarkerRef.current = null
      setIsLoaded(false)
    }
  }, [enabled, videoElement, processFrame])

  return { isLoaded, error, fps }
}
