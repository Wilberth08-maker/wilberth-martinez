import { useId, useState } from 'react'
import { MessageCircle, RotateCcw } from 'lucide-react'
import CadCorners from '../layout/CadCorners.jsx'
import { goals, levels, modalities } from '../../data/asesorias.js'
import { useLeadSource } from '../../hooks/useLeadSource.js'
import { buildDiagnosisMessage, whatsappLink } from '../../utils/whatsapp.js'

const ALL_SUBJECTS = ['Matemáticas', 'Física']
const toggle = (value) => (list) => (list.includes(value) ? list.filter((x) => x !== value) : [...list, value])

// `multiple`: casillas (value = arreglo). Si no, opción única (value = texto o null).
function ChipGroup({ step, legend, hint, name, options, value, onChange, multiple = false }) {
  return (
    <fieldset>
      <legend className="flex items-center gap-2.5 text-base font-medium">
        <span className="flex h-6 w-6 items-center justify-center rounded-full border border-cyan-geo font-mono text-[11px] text-cyan-geo">
          {step}
        </span>
        <span>
          {legend}{' '}
          {hint && <span className="whitespace-nowrap text-sm font-normal text-ink-muted">{hint}</span>}
        </span>
      </legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o.value} className="cursor-pointer">
            <input
              type={multiple ? 'checkbox' : 'radio'}
              name={name}
              value={o.value}
              checked={multiple ? value.includes(o.value) : value === o.value}
              onChange={() => onChange(o.value)}
              className="peer sr-only"
            />
            <span className="inline-flex min-h-10 items-center rounded-md border border-slate-elev bg-basalt px-3.5 py-2 text-sm text-ink-muted transition-colors hover:border-cyan-geo hover:text-ink peer-checked:border-cyan-geo peer-checked:bg-cyan-geo/15 peer-checked:text-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-cyan-geo">
              {o.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

// C · Mini-diagnóstico: 3 preguntas (+ modalidad y tema opcionales) → mensaje de WhatsApp con contexto.
export default function Diagnostico({ level, onLevel }) {
  const source = useLeadSource()
  const [pickedSubjects, setPickedSubjects] = useState([])
  const [pickedGoals, setPickedGoals] = useState([])
  const [modality, setModality] = useState(null)
  const [topic, setTopic] = useState('')
  const topicId = useId()

  const lv = levels.find((l) => l.id === level)
  const subjects = lv ? Object.keys(lv.subjects) : ALL_SUBJECTS
  // Un nivel con una sola materia (primaria) la deja elegida. El orden es el de la lista, no el de los clics.
  const single = subjects.length === 1
  const chosen = single ? subjects : subjects.filter((s) => pickedSubjects.includes(s))
  const needs = goals.filter((g) => pickedGoals.includes(g.id))
  const md = modalities.find((m) => m.id === modality)

  const message = buildDiagnosisMessage({
    source,
    level: lv?.name,
    subjects: chosen,
    goals: needs.map((g) => g.text),
    modality: md?.name.toLowerCase(),
    topic,
  })
  const missing = [!lv && 'nivel', !chosen.length && 'materia', !needs.length && 'necesidad'].filter(Boolean)

  const reset = () => {
    onLevel(null)
    setPickedSubjects([])
    setPickedGoals([])
    setModality(null)
    setTopic('')
  }

  return (
    <section id="diagnostico" aria-labelledby="diag-title" className="px-5 py-16 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs tracking-widest text-sensor">03 · MINI-DIAGNÓSTICO</p>
        <h2 id="diag-title" className="mt-3 text-3xl font-bold sm:text-4xl">
          Arma tu mensaje en 30 segundos
        </h2>
        <p className="mt-3 max-w-2xl text-lg text-ink-muted">
          Responde tres preguntas y te preparo un mensaje de WhatsApp para agendar la clase de diagnóstico gratis. Nada
          se guarda: el mensaje solo se arma en tu navegador.
        </p>

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <form
            className="relative space-y-7 border border-slate-elev bg-slate-cad/85 p-5 backdrop-blur-sm sm:p-7"
            onSubmit={(e) => e.preventDefault()}
          >
            <CadCorners />
            <ChipGroup
              step="1"
              legend="¿Qué nivel?"
              name="nivel"
              options={levels.map((l) => ({ value: l.id, label: l.short }))}
              value={level}
              onChange={onLevel}
            />
            <ChipGroup
              step="2"
              legend="¿Qué materia?"
              name="materia"
              options={subjects.map((s) => ({ value: s, label: s }))}
              hint={single ? undefined : 'Una o ambas'}
              multiple={!single}
              value={single ? subjects[0] : chosen}
              onChange={(s) => setPickedSubjects(toggle(s))}
            />
            <ChipGroup
              step="3"
              legend="¿Qué necesitas?"
              name="objetivo"
              options={goals.map((g) => ({ value: g.id, label: g.label }))}
              hint="Una o varias"
              multiple
              value={pickedGoals}
              onChange={(id) => setPickedGoals(toggle(id))}
            />
            <div className="grid gap-7 border-t border-dashed border-slate-elev pt-6 sm:grid-cols-2">
              <ChipGroup
                step="+"
                legend="Modalidad (opcional)"
                name="modalidad"
                options={modalities.map((m) => ({ value: m.id, label: m.name }))}
                value={modality}
                onChange={setModality}
              />
              <div>
                <label htmlFor={topicId} className="flex items-center gap-2.5 text-base font-medium">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-cyan-geo font-mono text-[11px] text-cyan-geo">
                    +
                  </span>
                  Tema (opcional)
                </label>
                <input
                  id={topicId}
                  type="text"
                  value={topic}
                  maxLength={80}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Ej. ecuaciones de segundo grado"
                  className="mt-3 w-full rounded-md border border-slate-elev bg-basalt px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-cyan-geo focus:outline-none"
                />
              </div>
            </div>
          </form>

          {/* Vista previa del mensaje */}
          <aside aria-label="Vista previa del mensaje" className="relative flex flex-col border border-slate-elev bg-slate-cad/85 backdrop-blur-sm lg:sticky lg:top-20 lg:self-start">
            <CadCorners />
            <header className="flex items-center justify-between border-b border-slate-elev px-4 py-2.5 font-mono text-xs">
              <span className="tracking-[0.25em] text-ink">MENSAJE</span>
              <span className={missing.length ? 'text-ink-muted' : 'text-sensor'}>
                {missing.length ? `${3 - missing.length}/3` : 'LISTO'}
              </span>
            </header>
            <div className="p-4">
              <p
                aria-live="polite"
                className="whitespace-pre-line rounded-md rounded-tl-none border border-sensor/30 bg-sensor/10 p-4 text-sm leading-relaxed text-ink"
              >
                {message}
              </p>
              {missing.length > 0 && (
                <p className="mt-3 text-xs text-ink-muted">Falta: {missing.join(', ')}. Puedes enviarlo así o completarlo.</p>
              )}
              <a
                href={whatsappLink(message)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-md bg-sensor px-5 py-3 font-medium text-basalt transition-colors hover:bg-cyan-geo"
              >
                <MessageCircle size={18} aria-hidden="true" />
                Enviar por WhatsApp
              </a>
              <button
                type="button"
                onClick={reset}
                className="mt-3 flex w-full items-center justify-center gap-2 text-xs text-ink-muted transition-colors hover:text-cyan-geo"
              >
                <RotateCcw size={13} aria-hidden="true" />
                Empezar de nuevo
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
