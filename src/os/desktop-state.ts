import { useEffect, useState } from 'react'

export type Point = { x: number; y: number }
export type Note = { id: number; text: string }
export type DesktopState = {
  wall: number
  pos: Record<string, Point>
  notes: Note[]
  trashed: string[]
}

const KEY = 'daevikos'

function load(): DesktopState {
  const fresh: DesktopState = { wall: 0, pos: {}, notes: [], trashed: [] }
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return fresh
    const saved: DesktopState = { ...fresh, ...JSON.parse(raw) }
    // Drop items the desktop no longer has, so the Trash never lists a blank row
    return { ...saved, trashed: saved.trashed.filter(id => ITEMS.some(i => i.id === id)) }
  } catch {
    return fresh
  }
}

// Wallpaper, item positions, sticky notes and the Trash survive reloads
export function useDesktopState() {
  const [state, setState] = useState(load)
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* private mode: keep it in memory */ }
  }, [state])
  return [state, setState] as const
}

export function defaultPos(id: string, W: number, H: number): Point {
  const right = W - 112
  const map: Record<string, [number, number]> = {
    resume: [right, 18], projects: [right, 122], career: [right, 226], games: [right, 330],
    trash: [right, Math.max(434, H - 210)], note: [Math.max(24, W * 0.5 - 115), 24],
  }
  const [x, y] = map[id] ?? [80, 80]
  return { x, y }
}

type ItemDef = { id: string; label: string; app?: string; trashable: boolean }

export const ITEMS: ItemDef[] = [
  { id: 'resume', label: 'Résumé', app: 'resume', trashable: true },
  { id: 'projects', label: 'Projects', app: 'projects', trashable: true },
  { id: 'career', label: 'Career', app: 'career', trashable: true },
  { id: 'games', label: 'Games', app: 'games', trashable: true },
  { id: 'trash', label: 'Trash', app: 'trash', trashable: false },
]
