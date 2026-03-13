import { useGestureStore } from '@/stores/gesture-store'
import { Wifi, WifiOff, Settings } from 'lucide-react'
import { useState } from 'react'

export function ConnectionStatus() {
  const { isConnected, connectionUrl, setConnectionUrl } = useGestureStore()
  const [showSettings, setShowSettings] = useState(false)
  const [urlInput, setUrlInput] = useState(connectionUrl)

  return (
    <div className="flex items-center gap-2">
      <div
        className="flex items-center gap-1.5 rounded-md"
        style={{
          padding: '4px 8px',
          fontSize: 10,
          background: isConnected ? 'rgba(0,255,136,0.1)' : 'var(--color-surface)',
          border: `1px solid ${isConnected ? 'rgba(0,255,136,0.2)' : 'var(--color-border)'}`,
          color: isConnected ? 'var(--color-success)' : 'var(--color-foreground-muted)',
        }}
      >
        {isConnected ? <Wifi size={10} /> : <WifiOff size={10} />}
        <span>{isConnected ? 'Connected' : 'Disconnected'}</span>
      </div>

      <button
        onClick={() => setShowSettings(!showSettings)}
        className="p-1 rounded"
        style={{ color: 'var(--color-foreground-muted)' }}
      >
        <Settings size={11} />
      </button>

      {showSettings && (
        <div className="flex items-center gap-1.5">
          <input
            type="text"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="ws://localhost:8080"
            className="rounded"
            style={{
              padding: '3px 6px',
              fontSize: 10,
              width: 160,
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              color: 'var(--color-foreground)',
              outline: 'none',
            }}
          />
          <button
            onClick={() => {
              setConnectionUrl(urlInput)
              setShowSettings(false)
            }}
            className="rounded"
            style={{
              padding: '3px 8px',
              fontSize: 10,
              background: 'var(--color-primary)',
              color: '#fff',
            }}
          >
            Save
          </button>
        </div>
      )}
    </div>
  )
}
