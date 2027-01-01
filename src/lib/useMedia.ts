import { useSyncExternalStore } from 'react'
import { media } from '../mural/geometry'

export const useMedia = (query: string) =>
  useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia?.(query)
      mq?.addEventListener('change', onChange)
      return () => mq?.removeEventListener('change', onChange)
    },
    () => media(query),
  )
