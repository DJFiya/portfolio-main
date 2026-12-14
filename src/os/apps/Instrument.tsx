import { useEffect, useState } from 'react'
import { useMediaQuery } from '../../hooks/useMediaQuery'

// [css class, text]; an empty text is a blank line
export type Line = [string, string]
type ReportProps = { title: string; lines: Line[]; links?: [string, string][] }

const linkAttrs = (url: string) => url.startsWith('mailto') ? {} : { target: '_blank', rel: 'noopener' }

function Typed({ title, lines, links = [] }: ReportProps) {
  const reduce = useMediaQuery('(prefers-reduced-motion: reduce)')
  const plain = lines.map(([, t]) => t).join('\n')
  const [typed, setTyped] = useState(reduce ? plain.length : 0)
  const done = typed >= plain.length

  useEffect(() => {
    if (done) return
    const t = setInterval(() => setTyped(n => n + 3), 12)
    return () => clearInterval(t)
  }, [done])

  return (
    <div className="scr rep-box">
      <h3>{title}</h3>
      <div className="rep" aria-live="polite">
        {done ? lines.map(([c, t], i) => <div key={i} className={c}>{t || ' '}</div>) : plain.slice(0, typed)}
      </div>
      <div className="rep-links">
        {done && links.map(([l, u]) => <a key={l} href={u} {...linkAttrs(u)}>{l}</a>)}
      </div>
    </div>
  )
}

// A report screen that types itself out again whenever its content changes
export function Report(props: ReportProps) {
  return <Typed key={props.title + JSON.stringify(props.lines)} {...props} />
}
