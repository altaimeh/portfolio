'use client'

import { useState } from 'react'

/** Landing ticket. Opening a ticket tears off the stub, then jumps to the contact form. */
export default function Hero() {
  const [torn, setTorn] = useState(false)

  return (
    <section id="hero" className="pb-10 pt-2 sm:pt-4">
      <div className="ticket md:min-h-[min(36rem,calc(100svh-9rem))]">
        <div className="ticket-body flex flex-col justify-between gap-14 bg-marigold lg:p-12">
          <h1 className="wide text-[clamp(2.6rem,8vw,6rem)]">
            Al-Taimee
            <br />
            Hassan
          </h1>
          <div className="max-w-xl">
            <p className="text-xl font-medium leading-snug sm:text-2xl">
              Full stack engineer. I build web apps with React and Spring Boot, and I fix them when something breaks.
            </p>
            <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              <a className="text-link" href="#projects">See my projects</a>
              <a className="text-link" href="https://github.com/altaimeh">GitHub</a>
              <a className="text-link" href="https://linkedin.com/in/altaimee">LinkedIn</a>
            </p>
          </div>
        </div>

        <div className={`tear ${torn ? 'torn' : ''}`}>
          <div className="ticket-stub flex h-full flex-col justify-between gap-8 bg-marigold">
            <dl className="narrow grid grid-cols-2 gap-5 text-lg leading-snug md:grid-cols-1">
              <div>
                <dt>Now</dt>
                <dd className="font-bold">Application support developer, PawnMate</dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd className="font-bold">Metro Detroit</dd>
              </div>
              <div className="col-span-2 md:col-span-1">
                <dt>Certified</dt>
                <dd className="font-bold">AWS Cloud Practitioner</dd>
                <dd className="font-bold">AWS AI Practitioner</dd>
              </div>
            </dl>
            <div>
              <p className="mb-3 text-lg font-bold leading-snug">Available for opportunities</p>
              <a href="#contact" onClick={() => setTorn(true)} className="btn w-full">Open a ticket</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
