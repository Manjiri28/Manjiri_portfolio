
import { Mail, Download, ArrowUpRight } from 'lucide-react'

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
    icon: Mail,
  },
]

function Contact() {
  return (
    <section id="contact" className="py-16">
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
               className="card rounded-2xl p-4 sm:p-5 text-left transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="flex items-center justify-between">
                  <div
                   className="flex items-center justify-center w-9 h-9 rounded-lg"
                    style={{
                      background: 'var(--bg)',
                      color: 'var(--accent)',
                    }}
                  >
                    <Icon size={21} strokeWidth={1.8} />
                  </div>

                  <ArrowUpRight
                    size={19}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    style={{ color: 'var(--muted)' }}
                  />
                </div>

                <p
                className="mt-3 text-sm font-semibold"
                  style={{ color: 'var(--accent)' }}
                >
                  {link.label}
                </p>

                <p
                  className="mt-1 break-all text-sm sm:text-base"
                  style={{ color: 'var(--muted)' }}
                >
                  {link.value}
                </p>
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
