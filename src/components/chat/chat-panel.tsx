import { PanelHeader } from '@/components/layout/panel-header'
import { useChatStore } from '@/stores/chat-store'
import { useCanvasStore } from '@/stores/canvas-store'
import { streamClaudeResponse, parseScreensFromResponse } from '@/lib/claude-api'
import { MessageSquare, Key, Send, Sparkles, Loader2, Bot, User } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'

interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  screens?: boolean
}

export function ChatPanel() {
  const { apiKey, setApiKey, model, setModel, isGenerating, setGenerating } = useChatStore()
  const { setScreens, app, activeScreenId } = useCanvasStore()
  const [showKeyInput, setShowKeyInput] = useState(!apiKey)
  const [keyInput, setKeyInput] = useState('')
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [streamingText, setStreamingText] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, streamingText])

  const sendMessage = async () => {
    if (!message.trim() || isGenerating) return
    const userMsg = message.trim()
    setMessage('')

    const newUserMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: userMsg,
    }
    setMessages((prev) => [...prev, newUserMessage])
    setGenerating(true)
    setStreamingText('')

    try {
      // Build message history for Claude
      const claudeMessages = [...messages, newUserMessage].map((m) => ({
        role: m.role as 'user' | 'assistant',
        content: m.content,
      }))

      // Include current screen context for edits
      const activeScreen = app.screens.find((s) => s.id === activeScreenId)
      const screenContext = activeScreen
        ? JSON.stringify([activeScreen], null, 2)
        : undefined

      const fullText = await streamClaudeResponse(
        apiKey,
        model,
        claudeMessages,
        screenContext,
        {
          onToken: (token) => setStreamingText((prev) => prev + token),
          onComplete: () => {},
          onError: (err) => {
            throw err
          },
        },
      )

      // Try to parse screens from the response
      const screens = parseScreensFromResponse(fullText)
      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: screens
          ? `Generated ${screens.length} screen${screens.length !== 1 ? 's' : ''}. Applied to canvas.`
          : fullText,
        screens: !!screens,
      }

      if (screens) {
        setScreens(screens)
      }

      setMessages((prev) => [...prev, assistantMsg])
      setStreamingText('')
    } catch (err) {
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `Error: ${err instanceof Error ? err.message : 'Unknown error'}`,
      }
      setMessages((prev) => [...prev, errorMsg])
      setStreamingText('')
    } finally {
      setGenerating(false)
    }
  }

  // API key entry
  if (showKeyInput || !apiKey) {
    return (
      <div
        className="h-full flex flex-col"
        style={{ background: 'var(--color-background-secondary)' }}
      >
        <PanelHeader title="Chat" icon={<MessageSquare size={14} />} />
        <div className="flex-1 flex flex-col items-center justify-center gap-4 p-6">
          <div
            className="flex items-center justify-center"
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
            }}
          >
            <Key size={22} style={{ color: 'var(--color-primary)' }} />
          </div>
          <div className="text-center">
            <p className="font-medium mb-1" style={{ fontSize: 14, color: 'var(--color-foreground)' }}>
              Connect to Claude
            </p>
            <p style={{ fontSize: 12, color: 'var(--color-foreground-muted)', lineHeight: 1.5 }}>
              Enter your API key to enable AI&#8209;powered HUD generation
            </p>
          </div>
          <div className="w-full flex flex-col gap-2">
            <input
              type="password"
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && keyInput.trim()) {
                  setApiKey(keyInput.trim())
                  setShowKeyInput(false)
                }
              }}
              placeholder="sk-ant-api03-..."
              className="w-full rounded-lg"
              style={{
                padding: '10px 12px',
                fontSize: 13,
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                color: 'var(--color-foreground)',
                outline: 'none',
              }}
            />
            <button
              onClick={() => {
                if (keyInput.trim()) {
                  setApiKey(keyInput.trim())
                  setShowKeyInput(false)
                }
              }}
              className="w-full rounded-lg font-medium"
              style={{
                padding: '10px 12px',
                fontSize: 13,
                background: 'var(--color-primary)',
                color: '#fff',
              }}
            >
              Save & Connect
            </button>
          </div>
          <p style={{ fontSize: 11, color: 'var(--color-foreground-muted)', textAlign: 'center' }}>
            Stored in localStorage only.
          </p>
        </div>
      </div>
    )
  }

  // Main chat view
  return (
    <div
      className="h-full flex flex-col"
      style={{ background: 'var(--color-background-secondary)' }}
    >
      <PanelHeader
        title="Chat"
        icon={<MessageSquare size={14} />}
        actions={
          <div className="flex items-center gap-2">
            <select
              value={model}
              onChange={(e) => setModel(e.target.value as typeof model)}
              style={{
                fontSize: 10,
                padding: '2px 6px',
                borderRadius: 4,
                background: 'var(--color-surface)',
                color: 'var(--color-foreground-muted)',
                border: '1px solid var(--color-border)',
                outline: 'none',
              }}
            >
              <option value="claude-sonnet-4-6">Sonnet 4.6</option>
              <option value="claude-haiku-4-5-20251001">Haiku 4.5</option>
            </select>
            <button
              onClick={() => setShowKeyInput(true)}
              className="p-1 rounded"
              style={{ color: 'var(--color-foreground-muted)' }}
              title="Change API key"
            >
              <Key size={12} />
            </button>
          </div>
        }
      />

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-auto p-3 flex flex-col gap-3">
        {messages.length === 0 && !streamingText && (
          <div className="flex flex-col items-center justify-center h-full gap-3">
            <div
              className="flex items-center justify-center"
              style={{
                width: 48,
                height: 48,
                borderRadius: 14,
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
              }}
            >
              <Sparkles size={22} style={{ color: 'var(--color-primary)', opacity: 0.6 }} />
            </div>
            <div className="text-center">
              <p className="font-medium mb-1" style={{ fontSize: 13, color: 'var(--color-foreground)' }}>
                Design with AI
              </p>
              <p style={{ fontSize: 11, color: 'var(--color-foreground-muted)', lineHeight: 1.5 }}>
                Describe an app and AI will generate HUD screens for the 600×600 display.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-1.5 mt-1">
              {['Music player', 'Golf tracker', 'Navigation', 'Fitness'].map((ex) => (
                <button
                  key={ex}
                  onClick={() => setMessage(`Design a ${ex.toLowerCase()} app for the Ray-Ban Display`)}
                  className="rounded-full"
                  style={{
                    padding: '4px 10px',
                    fontSize: 11,
                    background: 'var(--color-surface)',
                    border: '1px solid var(--color-border)',
                    color: 'var(--color-foreground-muted)',
                  }}
                >
                  {ex}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg) => (
          <div key={msg.id} className="flex gap-2">
            <div
              className="flex items-center justify-center shrink-0 rounded-md"
              style={{
                width: 24,
                height: 24,
                marginTop: 1,
                background: msg.role === 'user' ? 'var(--color-surface)' : 'var(--color-primary)',
              }}
            >
              {msg.role === 'user' ? (
                <User size={12} style={{ color: 'var(--color-foreground-muted)' }} />
              ) : (
                <Bot size={12} style={{ color: '#fff' }} />
              )}
            </div>
            <div
              className="flex-1 rounded-lg"
              style={{
                padding: '8px 12px',
                fontSize: 12,
                lineHeight: 1.5,
                color: 'var(--color-foreground)',
                background: msg.role === 'user' ? 'var(--color-surface)' : 'transparent',
                border: msg.role === 'user' ? 'none' : '1px solid var(--color-border)',
              }}
            >
              {msg.screens && (
                <div
                  className="flex items-center gap-1.5 mb-1"
                  style={{
                    fontSize: 10,
                    color: 'var(--color-success)',
                    fontWeight: 500,
                  }}
                >
                  <Sparkles size={10} />
                  Screens applied to canvas
                </div>
              )}
              {msg.content}
            </div>
          </div>
        ))}

        {/* Streaming indicator */}
        {streamingText && (
          <div className="flex gap-2">
            <div
              className="flex items-center justify-center shrink-0 rounded-md"
              style={{
                width: 24,
                height: 24,
                marginTop: 1,
                background: 'var(--color-primary)',
              }}
            >
              <Bot size={12} style={{ color: '#fff' }} />
            </div>
            <div
              className="flex-1 rounded-lg"
              style={{
                padding: '8px 12px',
                fontSize: 12,
                lineHeight: 1.5,
                color: 'var(--color-foreground-muted)',
                border: '1px solid var(--color-border)',
                fontFamily: 'var(--font-mono)',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-all',
                maxHeight: 200,
                overflow: 'auto',
              }}
            >
              {streamingText.length > 300
                ? '...' + streamingText.slice(-300)
                : streamingText}
            </div>
          </div>
        )}

        {isGenerating && !streamingText && (
          <div className="flex items-center gap-2 px-2" style={{ color: 'var(--color-foreground-muted)', fontSize: 12 }}>
            <Loader2 size={14} className="animate-spin" />
            Generating...
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-3" style={{ borderTop: '1px solid var(--color-border)' }}>
        <div
          className="flex items-center gap-2 rounded-lg"
          style={{
            padding: '6px 6px 6px 14px',
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
          }}
        >
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                sendMessage()
              }
            }}
            placeholder={isGenerating ? 'Generating...' : 'Design an app...'}
            disabled={isGenerating}
            className="flex-1 bg-transparent"
            style={{
              fontSize: 13,
              color: 'var(--color-foreground)',
              outline: 'none',
              border: 'none',
              opacity: isGenerating ? 0.5 : 1,
            }}
          />
          <button
            onClick={sendMessage}
            disabled={!message.trim() || isGenerating}
            className="rounded-md flex items-center justify-center shrink-0"
            style={{
              width: 32,
              height: 32,
              background: message.trim() && !isGenerating ? 'var(--color-primary)' : 'transparent',
              color: message.trim() && !isGenerating ? '#fff' : 'var(--color-foreground-muted)',
              transition: 'all 0.15s',
              opacity: isGenerating ? 0.5 : 1,
            }}
          >
            {isGenerating ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
          </button>
        </div>
      </div>
    </div>
  )
}
