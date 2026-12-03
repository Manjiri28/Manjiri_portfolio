import { useEffect } from 'react'
import { motion } from 'framer-motion'

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(6, 13, 31, 0.6)', backdropFilter: 'blur(6px)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
                className="rounded-2xl p-6 md:p-8 w-full max-w-2xl max-h-[85vh] overflow-y-auto border"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border)',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.35)',
        }}
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.96 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
              {project.status}
            </p>
            <h3 className="mt-1 text-2xl font-bold">{project.name}</h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="w-9 h-9 shrink-0 rounded-full border flex items-center justify-center cursor-pointer"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
          >
            ✕
          </button>
        </div>

               <p className="mt-4" style={{ color: 'var(--muted)' }}>{project.description}</p>

        {project.role && (
          <>
            <h4 className="mt-6 font-bold" style={{ color: 'var(--accent)' }}>My role</h4>
            <p className="mt-2" style={{ color: 'var(--muted)' }}>{project.role}</p>
          </>
        )}

        {project.highlights && (
          <>
            <h4 className="mt-6 font-bold" style={{ color: 'var(--accent)' }}>Key features</h4>
            <ul className="mt-2 space-y-2 list-disc pl-5" style={{ color: 'var(--muted)' }}>
              {project.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </>
        )}

        <h4 className="mt-6 font-bold" style={{ color: 'var(--accent)' }}>Tech used</h4>
        <div className="mt-2 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span key={t} className="chip text-xs font-medium px-3 py-1 rounded-full cursor-default">
              {t}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default ProjectModal