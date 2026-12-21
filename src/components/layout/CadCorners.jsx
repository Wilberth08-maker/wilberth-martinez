// Marcas de esquina tipo cota CAD. El padre debe ser `relative`.
const base = 'pointer-events-none absolute h-3 w-3 border-cyan-geo'

export default function CadCorners({ className = '' }) {
  return (
    <>
      <span aria-hidden="true" className={`${base} -left-px -top-px border-l-2 border-t-2 ${className}`} />
      <span aria-hidden="true" className={`${base} -right-px -top-px border-r-2 border-t-2 ${className}`} />
      <span aria-hidden="true" className={`${base} -bottom-px -left-px border-b-2 border-l-2 ${className}`} />
      <span aria-hidden="true" className={`${base} -bottom-px -right-px border-b-2 border-r-2 ${className}`} />
    </>
  )
}
