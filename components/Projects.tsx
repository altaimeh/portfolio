/** How a StockTracker Pro request travels. Matches the architecture in the repo's README. */
function StockTrackerDiagram() {
  const box = 'rounded-lg border-2 border-ink bg-white px-3 py-2.5 leading-tight'
  const arrow = (
    <svg aria-hidden="true" viewBox="0 0 12 20" className="mx-auto h-5 w-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 1v17M2 14l4 4 4-4" />
    </svg>
  )
  const Service = ({ name, job }: { name: string; job: string }) => (
    <div className={box}>
      <p className="font-bold">{name}</p>
      <p className="narrow">{job}</p>
    </div>
  )
  return (
    <figure>
      <Service name="React" job="Charts, watchlists, trading screens" />
      {arrow}
      <Service name="Spring Boot" job="Accounts, sign-in, orders" />
      <div className="grid grid-cols-2 gap-3">
        <div>{arrow}<Service name="PostgreSQL" job="Saved data" /></div>
        <div>{arrow}<Service name="FastAPI" job="Market prices" />{arrow}<Service name="Redis" job="Price cache" /></div>
      </div>
      <figcaption className="mt-4">How the services connect</figcaption>
    </figure>
  )
}

/** Half court with the five lineup spots you fill in the game. */
function CourtDrawing() {
  const spots: [string, number, number][] = [['PG', 100, 150], ['SG', 42, 112], ['SF', 158, 112], ['PF', 62, 58], ['C', 122, 46]]
  return (
    <svg viewBox="0 0 200 180" role="img" aria-label="Basketball half court with spots for a point guard, shooting guard, small forward, power forward and center" className="w-full">
      <g fill="none" stroke="#12203A" strokeWidth="2.5">
        <rect x="4" y="4" width="192" height="172" rx="4" />
        <path d="M70 4v66h60V4M75 70a25 25 0 0 0 50 0M18 4v34a86 86 0 0 0 164 0V4M88 14h24" />
        <circle cx="100" cy="21" r="6" />
      </g>
      {spots.map(([pos, x, y]) => (
        <g key={pos}>
          <circle cx={x} cy={y} r="15" fill="#12203A" />
          <text x={x} y={y + 4.5} textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">{pos}</text>
        </g>
      ))}
    </svg>
  )
}

/** Featured project, then the live game, then two smaller ones. */
export default function Projects() {
  return (
    <section id="projects" className="py-14 sm:py-20">
      <h2 className="wide text-[clamp(2rem,5vw,3.5rem)]">Things I&apos;ve built</h2>

      <article className="mt-10 grid gap-10 rounded-[14px] bg-mint p-6 sm:p-10 md:grid-cols-[1.15fr_1fr] md:gap-14">
        <div className="flex flex-col items-start">
          <h3 className="wide text-3xl sm:text-4xl">StockTracker Pro</h3>
          <p className="mt-5 text-lg">
            A stock market app for building watchlists, reading candlestick charts and practicing trades. New accounts
            start with $100,000 in paper money for stocks and options.
          </p>
          <p className="mt-4 text-lg">
            A Java service handles accounts and email-verified sign-in, and a separate Python service fetches market
            data. The whole stack starts with one Docker Compose command.
          </p>
          <p className="narrow mt-5 text-lg font-semibold">
            React, Java, Spring Boot, Python, FastAPI, PostgreSQL, Redis, Docker
          </p>
          <a className="btn mt-8" href="https://github.com/altaimeh/stocktracker">View the code on GitHub</a>
        </div>
        <StockTrackerDiagram />
      </article>

      <article className="mt-5 grid items-center gap-10 rounded-[14px] bg-pink p-6 sm:p-10 md:grid-cols-[1fr_1.6fr] md:gap-14">
        <CourtDrawing />
        <div className="flex flex-col items-start">
          <h3 className="wide text-3xl sm:text-4xl">Can You Go 82-0?</h3>
          <p className="mt-5 text-lg">
            An NBA draft game. Spin for a random team and era, pick one player a round until you have a starting five,
            then simulate an 82-game season to see if anyone can beat you.
          </p>
          <p className="narrow mt-5 text-lg font-semibold">React, TypeScript, Vite, React Router</p>
          <a className="btn mt-8" href="https://can-you-go-undefeated.vercel.app/">Play the game</a>
        </div>
      </article>

      <div className="mt-12 grid gap-10 sm:grid-cols-2 sm:gap-12">
        <article>
          <h3 className="text-2xl font-extrabold">Lens</h3>
          <p className="mt-2">
            In progress. An analytics platform that takes any dataset you bring and gives you dashboards, AI analysis
            and a chat to ask questions about it.
          </p>
        </article>
        <article>
          <h3 className="text-2xl font-extrabold">Pomodoro Timer</h3>
          <p className="mt-2">
            A focus timer with adjustable work and break lengths, session tracking and sound alerts. Built with React,
            TypeScript and Tailwind CSS.
          </p>
        </article>
      </div>
    </section>
  )
}
