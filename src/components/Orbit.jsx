import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Rocket, Workflow, Layers, Plug, ShieldCheck, MessagesSquare } from 'lucide-react'

const strengths = [
  {
    name: 'Ownership',
    icon: Rocket,
    meaning: 'I take a requirement and carry it all the way to a working application.',
    proof:
      'For E-Suraksha, Repair360 and SpareRepairs, I handled the requirements, frontend, backend, APIs and integrations myself.',
    projects: ['E-Suraksha', 'Repair360', 'SpareRepairs'],
  },
  {
    name: 'Processes into Solutions',
    icon: Workflow,
    meaning:  'I enjoy simplifying complicated, manual processes into workflows that are easier to manage.',
    proof:
      'From safety reporting to repair requests and spare parts management, I have worked on bringing scattered information and processes into organised applications.',
    projects: ['E-Suraksha', 'Repair360', 'SpareRepairs'],
  },
  {
    name: 'Full-stack range',
    icon: Layers,
    meaning: '.NET, React, Python and AI, all in one person.',
    proof:
      'My deepest work is in C# and ASP.NET Core, and I also build with React and Python, including this portfolio and its AI assistant.',
    projects: ['This portfolio', 'Freelance Django projects'],
  },
  {
    name: 'Integrations',
    icon: Plug,
    meaning: 'I connect systems so data flows where it is needed.',
    proof:
      'SAP verification in Repair360 and SpareRepairs, and machine data synced to an Azure MySQL database through REST APIs.',
    projects: ['Repair360', 'SpareRepairs', 'IoT Machine Dashboard'],
  },
  {
    name: 'Care for quality',
    icon: ShieldCheck,
    meaning: 'I care about the things users never see but always feel.',
    proof:
      'Keeping secrets out of code, adding proper logging, and optimising SQL queries with joins and indexing.',
    projects: ['Repair360', 'SpareRepairs'],
  },
  {
    name: 'Communication',
    icon: MessagesSquare,
    meaning: 'I explain things clearly, to business teams and to audiences.',
    proof:
      'I gather requirements directly from business teams, and I have presented research papers at national-level conferences and taken part in anchoring and debates.',
    projects: ['Business teams', 'Conferences'],
  },
]

const points = strengths.map((_, i) => {
  const angle = ((i * 360) / strengths.length - 90) * (Math.PI / 180)
  return { x: 50 + 40 * Math.cos(angle), y: 50 + 40 * Math.sin(angle) }
})

function Orbit() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const current = strengths[active]

  return (
    <section id="bring" className="py-12">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-sm font-semibold uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
          How I Make a Difference
        </p>
        <h2 className="mt-2 text-3xl md:text-4xl font-bold">What I build matters, but how I approach it matters too.</h2>

        <div className="mt-8 grid md:grid-cols-2 gap-8 items-center">
          <div
            className="relative mx-auto"
            style={{ width: 'min(86vw, 64vh, 460px)', aspectRatio: '1 / 1' }}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className={`orbit-ring absolute inset-0 ${paused ? 'paused' : ''}`}>
              <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" aria-hidden="true">
                <defs>
                  <linearGradient id="orbitLine" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="var(--green)" />
                    <stop offset="1" stopColor="var(--gold)" />
                  </linearGradient>
                </defs>
                <circle cx="50" cy="50" r="40" fill="none" stroke="var(--border)" strokeWidth="0.4" strokeDasharray="1.5 1.5" />
                <line
                  x1="50"
                  y1="50"
                  x2={points[active].x}
                  y2={points[active].y}
                  stroke="url(#orbitLine)"
                  strokeWidth="0.8"
                  strokeLinecap="round"
                />
              </svg>

              {strengths.map((s, i) => {
                const Icon = s.icon
                const isActive = i === active
                return (
                  <button
                    key={s.name}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-label={s.name}
                    className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                    style={{ left: `${points[i].x}%`, top: `${points[i].y}%`, width: '20%', aspectRatio: '1 / 1' }}
                  >
                    <span className="orbit-bubble block w-full h-full">
                      <span
                        className="flex flex-col items-center justify-center w-full h-full rounded-full border transition-all duration-300"
                        style={{
                          backgroundColor: isActive
                            ? 'color-mix(in srgb, var(--green) 35%, var(--surface))'
                            : 'var(--surface)',
                          borderColor: isActive ? 'var(--green)' : 'var(--border)',
                          color: 'var(--text)',
                          transform: isActive ? 'scale(1.12)' : 'scale(1)',
                          boxShadow: isActive
                            ? '0 10px 28px color-mix(in srgb, var(--gold) 35%, transparent)'
                            : '0 4px 12px rgba(11, 27, 63, 0.08)',
                        }}
                      >
                        <Icon className="w-[30%] h-[30%] sm:w-[42%] sm:h-[42%]" strokeWidth={1.8} />
                        <span
                          className="block mt-0.5 font-semibold leading-[1.05] text-center px-0.5"
                          style={{ fontSize: 'clamp(7px, 2.1vw, 11px)' }}
                        >
                          {s.name}
                        </span>
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>

            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-1 rounded-full"
              style={{
                width: '30%',
                aspectRatio: '1 / 1',
                background: 'linear-gradient(135deg, var(--accent), var(--green), var(--gold))',
              }}
            >
              <img
                src="/photo.jpeg"
                alt="Manjiri Mahamuni"
                className="w-full h-full rounded-full object-cover object-top border-4"
                style={{ borderColor: 'var(--bg)' }}
              />
            </div>
          </div>

          <div className="card rounded-2xl p-6 md:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
              >
                <h3 className="text-2xl font-bold">{current.name}</h3>
                <p className="mt-3 text-lg" style={{ color: 'var(--muted)' }}>{current.meaning}</p>

                <h4 className="mt-5 font-bold" style={{ color: 'var(--accent)' }}>Proof from my work</h4>
                <p className="mt-2" style={{ color: 'var(--muted)' }}>{current.proof}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {current.projects.map((p) => (
                    <span key={p} className="chip text-xs font-medium px-3 py-1 rounded-full cursor-default">
                      {p}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Orbit