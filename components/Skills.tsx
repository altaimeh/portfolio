// `recent` skills are highlighted. Move them back to plain strings as they stop being new.
type Skill = string | { name: string; recent: true }
const recent = (name: string): Skill => ({ name, recent: true })

const groups: { name: string; skills: Skill[] }[] = [
  { name: 'Languages', skills: ['TypeScript', 'JavaScript', 'Java', 'Python', 'SQL', recent('Perl')] },
  { name: 'Frontend', skills: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'HTML and CSS', 'Webpack', 'Jest'] },
  {
    name: 'Backend',
    skills: ['Spring Boot', recent('Spring Security and JWT'), recent('FastAPI'), 'Node.js', 'REST APIs', 'Microservices', 'SNS/SQS', 'Ruby on Rails'],
  },
  { name: 'Data', skills: ['PostgreSQL', recent('Redis'), 'Power BI'] },
  { name: 'Cloud', skills: ['AWS', 'Docker', recent('Docker Compose'), 'Terraform', 'CI/CD', 'GitLab', 'Serverless'] },
  { name: 'AI and tools', skills: ['LLMs', 'LangChain', 'Postman', 'Jira', 'Agile and Scrum'] },
]

const certs = [
  { name: 'AWS Certified Cloud Practitioner', issuer: 'AWS, CLF-C02' },
  { name: 'AWS Certified AI Practitioner', issuer: 'AWS, AIF-C01' },
  { name: 'AI Fluency: Framework & Foundations', issuer: 'Anthropic course' },
  { name: 'Claude 101', issuer: 'Anthropic course' },
]

/** Skills by area, then certifications and courses. */
export default function Skills() {
  return (
    <section id="skills" className="py-14 sm:py-20">
      <h2 className="wide text-[clamp(2rem,5vw,3.5rem)]">What I work with</h2>
      <p className="mt-5 text-lg">
        <mark className="rounded bg-marigold px-1.5 py-0.5 text-ink">Highlighted</mark> skills are my most recent.
      </p>

      <dl className="mt-10 grid gap-x-12 gap-y-9 sm:grid-cols-2">
        {groups.map((group) => (
          <div key={group.name}>
            <dt className="text-xl font-extrabold">{group.name}</dt>
            <dd className="mt-2">
              <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-lg">
                {group.skills.map((s) =>
                  typeof s === 'string' ? (
                    <li key={s}>{s}</li>
                  ) : (
                    <li key={s.name}><mark className="rounded bg-marigold px-1.5 py-0.5 text-ink">{s.name}</mark></li>
                  ),
                )}
              </ul>
            </dd>
          </div>
        ))}
      </dl>

      <h3 className="mt-14 text-xl font-extrabold">Certifications and courses</h3>
      <ul className="mt-3 grid gap-x-12 sm:grid-cols-2">
        {certs.map((c) => (
          <li key={c.name} className="flex flex-col justify-between gap-x-6 border-t-2 lg:flex-row border-dotted border-ink/50 py-3">
            <span className="font-semibold">{c.name}</span>
            <span className="narrow">{c.issuer}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
