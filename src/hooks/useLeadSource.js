import { useSyncExternalStore } from 'react'
import { useSearchParams } from 'react-router-dom'
import { leadSource } from '../utils/whatsapp.js'

const noop = () => () => {}

// Origen de la visita ('flyer' | 'web'). El HTML prerenderizado siempre lleva 'web'; al hidratar,
// React usa ese mismo valor y enseguida lo corrige con el ?utm_source real de la URL.
export function useLeadSource() {
  const [params] = useSearchParams()
  return useSyncExternalStore(noop, () => leadSource(params), () => 'web')
}
