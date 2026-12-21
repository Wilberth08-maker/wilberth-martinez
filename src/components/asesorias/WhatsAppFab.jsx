import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import { asesoriasLink, leadSource } from '../../utils/whatsapp.js'

// Secciones que ya tienen su propio botón de WhatsApp (o el hero): ahí el flotante se oculta.
const HIDE_ON = ['inicio', 'diagnostico', 'empezar', 'pie']

// A · Botón flotante de WhatsApp: aparece al pasar el hero y se esconde donde ya hay un CTA a la vista.
export default function WhatsAppFab() {
  const [params] = useSearchParams()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const els = HIDE_ON.map((id) => document.getElementById(id)).filter(Boolean)
    if (!els.length) return
    const onScreen = new Set()
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) onScreen.add(e.target.id)
          else onScreen.delete(e.target.id)
        }
        setVisible(onScreen.size === 0)
      },
      // Zona útil: bajo el encabezado fijo (~56 px) y sin el tercio inferior de la pantalla.
      { rootMargin: '-80px 0px -35% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <a
      href={asesoriasLink(leadSource(params))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribirme por WhatsApp"
      aria-hidden={!visible}
      tabIndex={visible ? undefined : -1}
      className={`wa-fab group fixed right-4 z-50 inline-flex h-14 items-center gap-2 rounded-full bg-sensor pl-4 pr-4 font-medium text-basalt shadow-lg shadow-basalt/60 ring-1 ring-basalt/40 transition-[opacity,translate,background-color] duration-300 hover:bg-cyan-geo sm:right-6 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <MessageCircle size={24} aria-hidden="true" />
      <span className="hidden pr-1 text-sm sm:inline">WhatsApp</span>
    </a>
  )
}
