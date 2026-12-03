import { Stagger, StaggerItem } from './Stagger'
import CountUp from './CountUp'

const stats = [
  { to: 3, suffix: '+', label: 'Years of experience' },
  { value: 'Web · IoT · AI', label: 'Areas of development' },
  { value: 'MCA', label: 'A+ Grade, Savitribai Phule Pune University' },
]

function About() {
  return (
    <section id="about" className="py-12">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-sm font-semibold uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
          About me
        </p>
        <h2 className="mt-2 text-3xl md:text-4xl font-bold">
  So, what do I actually do?
</h2>

        <div className="mt-10 grid md:grid-cols-3 gap-8">
                   <div className="card rounded-2xl p-8 md:col-span-2 space-y-4 text-lg" style={{ color: 'var(--muted)' }}>
            
<p>
  I'm a Software Engineer who enjoys turning ideas and real-world
  problems into working applications. Over the past 3+ years, I've
  worked across different areas of software development, currently
  building solutions at Suresh Indu Lasers in Pune.
</p>

<p>
  My work spans C#, ASP.NET Core MVC, Entity Framework Core,
  JavaScript, React, MySQL and SQL Server, along with IoT
  applications and API integrations. I'm also exploring the world
  of Python, Generative AI, LLMs and RAG, building my understanding
  of how intelligent applications can solve practical problems.
</p>

<p>
  I enjoy understanding how things work, figuring out better ways
  to build them, and learning something new along the way. For me,
  good software isn't just about writing code — it's about making
  something useful, reliable and meaningful.
</p>

          </div>

                    <Stagger className="space-y-4">
            {stats.map((s) => (
                                        <StaggerItem key={s.label}>
                <div className="card stat-card rounded-2xl p-5 flex items-center gap-4">
                <span className="text-3xl">{s.icon}</span>
                <div>
                                   <p className="text-3xl font-bold" style={{ color: 'var(--gold)' }}>
                    {s.to ? <CountUp to={s.to} suffix={s.suffix} /> : s.value}
                  </p>
                  <p className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.8)' }}>{s.label}</p>
                             </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        </div>
      </div>
    </section>
  )
}

export default About