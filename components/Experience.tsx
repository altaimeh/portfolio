// Newest first. `kind` is the sort of ticket the job ran on; `stock` is the ticket's color.
const jobs = [
  {
    kind: 'Support',
    company: 'PawnMate',
    role: 'Junior Application Support Developer',
    period: 'Dec 2026 to now',
    type: 'Full-time',
    stock: 'bg-sky',
    highlights: [
      'Support a cloud point-of-sale system used by pawn shops, jewelry stores and firearm dealers.',
      'Trace customer issues through a Perl codebase and its SQL database.',
    ],
    stack: ['Perl', 'SQL', 'Application support'],
  },
  {
    kind: 'Features',
    company: 'Ally Financial',
    role: 'Full Stack Software Engineer',
    period: '2024 to 2026',
    type: 'Full-time',
    stock: 'bg-mint',
    highlights: [
      'Moved 20+ legacy JSP/Struts screens to React.',
      'Built and maintained Java Spring Boot microservices with secure REST APIs and SQL integration.',
      'Reached 100% test coverage on new components and raised overall coverage by about 35%.',
      'Owned features end to end, from the React/TypeScript frontend to the Spring Boot backend.',
      'Supported production deployments on AWS through CI/CD pipelines.',
    ],
    stack: ['React', 'TypeScript', 'Java', 'Spring Boot', 'AWS', 'SQL', 'CI/CD'],
  },
  {
    kind: 'Game day',
    company: 'Detroit Lions',
    role: 'IT Specialist',
    period: 'Since 2021',
    type: 'Part-time',
    stock: 'bg-pink',
    highlights: [
      'Technical point of contact for ticket authentication systems during live events.',
      'Use SQL to investigate ticketing discrepancies and validate system data.',
      'Fix hardware and software problems with ticket scanners and backend systems.',
    ],
    stack: ['SQL', 'Hardware', 'Systems troubleshooting'],
  },
  {
    kind: 'Help desk',
    company: 'Blue Cross Blue Shield',
    role: 'IT Analyst',
    period: '2022 to 2023',
    type: 'Full-time',
    stock: 'bg-white',
    highlights: [
      'Built and deployed SharePoint solutions for internal IT operations.',
      'Triaged help desk tickets and kept them within SLA targets.',
      'Coordinated IT service delivery with cross-functional teams in an Agile environment.',
    ],
    stack: ['SharePoint', 'Agile', 'ITSM', 'Jira'],
  },
]

/** Work history: one ticket per job. */
export default function Experience() {
  return (
    <section id="experience" className="py-14 sm:py-20">
      <h2 className="wide text-[clamp(2rem,5vw,3.5rem)]">Four jobs, four kinds of ticket</h2>
      <p className="mt-5 max-w-2xl text-lg">
        Some let people into a stadium. Most mean something needs building or fixing.
      </p>

      <ol className="mt-10 space-y-5">
        {jobs.map((job) => (
          <li key={job.company} className="ticket">
            <div className={`ticket-body ${job.stock}`}>
              <h3 className="text-2xl font-extrabold leading-tight sm:text-3xl">{job.company}</h3>
              <p className="mt-1 text-lg font-medium">{job.role}</p>
              <ul className="mt-5 max-w-2xl list-disc space-y-1.5 pl-5">
                {job.highlights.map((h) => <li key={h}>{h}</li>)}
              </ul>
            </div>
            <div className={`ticket-stub flex flex-col justify-between gap-5 ${job.stock}`}>
              <p className="wide text-2xl">{job.kind}</p>
              <div className="narrow text-lg leading-snug">
                <p className="font-bold">{job.period}</p>
                <p>{job.type}</p>
                <p className="mt-3">{job.stack.join(', ')}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>

      <p className="mt-10 text-lg">
        <strong>B.S. Computer Science</strong>, Wayne State University, Detroit
      </p>
    </section>
  )
}
