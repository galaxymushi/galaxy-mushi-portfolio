import { ArrowUpRight, ChevronDown, Mail, MapPin, MessageCircle } from 'lucide-react'
import { useState, type ChangeEvent, type FormEvent } from 'react'

import { GithubMark } from '../components/AppIcon'
import { Button, ButtonAnchor } from '../components/Button'
import { Field, FormMessage, Input, Select, Textarea } from '../components/Field'
import { BRAND, CONTACT } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { validateContact, type FieldErrors } from '../shared/validation'

const empty = { name: '', email: '', projectType: '', message: '' }

export function Contact() {
  useDocumentTitle('Contact')
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [sent, setSent] = useState(false)

  const set = (k: keyof typeof form) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  // The site has no inbox of its own: the message is handed to the visitor's
  // mail app so nothing is stored or silently dropped by a form endpoint.
  function submit(e: FormEvent) {
    e.preventDefault()
    const found = validateContact(form)
    setErrors(found)
    if (Object.keys(found).length) return
    const subject = `${form.projectType}: ${form.name}`
    const body = `${form.message}\n\n— ${form.name}\n${form.email}`
    window.location.href = `mailto:${BRAND.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <>
      <section className="mx-auto max-w-[1280px] px-5 pt-12 pb-10 sm:px-8 sm:pt-16">
        <p className="eyebrow text-brand-2">{CONTACT.eyebrow}</p>
        <h1 className="display mt-4 max-w-3xl text-[clamp(2.5rem,1.6rem+3.2vw,4.2rem)] text-ink">
          Send a <span className="bg-[linear-gradient(transparent_62%,rgb(201_242_77/0.28)_62%)]">message.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-[15.5px] leading-relaxed text-body">{CONTACT.lead}</p>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 pb-16 sm:px-8 sm:pb-24">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div className="rounded-[var(--radius-2xl)] border border-white/10 bg-surface/70 p-6 sm:p-8 lg:p-10">
            {sent ? (
              <div className="flex flex-col items-start gap-4">
                <span className="grid size-12 place-items-center rounded-[14px] bg-success-soft text-success">
                  <Mail className="size-5" aria-hidden />
                </span>
                <h2 className="display text-[1.6rem] text-ink">Your mail app should be open.</h2>
                <p className="max-w-md text-[14.5px] leading-relaxed text-body">
                  The message is written and ready to send from your own account. If nothing opened, email{' '}
                  <a href={`mailto:${BRAND.email}`} className="font-semibold text-brand-2 hov:underline">
                    {BRAND.email}
                  </a>{' '}
                  directly.
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setForm(empty)
                    setSent(false)
                  }}
                >
                  Write another
                </Button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="flex flex-col gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Your name" error={errors.name}>
                    <Input value={form.name} onChange={set('name')} autoComplete="name" placeholder="Amina Juma" />
                  </Field>
                  <Field label="Email" error={errors.email}>
                    <Input type="email" value={form.email} onChange={set('email')} autoComplete="email" placeholder="you@example.com" />
                  </Field>
                </div>
                <Field label="What do you need?" error={errors.projectType}>
                  <Select value={form.projectType} onChange={set('projectType')}>
                    <option value="">Choose one</option>
                    {CONTACT.projectTypes.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </Select>
                </Field>
                <Field
                  label="About the project"
                  hint="What it should do, who uses it, and anything it has to run on. 20 characters minimum."
                  error={errors.message}
                >
                  <Textarea
                    value={form.message}
                    onChange={set('message')}
                    rows={6}
                    placeholder="We run a school in Mwanza and need a simpler way to compile and publish results…"
                  />
                </Field>
                {Object.keys(errors).length > 0 && <FormMessage tone="error">Check the highlighted fields.</FormMessage>}
                <div className="flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[12.5px] text-faint">This form opens your own mail app. Nothing is saved here.</p>
                  <Button type="submit" size="lg" iconRight={<ArrowUpRight className="size-4" aria-hidden />}>
                    Open in mail app
                  </Button>
                </div>
              </form>
            )}
          </div>

          <aside className="flex flex-col gap-4">
            <div className="ink-panel relative overflow-hidden rounded-[var(--radius-2xl)] border border-white/10 p-6 text-white on-dark sm:p-7">
              <div aria-hidden className="pointer-events-none absolute -top-24 -right-16 size-[220px] rounded-full bg-brand/40 blur-3xl" />
              <div className="relative">
                <p className="eyebrow text-peach">Direct</p>
                <ul className="mt-4 flex flex-col gap-2 text-[14px]">
                  <li>
                    <a href={`mailto:${BRAND.email}`} className="flex min-h-10 items-center gap-3 hov:text-peach">
                      <Mail className="size-4 shrink-0 text-peach" aria-hidden />
                      {BRAND.email}
                    </a>
                  </li>
                  <li>
                    <a href="https://wa.me/255699279126" target="_blank" rel="noreferrer" className="flex min-h-10 items-center gap-3 hov:text-peach">
                      <MessageCircle className="size-4 shrink-0 text-peach" aria-hidden />
                      WhatsApp {BRAND.whatsapp}
                    </a>
                  </li>
                  <li className="flex min-h-10 items-center gap-3">
                    <MapPin className="size-4 shrink-0 text-peach" aria-hidden />
                    {BRAND.location}
                  </li>
                </ul>
                <ButtonAnchor
                  href={BRAND.github}
                  target="_blank"
                  rel="noreferrer"
                  variant="light"
                  size="sm"
                  icon={<GithubMark className="size-4" />}
                  className="mt-5"
                >
                  GitHub profile
                </ButtonAnchor>
              </div>
            </div>

            <div className="rounded-[var(--radius-2xl)] border border-white/10 bg-surface/70 p-6">
              <p className="eyebrow text-brand-2">Questions worth asking</p>
              <div className="mt-3 divide-y divide-white/10">
                {CONTACT.faq.map((item) => (
                  <details key={item.q} className="group py-3">
                    <summary className="flex min-h-9 cursor-pointer list-none items-center justify-between gap-4 text-[13.5px] font-semibold text-ink">
                      {item.q}
                      <ChevronDown className="size-4 shrink-0 text-brand-2 transition-transform group-open:rotate-180" aria-hidden />
                    </summary>
                    <p className="pt-2 text-[13px] leading-relaxed text-body">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
