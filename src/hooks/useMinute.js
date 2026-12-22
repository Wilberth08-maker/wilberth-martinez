import { useSyncExternalStore } from 'react'

const MINUTE = 60_000
const current = () => Math.floor(Date.now() / MINUTE) * MINUTE
const subscribe = (notify) => {
  const id = setInterval(notify, MINUTE)
  return () => clearInterval(id)
}

// Hora actual (ms, redondeada al minuto) que se actualiza sola. El HTML prerenderizado lleva la hora
// de compilación (__BUILT_AT__): React hidrata con esa misma y enseguida la corrige con la real.
export function useMinute() {
  return useSyncExternalStore(subscribe, current, () => globalThis.__BUILT_AT__ ?? current())
}
