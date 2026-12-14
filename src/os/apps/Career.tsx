import { useState } from 'react'
import { ROLES } from '../content'
import './folio.css'

const GROUPS = [['Work', ROLES.filter(r => r.kind !== 'Degree')], ['Education', ROLES.filter(r => r.kind === 'Degree')]] as const

const Pin = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></svg>
const Cal = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>
const Bag = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></svg>

export default function Career() {
  const [sel, setSel] = useState(ROLES[0].id)
  const r = ROLES.find(x => x.id === sel) ?? ROLES[0]
  return (
    <div className="folio">
      <nav className="folio-side" aria-label="Roles">
        {GROUPS.map(([label, roles]) => (
          <div key={label} className="folio-group">
            <h3>{label}</h3>
            {roles.map(x => (
              <button key={x.id} type="button" className="folio-item" aria-pressed={x.id === sel} onClick={() => setSel(x.id)}>
                <b>{x.org}</b><span>{x.role}</span>
              </button>
            ))}
          </div>
        ))}
      </nav>
      <article className="folio-main">
        <h3>{r.role}</h3>
        <p className="folio-org">{r.org}</p>
        <dl className="folio-meta">
          <div><dt><Pin />Location</dt><dd>{r.place}</dd></div>
          <div><dt><Cal />Dates</dt><dd>{r.when}</dd></div>
          <div><dt><Bag />Type</dt><dd>{r.kind}</dd></div>
        </dl>
        <h4>{r.kind === 'Degree' ? 'Highlights' : 'What I did'}</h4>
        <ul>{r.points.map(p => <li key={p}>{p}</li>)}</ul>
      </article>
    </div>
  )
}
