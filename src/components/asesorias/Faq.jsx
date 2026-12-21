import { HelpCircle, Plus } from 'lucide-react'
import { faq } from '../../data/asesorias.js'
import { questionLink } from '../../utils/whatsapp.js'

// Datos estructurados FAQPage (schema.org) para buscadores; se generan del mismo arreglo que se muestra.
const jsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
})

// B · Preguntas frecuentes con <details>/<summary> nativos: teclado y lector de pantalla sin JS extra.
export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="px-5 py-16 sm:px-6 lg:py-20">
      <script type="application/ld+json">{jsonLd}</script>
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-14">
        <div>
          <p className="font-mono text-xs tracking-widest text-sensor">04 · PREGUNTAS FRECUENTES</p>
          <h2 id="faq-title" className="mt-3 text-3xl font-bold sm:text-4xl">
            Lo que suelen preguntarme
          </h2>
          <p className="mt-3 text-lg text-ink-muted">
            Si tu duda no está aquí, escríbeme y te respondo por WhatsApp.
          </p>
          <a
            href={questionLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-md border border-slate-elev px-4 py-2.5 text-sm transition-colors hover:border-cyan-geo hover:text-cyan-geo"
          >
            <HelpCircle size={17} aria-hidden="true" />
            Tengo otra duda
          </a>
        </div>

        <div className="divide-y divide-dashed divide-slate-elev border-y border-slate-elev">
          {faq.map(({ q, a }, i) => (
            <details key={q} className="faq-item group">
              <summary className="flex cursor-pointer list-none items-start gap-4 py-4 text-left transition-colors hover:text-cyan-geo [&::-webkit-details-marker]:hidden">
                <span className="mt-0.5 font-mono text-xs text-ink-muted" aria-hidden="true">
                  P-{String(i + 1).padStart(2, '0')}
                </span>
                <span className="flex-1 font-medium">{q}</span>
                <Plus
                  size={18}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-cyan-geo transition-transform duration-200 group-open:rotate-45"
                />
              </summary>
              <p className="faq-answer pb-5 pl-12 pr-8 leading-relaxed text-ink-muted">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
