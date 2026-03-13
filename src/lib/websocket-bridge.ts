import { useEffect, useRef, useState, useCallback } from 'react'

interface WebSocketBridgeOptions {
  url: string
  enabled: boolean
  onFrame: (imageData: string) => void
}

export function useWebSocketBridge({ url, enabled, onFrame }: WebSocketBridgeOptions) {
  const [status, setStatus] = useState<'disconnected' | 'connecting' | 'connected'>('disconnected')
  const [fps, setFps] = useState(0)
  const wsRef = useRef<WebSocket | null>(null)
  const frameCountRef = useRef(0)
  const fpsIntervalRef = useRef<ReturnType<typeof setInterval>>(undefined)
  const reconnectTimeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined)

  const connect = useCallback(() => {
    if (!enabled || !url) return

    setStatus('connecting')

    try {
      const ws = new WebSocket(url)
      wsRef.current = ws

      ws.onopen = () => {
        setStatus('connected')
        // Send config
        ws.send(JSON.stringify({ type: 'config', fps: 15 }))
      }

      ws.onmessage = (event) => {
        try {
          if (typeof event.data === 'string') {
            const msg = JSON.parse(event.data)
            if (msg.type === 'frame' && msg.data) {
              onFrame(msg.data)
              frameCountRef.current++
            }
          } else if (event.data instanceof Blob) {
            // Binary frame data
            const reader = new FileReader()
            reader.onload = () => {
              const base64 = (reader.result as string).split(',')[1]
              if (base64) {
                onFrame(base64)
                frameCountRef.current++
              }
            }
            reader.readAsDataURL(event.data)
          }
        } catch {
          // Skip malformed messages
        }
      }

      ws.onclose = () => {
        setStatus('disconnected')
        wsRef.current = null
        // Auto-reconnect after 3 seconds
        if (enabled) {
          reconnectTimeoutRef.current = setTimeout(connect, 3000)
        }
      }

      ws.onerror = () => {
        ws.close()
      }
    } catch {
      setStatus('disconnected')
      if (enabled) {
        reconnectTimeoutRef.current = setTimeout(connect, 3000)
      }
    }
  }, [url, enabled, onFrame])

  useEffect(() => {
    if (enabled) {
      connect()
    }

    // FPS counter
    fpsIntervalRef.current = setInterval(() => {
      setFps(frameCountRef.current)
      frameCountRef.current = 0
    }, 1000)

    return () => {
      wsRef.current?.close()
      wsRef.current = null
      clearTimeout(reconnectTimeoutRef.current)
      clearInterval(fpsIntervalRef.current)
      setStatus('disconnected')
    }
  }, [enabled, connect])

  const disconnect = useCallback(() => {
    wsRef.current?.close()
    wsRef.current = null
    clearTimeout(reconnectTimeoutRef.current)
  }, [])

  return { status, fps, disconnect }
}
