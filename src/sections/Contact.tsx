import { useId, useRef, useState, type FormEvent } from 'react'
import { SplitHeading, Reveal } from '../components/Reveal'
import { Button } from '../components/Button'
import { site } from '../data/site'
import { sendContact, contactConfigured, type ContactPayload } from '../lib/contact'

type Errors = Partial<Record<keyof ContactPayload, string>>
type Status = 'idle' | 'loading' | 'success' | 'error'

const validate = (v: ContactPayload): Errors => {
  const e: Errors = {}
  if (!v.name.trim()) e.name = 'Please tell me your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Enter a valid email address.'
  if (!v.subject.trim()) e.subject = 'Add a short subject.'
  if (v.message.trim().length < 10) e.message = 'Tell me a little more (at least 10 characters).'
  if (v.message.length > 4000) e.message = 'Please keep it under 4000 characters.'
  return e
}

export function Contact() {
  const id = useId()
  const form = useRef<HTMLFormElement>(null)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [note, setNote] = useState('')

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault()
    const fd = new FormData(form.current!)
    if (fd.get('company')) return // honeypot — real visitors never fill this
    const v: ContactPayload = { name: String(fd.get('name') ?? ''), email: String(fd.get('email') ?? ''), subject: String(fd.get('subject') ?? ''), message: String(fd.get('message') ?? '') }
    const errs = validate(v)
    setErrors(errs)
    const first = Object.keys(errs)[0]
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    setStatus('loading')
    const r = await sendContact({ name: v.name.trim(), email: v.email.trim(), subject: v.subject.trim(), message: v.message.trim() })
    if (r.ok) {
      setStatus('success')
      setNote("Message sent — thank you. I'll get back to you soon.")
      form.current?.reset()
    } else {
      setStatus('error')
      setNote(
        r.reason === 'not_configured'
          ? "The contact form isn't connected yet, so your message was not sent. Please check back soon."
          : r.reason === 'network'
            ? "Couldn't reach the server. Check your connection and try again."
            : 'Something went wrong sending your message. Please try again.',
      )
    }
  }

  const field = (name: keyof ContactPayload, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}, area = false) => {
    const eid = `${id}-${name}`
    const err = errors[name]
    const cls = `peer w-full rounded-xl border bg-white/[0.03] px-5 pb-3 pt-7 text-base text-fg outline-none transition-colors placeholder-transparent focus:border-cyan focus:bg-white/[0.05] ${err ? 'border-red-400/70' : 'border-white/12'}`
    return (
      <div className="relative">
        {area ? (
          <textarea id={eid} name={name} rows={5} maxLength={4000} placeholder={label} aria-invalid={!!err} aria-describedby={err ? `${eid}-e` : undefined} className={`${cls} resize-y`} />
        ) : (
          <input id={eid} name={name} placeholder={label} aria-invalid={!!err} aria-describedby={err ? `${eid}-e` : undefined} maxLength={name === 'subject' ? 160 : 200} className={cls} {...props} />
        )}
        <label htmlFor={eid} className="pointer-events-none absolute left-5 top-2.5 font-display text-[0.62rem] uppercase tracking-[0.22em] text-mute transition-all peer-placeholder-shown:top-[1.15rem] peer-placeholder-shown:text-[0.8rem] peer-placeholder-shown:tracking-[0.12em] peer-focus:top-2.5 peer-focus:text-[0.62rem] peer-focus:tracking-[0.22em] peer-focus:text-cyan">{label}</label>
        {err && <p id={`${eid}-e`} role="alert" className="mt-1.5 text-sm text-red-300">{err}</p>}
      </div>
    )
  }

  return (
    <section id="contact" data-section="contact" aria-labelledby="contact-h" className="relative py-[16vh]">
      <div className="container-x">
        <p className="eyebrow mb-8 flex items-center gap-4"><span className="h-px w-10 bg-cyan" />08 — Contact</p>
        <SplitHeading id="contact-h" lines={['HAVE AN IDEA?', "LET'S BUILD IT."]} className="display text-[clamp(3rem,9.4vw,10rem)]" />

        <div className="mt-16 grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <Reveal>
            <p className="max-w-sm text-xl leading-relaxed text-fg/85">Have a project, collaboration, or interesting idea? Let's connect.</p>
            <dl className="mt-12 grid gap-6 text-sm">
              <div className="border-t border-line pt-4">
                <dt className="eyebrow">Find me as</dt>
                <dd className="display mt-2 text-2xl tracking-[0.04em]">{site.handle}</dd>
              </div>
              {site.email && (
                <div className="border-t border-line pt-4">
                  <dt className="eyebrow">Email</dt>
                  <dd className="mt-2 text-lg"><a href={`mailto:${site.email}`} className="underline decoration-cyan underline-offset-4" data-cursor="hover">{site.email}</a></dd>
                </div>
              )}
              {site.socials.length > 0 && (
                <div className="border-t border-line pt-4">
                  <dt className="eyebrow">Elsewhere</dt>
                  <dd className="mt-3 flex flex-wrap gap-2">
                    {site.socials.map((s) => (
                      <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" data-cursor="hover" className="rounded-full border border-white/20 px-4 py-2 font-display text-xs uppercase tracking-[0.18em] transition-colors hover:bg-fg hover:text-ink">{s.label}</a>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          </Reveal>

          <Reveal delay={0.1}>
            <form ref={form} onSubmit={onSubmit} noValidate className="glass grid gap-4 rounded-3xl p-5 md:p-9" aria-describedby={`${id}-status`}>
              <div className="grid gap-4 md:grid-cols-2">
                {field('name', 'Name', { autoComplete: 'name' })}
                {field('email', 'Email', { type: 'email', autoComplete: 'email', inputMode: 'email' })}
              </div>
              {field('subject', 'Subject')}
              {field('message', 'Message', {}, true)}
              {/* honeypot */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden"><label>Company<input name="company" tabIndex={-1} autoComplete="off" /></label></div>
              <div className="mt-2 flex flex-wrap items-center gap-5">
                <Button type="submit" disabled={status === 'loading'} cursor="Send">{status === 'loading' ? 'Sending…' : 'Send message'}</Button>
                <p id={`${id}-status`} role="status" aria-live="polite" className={`text-sm ${status === 'success' ? 'text-emerald-300' : status === 'error' ? 'text-red-300' : 'text-mute'}`}>
                  {status === 'loading' ? 'Sending your message…' : note || (contactConfigured ? '' : '')}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
