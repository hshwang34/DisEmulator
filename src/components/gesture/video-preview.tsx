import { useRef, useEffect, useState, useCallback } from 'react'
import { Camera, CameraOff } from 'lucide-react'

interface VideoPreviewProps {
  onVideoReady?: (video: HTMLVideoElement) => void
}

export function VideoPreview({ onVideoReady }: VideoPreviewProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isActive, setIsActive] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const startCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480, facingMode: 'user' },
      })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play()
        setIsActive(true)
        setError(null)
        onVideoReady?.(videoRef.current)
      }
    } catch (err) {
      setError('Camera access denied')
      setIsActive(false)
    }
  }, [onVideoReady])

  const stopCamera = useCallback(() => {
    if (videoRef.current?.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks()
      tracks.forEach((t) => t.stop())
      videoRef.current.srcObject = null
    }
    setIsActive(false)
    onVideoReady?.(null as unknown as HTMLVideoElement)
  }, [onVideoReady])

  useEffect(() => {
    return () => {
      if (videoRef.current?.srcObject) {
        const tracks = (videoRef.current.srcObject as MediaStream).getTracks()
        tracks.forEach((t) => t.stop())
      }
    }
  }, [])

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <span style={{ fontSize: 11, fontWeight: 500, color: 'var(--color-foreground-muted)' }}>
          Camera
        </span>
        <button
          onClick={isActive ? stopCamera : startCamera}
          className="flex items-center gap-1 rounded"
          style={{
            padding: '2px 8px',
            fontSize: 10,
            background: isActive ? 'rgba(255,68,102,0.1)' : 'var(--color-surface)',
            border: `1px solid ${isActive ? 'var(--color-destructive)' : 'var(--color-border)'}`,
            color: isActive ? 'var(--color-destructive)' : 'var(--color-foreground-muted)',
          }}
        >
          {isActive ? <CameraOff size={10} /> : <Camera size={10} />}
          {isActive ? 'Stop' : 'Start'}
        </button>
      </div>

      <div
        className="rounded-md overflow-hidden relative"
        style={{
          width: 160,
          height: 120,
          background: '#000',
          border: '1px solid var(--color-border)',
        }}
      >
        <video
          ref={videoRef}
          muted
          playsInline
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: 'scaleX(-1)',
          }}
        />
        {!isActive && (
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ color: 'var(--color-foreground-muted)', fontSize: 10 }}
          >
            {error ?? 'Camera off'}
          </div>
        )}
      </div>
    </div>
  )
}
