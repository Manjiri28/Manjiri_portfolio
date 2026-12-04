
import { useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence } from 'framer-motion'
import { Stagger, StaggerItem } from './Stagger'
import ProjectModal from './ProjectModal'

const projects = [
  // =====================================================
  // 1. SPAREREPAIRS
  // =====================================================
  {
    name: 'SpareRepairs',
    status: 'Professional Project | In Development',

    description:
      'An industrial spare parts management system being developed from the ground up to streamline part master management, make and model mapping, SAP verification and spare parts data handling. Designed to bring structured master data, interconnected part information and operational workflows into one centralized platform.',

    overview:
      'SpareRepairs is being developed to establish a structured digital ecosystem for industrial spare parts management. It connects part information, machine compatibility, SAP master data and operational records to simplify how spare parts are organized, verified and managed.',

    challenge:
      'Managing spare part information involves multiple interconnected records, including part codes, descriptions, machine makes, models and associated images. Maintaining accurate relationships between parts, machines and SAP records requires a structured system. The application needed to bring these different elements together while supporting future operational workflows and reporting.',

    solution:
      'Developing a centralized application from scratch with structured master data management, SAP verification and interconnected part relationships. The solution establishes a consistent foundation for managing spare parts, machine compatibility and related operational information.',

    modules: [
      'Part Master Management: Centralized management of spare part codes, descriptions and associated information.',
      'Make & Model Management: Structured machine make and model masters for accurate compatibility mapping.',
      'Parent & Sub-Part Mapping: Management of interconnected parts and their associated sub-components.',
      'SAP Part Verification: Integration with SAP services to validate part codes and retrieve relevant master information.',
      'Image Management: Uploading, validating and maintaining part images with controlled file handling.',
      'Operational Reporting: Structured access to part information and related records for operational visibility.',
    ],

    engineering: [
      'ASP.NET Core MVC application architecture with C# and Entity Framework Core.',
      'MySQL relational database design for interconnected master data and operational records.',
      'SAP Service Layer integration for part verification and master data retrieval.',
      'REST API development and structured application data flow.',
      'Database indexing, query optimization and efficient data retrieval.',
      'Input validation, structured file handling and application-level data integrity.',
      'UI/UX development focused on practical industrial workflows.',
    ],

    role:
      'Driving end-to-end development, including requirement analysis, business workflow understanding, database design, UI/UX, frontend, backend, APIs and SAP integration. Also responsible for establishing structured data relationships, validation and performance-conscious implementation.',

    impact: [
      'Establishing a centralized source of information for industrial spare parts.',
      'Improving consistency between part records, machine makes, models and SAP master data.',
      'Creating structured parent-part and sub-part relationships.',
      'Reducing dependence on disconnected part information and manual verification processes.',
      'Building a scalable foundation for future spare parts operations and reporting.',
    ],

    tech: [
      'ASP.NET Core MVC',
      'C#',
      'Entity Framework Core',
      'MySQL',
      'SAP Service Layer',
      'REST APIs',
      'JavaScript',
    ],
  },

  // =====================================================
  // 2. REPAIR360
  // =====================================================
  {
    name: 'Repair360',
    status: 'Professional Project',

    description:
      'An end-to-end industrial repair management platform that digitizes and streamlines previously manual repair operations. Connects the complete repair lifecycle, from customer repair request creation and machine verification to inspection, execution, reporting and final dispatch, with integrated SAP services and structured multi-department workflows.',

    overview:
      'Repair360 is an integrated industrial repair management platform designed to digitize and coordinate the complete repair lifecycle. It connects multiple operational stages and departments through structured workflows, centralized records, SAP integration and reporting.',

    challenge:
      'Repair operations previously relied on manual processes and disconnected information across different stages. Managing customer repair requests, machine details, inspections, execution activities, spare parts and dispatch required coordination between multiple departments. Tracking the status of each repair, maintaining accurate information and retrieving historical records became increasingly complex as operational data grew.',

    solution:
      'Designed and developed a centralized repair management platform that connects the complete lifecycle, from initial repair request creation through inspection, execution and final dispatch. Introduced structured workflows for different repair scenarios, integrated SAP services for machine and customer verification, and centralized operational information through database-driven modules and reports.',

    modules: [
      'Repair Request Management: Creation and management of customer repair requests with machine and serial number details.',
      'Machine & Customer Verification: SAP Service Layer integration to retrieve machine records, identify matching customer information and support accurate customer selection.',
      'Inspection Management: Structured recording and management of inspection findings throughout the repair process.',
      'Repair Execution: Management of repair activities, execution details and associated operational records.',
      'Parts & Sub-Parts Management: Handling interconnected repair and spare part information across relevant workflows.',
      'Multi-Department Coordination: Connected workflows supporting coordination between different departments and operational stages.',
      'Dispatch Management: Structured management of completed repairs and final dispatch activities.',
      'Reports & Analytics: Centralized operational reporting for repair records, workflow status and related business information.',
    ],

    engineering: [
      'End-to-end ASP.NET Core MVC architecture using C# and Entity Framework Core.',
      'Relational MySQL database design for interconnected repair, inspection, execution, dispatch and supporting records.',
      'SAP Business One Service Layer integration for customer equipment and business partner data retrieval.',
      'REST API communication and structured data exchange between internal systems and SAP.',
      'Accurate machine identification using SAP internal serial number information.',
      'Application security covering password protection, authentication and controlled access.',
      'Activity logging to improve traceability of application operations.',
      'Database indexing and complex query optimization for growing operational datasets.',
      'Efficient data retrieval for reporting, filtering and interconnected business workflows.',
      'UI/UX implementation focused on usability across complex repair operations.',
    ],

    role:
      'Owned end-to-end application development, from understanding business requirements and designing workflows to implementing frontend, backend, database architecture, SAP integrations, security, logging and reporting. Also handled database optimization, data flow validation, testing and application improvements.',

    impact: [
      'Transformed previously manual repair operations into a structured digital workflow.',
      'Connected the repair lifecycle from request creation through final dispatch.',
      'Improved coordination and visibility across multiple departments.',
      'Centralized repair, inspection, execution, parts and dispatch information.',
      'Improved machine and customer data accuracy through SAP integration.',
      'Strengthened application traceability through security controls and activity logging.',
      'Made operational information easier to retrieve through centralized reports.',
      'Improved database efficiency through indexing and query optimization as application data grew.',
    ],

    tech: [
      'ASP.NET Core MVC',
      'C#',
      'Entity Framework Core',
      'MySQL',
      'SAP Service Layer',
      'REST APIs',
      'JavaScript',
    ],
  },

  // =====================================================
  // 3. IoT MACHINE DASHBOARD
  // =====================================================
  {
    name: 'IoT Machine Dashboard',
    status: 'Professional Project',

    description:
      'An industrial IoT monitoring and analytics solution that connects laser cutting machines with cloud-based systems. Processes machine telemetry through APIs and cloud synchronization to transform operational machine data into meaningful dashboards, performance insights and reports.',

    overview:
      'An industrial monitoring solution designed to connect laser cutting machine data with cloud-based applications. The platform transforms continuously generated machine information into accessible operational insights, enabling users to monitor machine performance and review historical activity.',

    challenge:
      'Industrial machines generate operational information continuously, including machine running data, temperatures, cutting statistics and alarms. Making this information accessible through centralized dashboards requires reliable communication between machine-side databases, backend services and cloud infrastructure. The system also needs to handle ongoing data synchronization and provide meaningful reports without overwhelming users with raw telemetry.',

    solution:
      'Contributed to the development of backend APIs, machine data synchronization and cloud-connected dashboard functionality. Implemented data processing and retrieval workflows that bring machine information into centralized cloud storage and present it through meaningful monitoring views and reports.',

    modules: [
      'Machine Data Integration: Reading and processing operational information from machine-side databases.',
      'Cloud Data Synchronization: Transferring machine information to centralized cloud databases through backend services.',
      'Machine Status Monitoring: Displaying machine operating status and relevant operational information.',
      'Performance Statistics: Presenting machine running time, temperature and cutting-related statistics.',
      'Alarm Monitoring: Providing visibility into machine alarms and operational events.',
      'Dashboard & Analytics: Transforming machine telemetry into readable summaries and performance insights.',
      'PDF Reporting: Generating reports for machine performance and operational information.',
    ],

    engineering: [
      'Backend development using ASP.NET Core and C#.',
      'REST API development for communication and machine data transfer.',
      'Cloud database integration using Azure MySQL.',
      'Machine-side database integration and structured data retrieval.',
      'Cloud synchronization services for continuously generated machine data.',
      'Database optimization and efficient queries for operational telemetry.',
      'Dashboard development using HTML, CSS, Bootstrap and JavaScript.',
      'Data processing and reporting workflows for machine performance information.',
    ],

    role:
      'Contributed to backend API development, machine data integration, cloud synchronization, database operations and dashboard functionality. Worked on connecting machine-side information with cloud services and presenting operational data through dashboards and reports.',

    impact: [
      'Connected industrial machine data with centralized cloud infrastructure.',
      'Made machine performance information accessible through dashboards.',
      'Improved visibility into machine running time, temperature, cutting statistics and alarms.',
      'Reduced dependence on manually reviewing raw machine information.',
      'Enabled structured operational reporting through PDF generation.',
      'Supported efficient handling and retrieval of continuously generated telemetry data.',
    ],

    tech: [
      'ASP.NET Core',
      'C#',
      'REST APIs',
      'Azure',
      'MySQL',
      'HTML',
      'CSS',
      'Bootstrap',
      'JavaScript',
    ],
  },

  // =====================================================
  // 4. E-SURAKSHA
  // =====================================================
  {
    name: 'E-Suraksha',
    status: 'Professional Project',

    description:
      'An enterprise HSE Management System developed from scratch to transform paper-based and Excel-driven industrial safety operations into centralized digital workflows. Covers unsafe act and unsafe condition reporting, industrial audits, work permits, corrective actions, automated notifications and comprehensive safety reporting.',

    overview:
      'E-Suraksha is a centralized Health, Safety and Environment management platform developed to digitize industrial safety and compliance operations. It brings safety observations, audit activities, work permits, corrective actions and reporting together in one integrated application.',

    challenge:
      'Industrial HSE operations were heavily dependent on paper-based documentation, Excel sheets and manual coordination. Recording unsafe acts and unsafe conditions, conducting different types of industrial audits, assigning corrective actions and monitoring closure required considerable manual effort. Safety information was distributed across multiple records, making it difficult to maintain traceability, monitor pending actions, retrieve historical information and generate consolidated reports. Growing data volumes also introduced performance challenges in retrieving and analyzing operational records.',

    solution:
      'Designed and developed E-Suraksha from the ground up, converting manual safety processes into structured digital workflows. Implemented dedicated modules for safety observations, industrial audits, work permits, corrective action tracking, automated email notifications and reporting. Introduced database indexing and query optimization to support efficient data retrieval as application records continued to grow.',

    modules: [
      'Unsafe Act Reporting: Digital reporting and tracking of unsafe acts identified within industrial operations.',
      'Unsafe Condition Reporting: Structured reporting of unsafe workplace conditions with responsible-person assignment and closure tracking.',
      'Automated Email Notifications: Sending notifications to respective safety officers when relevant safety observations are reported or assigned.',
      'Industrial Audit Management: Digital management of different types of industrial audits, audit findings, observations and corrective actions.',
      'Work Permit Management: Digitization of work permit workflows, including request, approval, issuance and closure activities.',
      'Corrective & Preventive Actions: Tracking assigned actions, responsible personnel, progress and final closure.',
      'Safety Reports & Analytics: Consolidated reports across safety observations, audit records, work permits and corrective actions.',
      'Historical Data Management: Centralized storage and retrieval of safety records for improved traceability and reporting.',
    ],

    engineering: [
      'End-to-end ASP.NET Core MVC application development using C#.',
      'SQL Server relational database design and Entity Framework Core integration.',
      'Structured business logic for different HSE workflows and audit processes.',
      'Automated email notification workflows for responsible safety officers.',
      'Database indexing for frequently accessed records and reporting operations.',
      'Complex LINQ and database query optimization for growing datasets.',
      'Efficient filtering, sorting and retrieval across large volumes of safety records.',
      'Frontend development using JavaScript, Bootstrap, HTML and CSS.',
      'Report generation and structured data management across multiple application modules.',
    ],

    role:
      'Owned the application development lifecycle from requirements analysis and workflow design to database architecture, frontend and backend development, business logic, email integrations, reporting and performance optimization. Implemented the major HSE modules and translated existing manual industrial processes into working digital solutions.',

    impact: [
      'Digitized previously paper-based and Excel-driven HSE operations.',
      'Centralized safety observations, audit records, work permits and corrective actions.',
      'Improved traceability of unsafe acts and unsafe conditions from reporting through closure.',
      'Automated communication with respective safety officers through email notifications.',
      'Improved monitoring of audit findings, pending actions and compliance activities.',
      'Simplified access to historical safety information and consolidated reports.',
      'Improved data retrieval and reporting efficiency through database indexing and query optimization.',
      'Established a structured digital platform for ongoing industrial safety operations.',
    ],

    tech: [
      'ASP.NET Core MVC',
      'C#',
      'Entity Framework Core',
      'SQL Server',
      'JavaScript',
      'Bootstrap',
      'HTML',
      'CSS',
    ],
  },

  // =====================================================
  // 5. ACADEMIC PROJECTS
  // =====================================================
  {
    name: 'MH Kisan Yojana',
    status: 'Academic Project',

    description:
      'An Android application designed to help Maharashtra farmers discover government schemes relevant to their registration details. Simplifies access to scheme information, eligibility requirements, required documents and application links.',

    role:
      'Developed as part of academic coursework, focusing on application functionality and farmer-centric information accessibility.',

    highlights: [
      'Scheme discovery based on farmer registration details',
      'Eligibility criteria and required documents',
      'Direct application links for relevant government schemes',
    ],

    tech: ['Java', 'Android', 'HTML', 'CSS', 'Bootstrap'],
  },
  {
    name: 'MKCL Lab Management',
    status: 'Academic Project',

    description:
      'An Android-based academic administration application designed to centralize student and course management. Brings course registrations, student enrolments, fee records, syllabus information and examination details into one organized system.',

    role:
      'Developed as part of academic coursework, focusing on application functionality, database management and student administration workflows.',

    highlights: [
      'Course registration and student enrolment management',
      'Centralized fee records and student information',
      'Syllabus and examination detail management',
    ],

    tech: [
      'Java',
      'Android Studio',
      'XML',
      'SQLite',
      'Database Management',
    ],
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

                               <p className="mt-3 flex-1 line-clamp-4" style={{ color: 'var(--muted)' }}>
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
