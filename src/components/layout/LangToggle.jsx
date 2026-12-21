import { useLanguage } from '../../hooks/useLanguage.js'
import { LANGS } from '../../context/language.js'

export default function LangToggle() {
  const { lang, setLang, t } = useLanguage()

  return (
    <div
      role="group"
      aria-label={t.hud.langGroup}
      className="flex items-center rounded border border-slate-elev bg-slate-cad/70 p-0.5 font-mono text-[11px]"
    >
      {LANGS.map((code, i) => (
        <span key={code} className="flex items-center">
          {i > 0 && <span aria-hidden="true" className="px-0.5 text-slate-elev">|</span>}
          <button
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={lang === code}
            lang={code}
            className={`rounded-sm px-2 py-1 tracking-widest transition-colors ${
              lang === code
                ? 'bg-steel font-bold text-basalt'
                : 'text-ink-muted hover:text-cyan-geo'
            }`}
          >
            {code.toUpperCase()}
          </button>
        </span>
      ))}
    </div>
  )
}
