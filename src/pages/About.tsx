import { ArrowUpRight } from 'lucide-react'

import { GithubMark } from '../components/AppIcon'
import { ButtonAnchor, ButtonLink } from '../components/Button'
import { Reveal } from '../components/Reveal'
import { TechTile } from '../components/TechIcon'
import { ABOUT, BRAND } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function About() {
  useDocumentTitle('About')
  return (
    <>
      <section className="mx-auto max-w-[1180px] px-5 pt-12 pb-12 sm:px-8 sm:pt-16 sm:pb-16">
        <p className="eyebrow text-brand-2">{ABOUT.eyebrow}</p>
        <div className="mt-4 grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-14">
          <div>
            <h1 className="display max-w-2xl text-[clamp(2.35rem,1.5rem+3.2vw,4.1rem)] text-ink">
              Galaxy Mushi, developer in{' '}
              <span className="bg-[linear-gradient(transparent_62%,rgb(201_242_77/0.28)_62%)]">Dar es Salaam.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[16.5px] leading-relaxed text-ink">{ABOUT.lead}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <ButtonLink to="/contact" iconRight={<ArrowUpRight className="size-4" aria-hidden />}>
                Contact
              </ButtonLink>
              <ButtonAnchor href={BRAND.github} target="_blank" rel="noreferrer" variant="outline" icon={<GithubMark className="size-4" />}>
                github.com/galaxymushi
              </ButtonAnchor>
            </div>
          </div>

          <figure className="mx-auto w-full max-w-[380px] overflow-hidden rounded-[26px] border border-white/10 bg-surface/70 p-2 lg:mr-0 lg:ml-auto">
            <img
              src="/images/galaxy-mushi.webp"
              alt="Galaxy Mushi in round glasses and a black turtleneck, against a shaft of sunlight on an orange wall"
              width={1200}
              height={1600}
              className="aspect-[4/5] w-full rounded-[20px] object-cover object-[center_18%]"
            />
            <figcaption className="px-3 pt-3 pb-2 text-[12px] text-body">
              <span className="font-semibold text-ink">Galaxy Mushi</span> — Dar es Salaam, Tanzania.
            </figcaption>
          </figure>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {ABOUT.pillars.map((pillar) => (
            <div key={pillar.title} className="rounded-[20px] border border-white/10 bg-surface/70 p-5 sm:p-6">
              <p className="eyebrow text-brand-2">{pillar.title}</p>
              <p className="mt-3 text-[13.5px] leading-relaxed text-body">{pillar.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-surface/40">
        <div className="mx-auto grid max-w-[1180px] gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <h2 className="display text-[clamp(1.8rem,1.4rem+1.4vw,2.6rem)] text-ink">The longer version</h2>
            <div className="mt-5 flex flex-col gap-4">
              {ABOUT.paragraphs.map((p) => (
                <p key={p.slice(0, 24)} className="text-[14.5px] leading-relaxed text-body">
                  {p}
                </p>
              ))}
            </div>
          </div>

          <dl className="h-fit rounded-[22px] border border-white/10 bg-surface/70 p-6 sm:p-7">
            {ABOUT.facts.map((fact) => (
              <div key={fact.label} className="flex items-start justify-between gap-4 border-t border-white/10 py-3 first:border-t-0 first:pt-0 last:pb-0">
                <dt className="text-[13px] text-body">{fact.label}</dt>
                <dd className="text-right text-[13px] font-semibold text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 sm:py-20">
        <h2 className="display text-[clamp(1.7rem,1.35rem+1.3vw,2.4rem)] text-ink">Tools the repos use</h2>
        <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-body">
          Logos are the projects’ own brand marks — the same libraries and platforms the code imports.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT.skills.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.05}>
              <div className="h-full rounded-[var(--radius-xl)] border border-white/10 bg-surface/70 p-5">
                <h3 className="eyebrow text-brand-2">{group.title}</h3>
                <ul className="mt-4 flex flex-col gap-2">
                  {group.items.map((item) => (
                    <TechTile key={item} name={item} />
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
