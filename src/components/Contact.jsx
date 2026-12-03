import { Mail, Download, ArrowUpRight } from 'lucide-react'

function LinkedInIcon({ size = 21 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

const links = [
  {
    label: 'Email',
    value: 'manjiri.mahamunee4328@gmail.com',
    href: 'mailto:manjiri.mahamunee4328@gmail.com',
    icon: Mail,
  },
  {
    label: 'LinkedIn',
    value: 'manjiri-mahamuni',
    href: 'https://linkedin.com/in/manjiri-mahamuni-21365a231',
    icon: LinkedInIcon,
  },
]

function Contact() {
  return (
    <section id="contact" className="py-12">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <p
          className="text-sm font-semibold uppercase tracking-widest"
          style={{ color: 'var(--accent)' }}
        >
          Contact
        </p>

        <h2 className="mt-2 text-3xl md:text-4xl font-bold">
          Let's talk
        </h2>

        <p
          className="mt-4 text-lg max-w-2xl mx-auto leading-relaxed"
          style={{ color: 'var(--muted)' }}
        >
          Have an idea, a project in mind, or just want to say hello?
          My inbox is always open. Let's connect!
        </p>

        <div className="mt-10 grid sm:grid-cols-2 gap-4">
          {links.map((link) => {
            const Icon = link.icon

            return (
              <a
                key={link.label}
                href={link.href}
                target={link.label === 'LinkedIn' ? '_blank' : undefined}
                rel={link.label === 'LinkedIn' ? 'noreferrer' : undefined}
                className="card rounded-2xl px-4 py-3 flex items-center gap-3 text-left group"
              >
                <div
                  className="flex items-center justify-center w-10 h-10 shrink-0 rounded-lg"
                  style={{ background: 'var(--bg)', color: 'var(--accent)' }}
                >
                  <Icon size={20} strokeWidth={1.8} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold" style={{ color: 'var(--accent)' }}>
                    {link.label}
                  </p>
                  <p className="text-sm break-all" style={{ color: 'var(--muted)' }}>
                    {link.value}
                  </p>
                </div>

                <ArrowUpRight
                  size={18}
                  className="shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  style={{ color: 'var(--muted)' }}
                />
              </a>
            )
          })}
        </div>

        <a
          href="/Manjiri_Mahamuni_Resume.pdf"
          download
          className="btn-primary inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-lg font-semibold transition-transform hover:scale-105"
        >
          <Download size={18} />
          Download Resume
        </a>

        <div className="mt-12">
          <p
            className="text-sm italic"
            style={{ color: 'var(--muted)' }}
          >
            Made with curiosity, coffee, and a little bit of code.
          </p>

          <p
            className="mt-3 text-sm"
            style={{ color: 'var(--muted)' }}
          >
            © 2026 Manjiri Mahamuni
          </p>
        </div>
      </div>
    </section>
  )
}

export default Contact