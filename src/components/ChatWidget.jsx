import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const suggestions = [
  'What has Manjiri built?',
  'Which technologies does she know?',
  'Tell me about her experience',
  'Is she working on any AI projects?',
]

const welcome = {
  role: 'model',
  text: "Hi! I'm Manjiri's assistant. Ask me anything about her work, projects or skills.",
}

function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([welcome])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
   const endRef = useRef(null)

  const closeChat = () => {
    setOpen(false)
    setMessages([welcome])
    setInput('')
    setLoading(false)
  }

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading, open])

  const send = async (text) => {
    const question = text.trim()
    if (!question || loading) return

    const next = [...messages, { role: 'user', text: question }]
    setMessages(next)
    setInput('')
    setLoading(true)

    try {
      const history = next.filter((m) => m !== welcome)
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history }),
      })
      const data = await res.json()
      setMessages([...next, { role: 'model', text: data.reply || 'Sorry, something went wrong.' }])
    } catch {
      setMessages([
        ...next,
        {
          role: 'model',
          text: "Sorry, I couldn't connect right now. Please email Manjiri at manjiri.mahamunee4328@gmail.com.",
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed z-50 bottom-24 right-4 sm:right-6 w-[calc(100vw-2rem)] sm:w-96 h-[70vh] max-h-[560px] rounded-2xl border flex flex-col overflow-hidden"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.3)',
            }}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <div
              className="px-4 py-3 flex items-center justify-between"
              style={{ background: 'linear-gradient(135deg, #14295c, #1f4287)' }}
            >
              <div>
                <p className="font-bold text-white">Ask about Manjiri</p>
                <p className="text-xs" style={{ color: 'var(--gold)' }}>AI assistant</p>
              </div>
              <button
                               onClick={closeChat}
                aria-label="Close chat"
                className="w-8 h-8 rounded-full text-white cursor-pointer"
                style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}
              >
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((m, i) => (
                <div key={i} className={m.role === 'user' ? 'flex justify-end' : 'flex justify-start'}>
                  <p
                    className="max-w-[85%] px-4 py-2 rounded-2xl text-sm whitespace-pre-wrap"
                    style={
                      m.role === 'user'
                        ? { backgroundColor: '#14295c', color: '#ffffff' }
                        : {
                            backgroundColor: 'color-mix(in srgb, var(--green) 22%, var(--surface))',
                            color: 'var(--text)',
                          }
                    }
                  >
                    {m.text}
                  </p>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <p
                    className="px-4 py-2 rounded-2xl text-sm"
                    style={{
                      backgroundColor: 'color-mix(in srgb, var(--green) 22%, var(--surface))',
                      color: 'var(--muted)',
                    }}
                  >
                    Thinking...
                  </p>
                </div>
              )}

              {messages.length === 1 && !loading && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {suggestions.map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="chip text-xs px-3 py-1.5 rounded-full cursor-pointer"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}

              <div ref={endRef} />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault()
                send(input)
              }}
              className="p-3 border-t flex gap-2"
              style={{ borderColor: 'var(--border)' }}
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={300}
                placeholder="Type your question..."
                className="flex-1 px-4 py-2 rounded-lg border text-sm outline-none"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--bg)',
                  color: 'var(--text)',
                }}
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="btn-primary px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer disabled:opacity-50"
              >
                Send
              </button>
            </form>
            <p className="px-3 pb-2 text-[11px] text-center" style={{ color: 'var(--muted)' }}>
              Please don't share personal information here.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

              <button
               onClick={() => (open ? closeChat() : setOpen(true))}
        aria-label="Ask AI assistant"
        className="robot-btn group fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center cursor-pointer"
      >
        <span
          className="hidden md:block absolute right-full mr-3 whitespace-nowrap text-sm font-semibold px-3 py-1.5 rounded-lg border opacity-0 translate-x-2 pointer-events-none transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
            color: 'var(--text)',
            boxShadow: '0 8px 20px rgba(11, 27, 63, 0.15)',
          }}
        >
          Ask me anything
        </span>

        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <g className="robot-head">
            <line x1="16" y1="4.5" x2="16" y2="8.5" stroke="#e3b85c" strokeWidth="1.6" strokeLinecap="round" />
            <circle className="robot-antenna" cx="16" cy="3.5" r="1.9" fill="#e3b85c" />
            <rect x="3" y="13" width="3" height="6" rx="1.5" fill="#c9a24b" />
            <rect x="26" y="13" width="3" height="6" rx="1.5" fill="#c9a24b" />
            <rect x="6" y="8.5" width="20" height="16" rx="6" fill="#0b1b3f" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="1.6" />
            <circle className="robot-eye" cx="12" cy="15.5" r="2.3" fill="#e3b85c" style={{ filter: 'drop-shadow(0 0 2px #e3b85c)' }} />
            <circle className="robot-eye" cx="20" cy="15.5" r="2.3" fill="#e3b85c" style={{ filter: 'drop-shadow(0 0 2px #e3b85c)' }} />
            <path d="M12.5 20.5 Q16 23 19.5 20.5" stroke="#e3b85c" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          </g>
        </svg>
      </button>
    </>
  )
}

export default ChatWidget