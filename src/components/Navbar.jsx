import { useEffect, useState } from 'react'

const links = [
   { label: 'About', href: '#about' },
  { label: 'Strengths', href: '#bring' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

function Navbar() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('theme')
    if (saved) return saved === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState('')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10)

      const total = document.documentElement.scrollHeight - window.innerHeight
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0)

      let current = ''
      for (const l of links) {
        const el = document.getElementById(l.href.slice(1))
        if (el && el.getBoundingClientRect().top <= 140) current = l.href
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-md border-b transition-shadow"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'color-mix(in srgb, var(--bg) 80%, transparent)',
        boxShadow: scrolled ? '0 8px 24px rgba(11, 27, 63, 0.08)' : 'none',
      }}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
              <a href="#" className="text-xl font-bold tracking-tight">
          Manjiri Mahamuni<span style={{ color: 'var(--gold)' }}>.</span>
        </a>

        <ul className="hidden md:flex items-center gap-2">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                              className="text-sm px-3 py-2 border-b-2 transition-colors"
                style={{
                  color: active === l.href ? 'var(--text)' : 'var(--muted)',
                  fontWeight: active === l.href ? 700 : 500,
                  borderColor: active === l.href ? 'var(--green)' : 'transparent',
                }}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="/Manjiri_Mahamuni_Resume.pdf"
            download
            className="btn-primary hidden md:inline-block px-4 py-2 rounded-lg text-sm font-semibold transition-transform hover:scale-105"
          >
            Resume
          </a>

          <button
            onClick={() => setDark(!dark)}
            aria-label="Toggle theme"
            className="w-10 h-10 rounded-full border flex items-center justify-center cursor-pointer transition-transform hover:scale-110"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
          >
            {dark ? '☀️' : '🌙'}
          </button>

          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            className="md:hidden w-10 h-10 rounded-full border flex items-center justify-center cursor-pointer"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </nav>

      {open && (
        <div
          className="md:hidden border-t px-6 py-4 flex flex-col gap-2"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
                       className="px-4 py-3 border-l-4"
              style={{
                color: active === l.href ? 'var(--text)' : 'var(--muted)',
                fontWeight: active === l.href ? 700 : 500,
                borderColor: active === l.href ? 'var(--green)' : 'transparent',
              }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="/Manjiri_Mahamuni_Resume.pdf"
            download
            className="btn-primary mt-2 px-4 py-3 rounded-lg font-semibold text-center"
          >
            Download Resume
          </a>
        </div>
      )}

      <div
        className="absolute bottom-0 left-0 h-[2px]"
        style={{
          width: `${progress}%`,
          background: 'linear-gradient(90deg, var(--accent), var(--green), var(--gold))',
        }}
      />
    </header>
  )
}

export default Navbar