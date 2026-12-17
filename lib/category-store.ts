'use client'

import { useSyncExternalStore } from 'react'
import type { CategoryId } from '@/lib/store'

let current: CategoryId = 'all'
const listeners = new Set<() => void>()

export function setCategory(next: CategoryId) {
  current = next
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useCategory() {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => 'all' as CategoryId,
  )
}

export function showCategory(next: CategoryId) {
  setCategory(next)
  document.getElementById('koleksiyon')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
