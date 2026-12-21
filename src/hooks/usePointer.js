import { useEffect, useRef } from 'react'
import { subscribePointer } from '../utils/pointerStore.js'

// Llama a `onFrame(state)` como máximo una vez por frame cuando cambia el
// puntero o el scroll. Pensado para escribir al DOM por ref.
export function usePointer(onFrame, enabled = true) {
  const cb = useRef(onFrame)
  useEffect(() => {
    cb.current = onFrame
  })
  useEffect(() => {
    if (!enabled) return
    return subscribePointer((s) => cb.current(s))
  }, [enabled])
}
