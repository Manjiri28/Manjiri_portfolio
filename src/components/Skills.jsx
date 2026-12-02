
import { Stagger, StaggerItem } from './Stagger'
import {
  Code2,
  Server,
  PanelsTopLeft,
  Database,
  Wrench,
  Lightbulb,
  BrainCircuit,
  MessageCircle,
} from 'lucide-react'

const groups = [
  {
    title: 'Languages',
    icon: Code2,
    items: ['C#', 'JavaScript', 'Python', 'Java'],
  },
  {
    title: 'Backend',
    icon: Server,
    items: ['ASP.NET Core', 'ASP.NET MVC', 'Django', 'FastAPI', 'REST APIs'],
  },
  {
    title: 'Frontend',
    icon: PanelsTopLeft,
    items: ['React.js', 'HTML5', 'CSS3', 'Bootstrap', 'Razor'],
  },
  {
    title: 'Database & ORM',
    icon: Database,
    items: ['SQL Server', 'MySQL', 'Entity Framework Core', 'LINQ'],
  },
  {
    title: 'Tools & Platforms',
    icon: Wrench,
    items: [
      'Visual Studio',
      'Git',
      'GitHub',
      'Azure DevOps',
      'Swagger',
      'Postman',
    ],
  },
  {
    title: 'Core Concepts',
    icon: Lightbulb,
    items: [
      'OOP',
      'SOLID',
      'JWT Authentication',
      'API Integration',
      'Debugging',
      'SDLC',
    ],
  },
  {
    title: 'AI & Emerging Tech',
    icon: BrainCircuit,
    items: ['Generative AI', 'LLMs', 'RAG', 'Embeddings'],
  },
  {
    title: 'Beyond Code',
    icon: MessageCircle,
    items: [
      'Requirement Gathering',
      'Client Communication',
      'Code Reviews',
      'Public Speaking',
      'English',
      'Hindi',
      'Marathi',
    ],
  },
]

function Skills() {
  return (
    <section id="skills" className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <p
          className="text-sm font-semibold uppercase tracking-widest"
          style={{ color: 'var(--accent)' }}
        >
          Skills
        </p>

        <h2 className="mt-2 text-3xl md:text-4xl font-bold">
          What I work with
        </h2>

        <p
          className="mt-3 max-w-2xl text-sm md:text-base leading-relaxed"
          style={{ color: 'var(--muted)' }}
        >
          The technologies I use, the tools I explore, and a few things I've
          learned along the way.
        </p>

        <Stagger className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {groups.map((group) => {
            const Icon = group.icon

            return (
              <StaggerItem key={group.title} className="h-full">
                <div className="card rounded-2xl p-5 h-full transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-center gap-3">
                    <div
                      className="flex items-center justify-center w-10 h-10 rounded-xl"
                      style={{
                        background: 'var(--bg)',
                        color: 'var(--accent)',
                      }}
                    >
                      <Icon size={19} strokeWidth={1.8} />
                    </div>

                    <h3 className="font-bold" style={{ color: 'var(--accent)' }}>
                      {group.title}
                    </h3>
                  </div>

                  <div
                    className="my-4 h-px w-full"
                    style={{ background: 'var(--border)' }}
                  />

                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="chip text-xs font-medium px-3 py-1.5 rounded-full cursor-default transition-colors duration-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}

export default Skills
