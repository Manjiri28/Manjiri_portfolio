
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

  const sections = [
    { title: 'The Challenge', content: project.challenge },
    { title: 'The Solution', content: project.solution },
    { title: 'Core Modules & Workflows', content: project.modules },
    { title: 'Engineering & Architecture', content: project.engineering },
    { title: 'Business Impact', content: project.impact },
  ]

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      style={{
        backgroundColor: 'rgba(6, 13, 31, 0.6)',
        backdropFilter: 'blur(6px)',
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="modal-panel rounded-2xl p-6 md:p-8 w-full max-w-2xl max-h-[85vh] overflow-y-auto"
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.96 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <p
              className="text-xs font-semibold"
              style={{ color: 'var(--accent)' }}
            >
              {project.status}
            </p>
            <h3 className="mt-1 text-2xl font-bold">
              {project.name}
            </h3>
          </div>

          <button
            onClick={onClose}
            aria-label="Close"
            className="w-9 h-9 shrink-0 rounded-full border flex items-center justify-center cursor-pointer"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--bg)',
            }}
          >
            ✕
          </button>
        </div>

        {/* Project Overview */}
        <div className="mt-5">
          {project.overview && (
            <>
              <h4 className="font-bold" style={{ color: 'var(--accent)' }}>
                Project Overview
              </h4>
              <p className="mt-2" style={{ color: 'var(--muted)' }}>
                {project.overview}
              </p>
            </>
          )}

          <p className="mt-3" style={{ color: 'var(--muted)' }}>
            {project.description}
          </p>
        </div>

        {/* Detailed Project Sections */}
        {sections.map((section) => (
          section.content && (
            <div key={section.title} className="mt-6">
              <h4
                className="font-bold"
                style={{ color: 'var(--accent)' }}
              >
                {section.title}
              </h4>

              {Array.isArray(section.content) ? (
                <ul
                  className="mt-2 space-y-2 list-disc pl-5"
                  style={{ color: 'var(--muted)' }}
                >
                  {section.content.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2" style={{ color: 'var(--muted)' }}>
                  {section.content}
                </p>
              )}
            </div>
          )
        ))}

        {/* My Role */}
        {project.role && (
          <div className="mt-6">
            <h4 className="font-bold" style={{ color: 'var(--accent)' }}>
              My Role & Contribution
            </h4>
            <p className="mt-2" style={{ color: 'var(--muted)' }}>
              {project.role}
            </p>
          </div>
        )}

        {/* Existing Highlights - Backward Compatibility */}
       {project.highlights?.length > 0 && !project.modules?.length && (
          <div className="mt-6">
            <h4 className="font-bold" style={{ color: 'var(--accent)' }}>
              Key Features
            </h4>
            <ul
              className="mt-2 space-y-2 list-disc pl-5"
              style={{ color: 'var(--muted)' }}
            >
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Technology Stack */}
        <div className="mt-6">
          <h4 className="font-bold" style={{ color: 'var(--accent)' }}>
            Technology Stack
          </h4>

          <div className="mt-2 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="chip text-xs font-medium px-3 py-1 rounded-full cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default ProjectModal
