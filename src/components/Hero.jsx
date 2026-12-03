import { motion } from 'framer-motion'
import Typewriter from './Typewriter'

const words = ['web applications', 'IoT dashboards', 'repair workflows', 'AI features']

function Hero() {
  return (
       <section className="relative overflow-hidden md:min-h-screen flex items-center pt-28 pb-12 md:pt-16 md:pb-0">
      <div className="blob w-72 h-72 -top-10 -left-10" style={{ backgroundColor: 'var(--green)' }} />
      <div className="blob w-80 h-80 bottom-0 right-0" style={{ backgroundColor: 'var(--gold)', animationDelay: '3s' }} />
      <div className="blob w-64 h-64 top-1/2 left-1/2" style={{ backgroundColor: 'var(--accent)', animationDelay: '6s' }} />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p
            className="inline-block text-sm font-semibold px-4 py-1 rounded-full border mb-6"
            style={{ color: 'var(--accent)', borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
          >
            👋 Hello, I'm Manjiri
          </p>

          
<h1 className="text-4xl md:text-5xl font-bold leading-tight">
  Give me a problem, and I'll find a way to <span className="gradient-text">solve it.</span>
</h1>

         

          <p className="mt-4 text-lg max-w-xl" style={{ color: 'var(--muted)' }}>
  I'm a Software Engineer who enjoys turning ideas and challenges into
  working solutions. From web applications and IoT systems to exploring
  Python, Generative AI and RAG, I love experimenting with technology
  and building things that make a difference.
</p>


          <div className="mt-6 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="btn-primary px-6 py-3 rounded-lg font-semibold transition-transform hover:scale-105"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-lg font-semibold border transition-transform hover:scale-105"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
            >
              Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        >
          <div
            className="p-1.5 rounded-full"
            style={{ background: 'linear-gradient(135deg, var(--accent), var(--green), var(--gold))' }}
          >
            <img
              src="/photo.jpeg"
              alt="Manjiri Mahamuni"
              className="w-64 h-64 md:w-80 md:h-80 rounded-full object-cover object-top border-4"
              style={{ borderColor: 'var(--bg)' }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero