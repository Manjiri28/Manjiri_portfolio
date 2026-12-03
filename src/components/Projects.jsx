

import { useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence } from 'framer-motion'
import { Stagger, StaggerItem } from './Stagger'
import ProjectModal from './ProjectModal'

const projects = [
  {
    name: 'SpareRepairs',
    status: 'Professional Project',
    description:
      "A spare parts management application I'm currently building from the ground up. It brings part details, make and model mapping, SAP code verification and image management together in one place.",
    role: 'Owned it end to end, from understanding the requirements to building the frontend, backend, APIs and SAP integration.',
    highlights: [
      'A master page to manage part details, makes and models',
      'SAP code verification built right into the flow',
      'Image upload and management for every part',
    ],
    tech: ['ASP.NET Core MVC', 'C#', 'Entity Framework Core', 'MySQL', 'SAP Integration'],
  },
  {
    name: 'Repair360',
    status: 'Professional Project',
    description:
      'A repair management portal that brings the entire process together, from the initial request and inspection to execution and dispatch. It helps the team manage repairs and keep track of every stage in one place.',
    role: 'Owned it end to end, from understanding the requirements to building the frontend, backend, APIs and integrations.',
    highlights: [
      'Complete flow from repair request to inspection, execution and dispatch',
      'Clear visibility of where every repair stands',
      'SAP verification of head serial numbers',
    ],
    tech: ['ASP.NET Core MVC', 'C#', 'Entity Framework Core', 'MySQL'],
  },
  {
    name: 'IoT Machine Dashboard',
    status: 'Professional Project',
    description:
      'A dashboard that turns raw machine data into something people can actually read. Machines send telemetry, which is stored in the cloud through APIs and brought back to show how each machine is performing.',
    role: 'Contributed to the APIs, the cloud data sync and the dashboard.',
    highlights: [
      'Machine data synced to an Azure MySQL database through REST APIs',
      'Live insights on running time, temperature and cutting data',
      'Alarm tracking along with PDF reports',
    ],
    tech: ['ASP.NET Core', 'C#', 'REST APIs', 'Azure MySQL', 'HTML', 'CSS', 'Bootstrap', 'JavaScript'],
  },
  {
    name: 'E-Suraksha',
    status: 'Professional Project',
    description:
      'An HSE Management System built from scratch to simplify workplace safety processes. It brings unsafe-condition reporting, issue tracking, audits and corrective actions into one organized platform.',
    role: 'Owned it end to end, from understanding the requirements to building the frontend, backend and database.',
    highlights: [
      'Easy reporting of unsafe conditions',
      'Every issue tracked until it is closed',
      'Audit management in one place',
      'Corrective actions followed up properly',
    ],
    tech: ['ASP.NET Core MVC', 'C#', 'Entity Framework Core', 'SQL Server', 'Bootstrap', 'JavaScript'],
  },
  {
    name: 'MH Kisan Yojana',
    status: 'Academic Project',
    description:
      'An Android application designed to help Maharashtra farmers discover government schemes relevant to them. Based on their registration details, it displays scheme information, eligibility criteria, required documents and application links.',
    role: 'Built as part of my academic coursework.',
    highlights: [
      "Schemes matched to the farmer's registration details",
      'Eligibility criteria and required documents at a glance',
      'Direct links to apply',
    ],
    tech: ['Java', 'Android', 'HTML', 'CSS', 'Bootstrap'],
  },
  {
    name: 'MKCL Lab Management',
    status: 'Academic Project',
    description:
      'An Android application developed to simplify course and student management at our college. It brought course registrations, student enrolments, fee records, syllabus and examination details together in one system.',
    role: 'Built as part of my academic coursework.',
    highlights: [
      'Course registrations and student enrolments',
      'Fee records kept in one place',
      'Syllabus and examination details',
    ],
    tech: ['Java', 'Android Studio', 'XML', 'SQLite', 'Database Management'],
  },
]

function Projects() {
  const [selected, setSelected] = useState(null)
  return (
    <section id="projects" className="py-12">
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

                             <button
                  onClick={() => setSelected(p)}
                  className="btn-explore relative z-10 mt-5 self-start inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg cursor-pointer"
                >
                                   Explore more <span aria-hidden="true">→</span>
                </button>

                
              </div>
            </StaggerItem>
          ))}
              </Stagger>
      </div>

      {createPortal(
        <AnimatePresence>
          {selected && (
            <ProjectModal
              key={selected.name}
              project={selected}
              onClose={() => setSelected(null)}
            />
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  )
}

export default Projects
