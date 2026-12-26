'use client'

import { useState, type ChangeEvent, type FocusEvent, type FormEvent } from 'react'

// Keys match each input's `name`, so one change handler covers the whole form.
type FormState = { name: string; email: string; subject: string; message: string }
type Field = keyof FormState
// Same shape as Zod's `fieldErrors`, so server errors drop straight in.
type FieldErrors = Partial<Record<Field, string[]>>

// Keep in sync with the enum in app/api/contact/route.ts.
const SUBJECTS = ['Full-time Role', 'Contract / Freelance', 'Collaboration', 'General Inquiry']
const MAX_MESSAGE = 2000
const FIELDS: Field[] = ['name', 'email', 'subject', 'message']
const INITIAL: FormState = { name: '', email: '', subject: '', message: '' }

/** Instant feedback only. The API validates again and has the final say. */
function validate(data: FormState): FieldErrors {
  const errs: FieldErrors = {}
  if (data.name.trim().length < 2) errs.name = ['Enter your name (at least 2 characters).']
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errs.email = ['Enter an email address like name@example.com.']
  if (!data.subject) errs.subject = ['Choose a subject.']
  if (!data.message.trim()) errs.message = ['Write a message.']
  return errs
}

/** Contact form drawn as a ticket. Posts to /api/contact, which emails it through Resend. */
export default function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL)
  const [errors, setErrors] = useState<FieldErrors>({})
  // Errors only show on fields the visitor has already left.
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [serverMsg, setServerMsg] = useState('')
  const loading = status === 'loading'

  type Input = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement

  function handleChange(e: ChangeEvent<Input>) {
    const updated = { ...form, [e.target.name]: e.target.value }
    setForm(updated)
    if (touched[e.target.name as Field]) setErrors(validate(updated))
  }

  function handleBlur(e: FocusEvent<Input>) {
    setTouched((t) => ({ ...t, [e.target.name]: true }))
    setErrors(validate(form))
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setTouched({ name: true, email: true, subject: true, message: true })
    const errs = validate(form)
    setErrors(errs)
    const firstBad = FIELDS.find((f) => errs[f])
    if (firstBad) {
      document.getElementById(`contact-${firstBad}`)?.focus()
      return
    }

    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (res.ok && data.success) {
        setStatus('success')
        setForm(INITIAL)
        setTouched({})
      } else if (res.status === 422 && data.issues) {
        setErrors(data.issues)
        setStatus('idle')
      } else {
        setServerMsg(data.error ?? 'Your message was not sent. Please try again.')
        setStatus('error')
      }
    } catch {
      setServerMsg('Your message was not sent. Check your connection and try again.')
      setStatus('error')
    }
  }

  // Shared props for every input, including the link to its error message.
  const field = (name: Field) => {
    const bad = Boolean(touched[name] && errors[name])
    return {
      id: `contact-${name}`,
      name,
      value: form[name],
      onChange: handleChange,
      onBlur: handleBlur,
      disabled: loading,
      className: 'field mt-1.5',
      'aria-invalid': bad,
      'aria-describedby': bad ? `contact-${name}-error` : undefined,
    }
  }
  const label = (name: Field, text: string) => (
    <label htmlFor={`contact-${name}`} className="font-bold">{text}</label>
  )
  const error = (name: Field) =>
    touched[name] && errors[name] ? (
      <p id={`contact-${name}-error`} className="mt-1.5 font-semibold text-[#A3182B]">{errors[name]![0]}</p>
    ) : null

  return (
    <section id="contact" className="py-14 sm:py-20">
      <h2 className="wide text-[clamp(2rem,5vw,3.5rem)]">Open a ticket</h2>
      <p className="mt-5 max-w-2xl text-lg">
        I&apos;m available for opportunities, including full-time roles, and I&apos;m open to relocation. Have a role, a
        project or a question? It comes straight to my inbox, and I&apos;ll reply by email.
      </p>

      <div className="ticket mt-10">
        <div className="ticket-body bg-white">
          {status === 'success' ? (
            <div role="status" className="flex min-h-80 flex-col items-start justify-center">
              <h3 className="wide text-3xl">Ticket received</h3>
              <p className="mt-4 text-lg">Thanks for writing. I&apos;ll reply to the email address you gave.</p>
              <button type="button" onClick={() => setStatus('idle')} className="text-link mt-6">Open another ticket</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>{label('name', 'Name')}<input type="text" autoComplete="name" maxLength={80} {...field('name')} />{error('name')}</div>
                <div>{label('email', 'Email')}<input type="email" autoComplete="email" {...field('email')} />{error('email')}</div>
              </div>
              <div>
                {label('subject', 'Subject')}
                <select {...field('subject')}>
                  <option value="" disabled>Choose a subject</option>
                  {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
                </select>
                {error('subject')}
              </div>
              <div>
                {label('message', 'Message')}
                <textarea rows={6} maxLength={MAX_MESSAGE} {...field('message')} />
                {error('message')}
                {form.message.length > MAX_MESSAGE - 200 && (
                  <p className="mt-1.5 tabular-nums">{MAX_MESSAGE - form.message.length} characters left</p>
                )}
              </div>
              {status === 'error' && <p role="alert" className="font-semibold text-[#A3182B]">{serverMsg}</p>}
              <button type="submit" disabled={loading} className="btn w-full sm:w-auto">
                {loading ? 'Sending' : 'Send message'}
              </button>
            </form>
          )}
        </div>
        <div className="ticket-stub flex flex-col justify-between gap-8 bg-marigold">
          <p className="wide text-2xl">Find me elsewhere</p>
          <ul className="narrow space-y-4 text-lg leading-snug">
            <li>LinkedIn<br /><a className="text-link" href="https://linkedin.com/in/altaimee">linkedin.com/in/altaimee</a></li>
            <li>GitHub<br /><a className="text-link" href="https://github.com/altaimeh">github.com/altaimeh</a></li>
          </ul>
        </div>
      </div>
    </section>
  )
}
