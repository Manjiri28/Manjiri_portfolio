
import { Stagger, StaggerItem } from './Stagger'

const jobs = [
  {
    role: 'Software Engineer',
    company: 'Suresh Indu Lasers Pvt. Ltd.',
    period: 'Jul 2026 – Present',
    points: [
      'My current journey is all about taking ideas from the ground up and turning them into complete applications. I work on everything from understanding requirements and designing databases to building backend logic and user interfaces.',
      'Some of the applications I’m building include Repair360 and Spare Repairs, with features around repair management, spare parts, SAP integration and business workflows.',
      'Beyond web applications, I also work with IoT dashboards, machine data and cloud-connected systems. I’m exploring AI tools and finding new ways to make my development workflow smarter and more effective.',
    ],
  },
  {
    role: 'Application Developer',
    company: 'Cooper Corporation Pvt. Ltd.',
    period: 'Dec 2025 – Jul 2026',
    points: [
      'One of my most meaningful experiences here was building E-Suraksha, an HSE Management System, from scratch. I got to take a real business requirement and turn it into an application people could use in their day-to-day work.',
      'I worked on safety reporting, issue tracking, audit management and corrective-action workflows, using C#, ASP.NET Core MVC and Entity Framework Core.',
      'I also worked with SQL Server and REST APIs, which helped me understand how different parts of an enterprise application come together.',
    ],
  },
  {
    role: 'Web Application Developer',
    company: 'JoshiJampala Engineering Pvt. Ltd.',
    period: 'May 2024 – Nov 2025',
    points: [
      'This is where I strengthened my foundations in web development. I worked on building interfaces that were simple to use and made everyday tasks easier.',
      'I explored HTML, CSS, JavaScript, backend functionality and SQL Server, getting a better understanding of how an application works beyond what users see on the screen.',
      'Fixing bugs, improving existing features and learning from user feedback taught me that even small improvements can make a real difference.',
    ],
  },
  {
    role: 'Freelance Developer',
    company: 'Independent – Client Projects',
    period: '2024',
    points: [
      'Alongside my development journey, I got the opportunity to work independently on client projects using Python and Django.',
      'From understanding what clients needed to building APIs and handling database operations, I experienced what it takes to turn an idea into something that actually works.',
    ],
  },
]

function Experience() {
  return (
    <section id="experience" className="py-12">
      <div className="max-w-4xl mx-auto px-6">
        <p
          className="text-sm font-semibold uppercase tracking-widest"
          style={{ color: 'var(--accent)' }}
        >
          Experience
        </p>

        <h2 className="mt-2 text-3xl md:text-4xl font-bold">
          Every role has been a new chapter.
        </h2>

        <Stagger className="mt-12 border-l-2 border-[var(--green)] pl-8 space-y-8">
          {jobs.map((job) => (
            <StaggerItem key={job.role + job.period} className="relative">
              <span
                className="absolute -left-[41px] top-7 w-4 h-4 rounded-full border-4"
                style={{
                  backgroundColor: 'var(--gold)',
                  borderColor: 'var(--bg)',
                }}
              />

              <div className="card rounded-2xl p-6">
                <p
                  className="inline-block text-xs font-semibold px-3 py-1 rounded-full"
                  style={{
                    color: 'var(--accent)',
                    backgroundColor: 'color-mix(in srgb, var(--green) 25%, transparent)',
                  }}
                >
                  {job.period}
                </p>

                <h3 className="text-xl font-bold mt-3">{job.role}</h3>

                <p className="font-medium" style={{ color: 'var(--muted)' }}>
                  {job.company}
                </p>

                <ul
                  className="mt-3 space-y-3 list-disc pl-5"
                  style={{ color: 'var(--muted)' }}
                >
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

export default Experience
