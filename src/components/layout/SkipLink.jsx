// "Saltar al contenido": primer elemento enfocable de cada página; visible solo con el teclado.
export default function SkipLink({ label = 'Saltar al contenido', target = 'contenido' }) {
  return (
    <a
      href={`#${target}`}
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-cyan-geo focus:px-4 focus:py-2.5 focus:font-semibold focus:text-basalt"
    >
      {label}
    </a>
  )
}
