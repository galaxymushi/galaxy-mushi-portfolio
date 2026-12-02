import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'

import { ButtonLink } from '../components/Button'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function NotFound() {
  useDocumentTitle('Page not found')
  return (
    <section className="mx-auto flex max-w-[1280px] flex-col items-start gap-5 px-5 py-24 sm:px-8 sm:py-32">
      <p className="eyebrow text-brand">404</p>
      <h1 className="display max-w-2xl text-[clamp(2.4rem,1.6rem+3vw,4rem)] text-ink">That page is not here.</h1>
      <p className="max-w-md text-[15px] leading-relaxed text-body">
        The link may be out of date. The work is still where it should be.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <ButtonLink to="/">Back home</ButtonLink>
        <ButtonLink to="/work" variant="outline">
          See the work
        </ButtonLink>
      </div>
      <Link to="/contact" className="inline-flex items-center gap-2 text-[13px] font-semibold text-body hov:text-ink">
        <ArrowLeft className="size-4" aria-hidden />
        Or get in touch
      </Link>
    </section>
  )
}
