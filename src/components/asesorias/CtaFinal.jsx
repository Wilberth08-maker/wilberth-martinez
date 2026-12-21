import { useSearchParams } from 'react-router-dom'
import { BadgeCheck, ClipboardList, MessageCircle } from 'lucide-react'
import CadCorners from '../layout/CadCorners.jsx'
import { closing } from '../../data/asesorias.js'
import { asesoriasLink, leadSource } from '../../utils/whatsapp.js'

// C · Banda de cierre con el CTA principal de WhatsApp (mensaje del flyer solo si llegó por el flyer).
export default function CtaFinal() {
  const [params] = useSearchParams()

  return (
    <section id="empezar" aria-labelledby="cta-title" className="px-5 py-16 sm:px-6 lg:py-20">
      <div className="relative mx-auto max-w-6xl overflow-hidden border border-sensor/40 bg-slate-cad/85 px-6 py-10 backdrop-blur-sm sm:px-10 sm:py-12">
        <CadCorners className="border-sensor" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgb(20_184_166/0.18),transparent_70%)]"
        />
        <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="font-mono text-xs tracking-widest text-sensor">{closing.kicker}</p>
            <h2 id="cta-title" className="mt-3 text-3xl font-bold sm:text-4xl">
              {closing.title}
            </h2>
            <p className="mt-3 flex items-start gap-2 text-lg text-ink-muted">
              <BadgeCheck size={20} className="mt-1 shrink-0 text-sensor" aria-hidden="true" />
              {closing.body}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <a
              href={asesoriasLink(leadSource(params))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-sensor px-6 py-3.5 font-medium text-basalt transition-colors hover:bg-cyan-geo"
            >
              <MessageCircle size={19} aria-hidden="true" />
              {closing.cta}
            </a>
            <a
              href="#diagnostico"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-elev px-6 py-3.5 transition-colors hover:border-cyan-geo hover:text-cyan-geo"
            >
              <ClipboardList size={18} aria-hidden="true" />
              {closing.ctaSecondary}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
