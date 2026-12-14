import { useState } from 'react'
import { PROJECTS } from '../content'
import { ObjectIcon } from '../objects'
import type { AppProps } from '../os-context'
import './folio.css'

// What the terminal and links like #compass pass to open a project
export type LaunchArg = { id: string }

export default function Projects({ arg, argKey }: AppProps) {
  const [sel, setSel] = useState(PROJECTS[0].id)
  const [seenArg, setSeenArg] = useState<number | null>(null)

  // Reopened from the terminal or a link: select that project
  if (arg !== undefined && argKey !== seenArg) {
    setSeenArg(argKey)
    const id = (arg as LaunchArg | undefined)?.id
    if (PROJECTS.some(x => x.id === id)) setSel(id!)
  }

  const p = PROJECTS.find(x => x.id === sel) ?? PROJECTS[0]
  return (
    <div className="folio">
      <div className="gallery">
        <p className="gallery-count">{PROJECTS.length} projects · {PROJECTS.filter(x => x.award === 'Winner').length} hackathon wins</p>
        <div className="proj-grid">
          {PROJECTS.map(x => (
            <button key={x.id} type="button" className="proj" aria-pressed={x.id === sel} onClick={() => setSel(x.id)}>
              <span className="proj-art"><ObjectIcon id={x.id} size={104} /></span>
              <b>{x.name}</b>
              <span>{[x.award, x.event].filter(Boolean).join(' · ')}</span>
            </button>
          ))}
        </div>
      </div>
      <article className="preview" aria-live="polite">
        <span className="proj-art"><ObjectIcon id={p.id} size={132} /></span>
        <h3>{p.name}</h3>
        <p className="preview-award">
          {p.award && <><mark className={p.award === 'Winner' ? 'won' : ''}>{p.award}</mark> · </>}{p.event}
        </p>
        {p.prize && <p className="preview-prize">Prize: {p.prize}</p>}
        <p className="preview-line">{p.line}</p>
        <h4>How it works</h4>
        <ul>{p.points.map(x => <li key={x}>{x}</li>)}</ul>
        <h4>Built with</h4>
        <p className="preview-stack">{p.stack.join(', ')}</p>
        <div className="preview-links">
          {p.links.map(([l, u]) => <a key={l} href={u} target="_blank" rel="noopener">{l} ↗</a>)}
        </div>
      </article>
    </div>
  )
}
