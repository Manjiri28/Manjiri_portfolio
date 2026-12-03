import { useEffect, useState } from 'react'

function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="btn-primary fixed bottom-28 right-6 z-40w-11 h-11 rounded-full flex items-center justify-center text-lg cursor-pointer transition-all duration-300 hover:scale-110"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(16px)',
        pointerEvents: visible ? 'auto' : 'none',
        boxShadow: '0 8px 20px rgba(11, 27, 63, 0.25)',
      }}
    >
      ↑
    </button>
  )
}

export default BackToTop