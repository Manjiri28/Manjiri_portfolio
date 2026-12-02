

import { Stagger, StaggerItem } from './Stagger'

const projects = [
  {
    name: 'SpareRepairs',
    status: 'Professional Project',
    description:
      "A spare parts management application I'm currently building from the ground up. It brings part details, make and model mapping, SAP code verification and image management together in one place.",
    tech: ['ASP.NET Core MVC', 'C#', 'Entity Framework Core', 'MySQL', 'SAP Integration'],
  },
  {
    name: 'Repair360',
    status: 'Professional Project',
    description:
      'A repair management portal that brings the entire process together, from the initial request and inspection to execution and dispatch. It helps the team manage repairs and keep track of every stage in one place.',
    tech: ['ASP.NET Core MVC', 'C#', 'Entity Framework Core', 'MySQL'],
  },
  {
    name: 'E-Suraksha',
    status: 'Professional Project',
    description:
      'An HSE Management System built from scratch to simplify workplace safety processes. It brings unsafe-condition reporting, issue tracking, audits and corrective actions into one organized platform.',
    tech: ['ASP.NET Core MVC', 'C#', 'Entity Framework Core', 'SQL Server', 'Bootstrap', 'JavaScript'],
  },
  {
    name: 'MH Kisan Yojana',
    status: 'Academic Project',
    description:
      'An Android application designed to help Maharashtra farmers discover government schemes relevant to them. Based on their registration details, it displays scheme information, eligibility criteria, required documents and application links.',
    tech: ['Java', 'Android', 'HTML', 'CSS', 'Bootstrap'],
  },
  {
    name: 'MKCL Lab Management',
    status: 'Academic Project',
    description:
      'An Android application developed to simplify course and student management at our college. It brought course registrations, student enrolments, fee records, syllabus and examination details together in one system.',
    tech: ['Java', 'Android Studio', 'XML', 'SQLite', 'Database Management'],
  },
]


function Projects() {
  return (
    <section id="projects" className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <p
          className="text-sm font-semibold uppercase tracking-widest"
          style={{ color: 'var(--accent)' }}
        >
          Projects
        </p>

        <h2 className="mt-2 text-3xl md:text-4xl font-bold">
          A few things I've brought to life.
        </h2>

        <Stagger className="mt-10 flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory">
          {projects.map((p) => (
            <StaggerItem
              key={p.name}
              className="h-full shrink-0 w-[85%] sm:w-[60%] md:w-[calc((100%-3rem)/3)] snap-start"
            >
              <div className="card rounded-2xl p-6 flex flex-col h-full">
                <p
                  className="text-xs font-semibold"
                  style={{ color: 'var(--accent)' }}
                >
                  {p.status}
                </p>

                <h3 className="mt-2 text-xl font-bold">{p.name}</h3>

                <p className="mt-3 flex-1" style={{ color: 'var(--muted)' }}>
                  {p.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="chip text-xs font-medium px-3 py-1 rounded-full cursor-default"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

export default Projects
