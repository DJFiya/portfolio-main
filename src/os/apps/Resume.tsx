import { useMediaQuery } from '../../hooks/useMediaQuery'
import { RESUME_PDF, RESUME_PNG } from '../content'

export function ResumeTools() {
  return <a className="btn" style={{ height: 30, fontSize: 13 }} href={RESUME_PDF} target="_blank" rel="noopener">Open PDF</a>
}

// Shows the real PDF. Phones can't render PDFs inside an iframe, so they get an image of the page that opens the PDF.
export default function Resume() {
  const mobile = useMediaQuery('(max-width: 820px)')
  if (mobile) {
    return (
      <div className="cv">
        <a href={RESUME_PDF} target="_blank" rel="noopener">
          <img className="cv-img" src={RESUME_PNG} alt="Daevik Jain résumé" />
        </a>
      </div>
    )
  }
  return <iframe className="cv-pdf" src={`${RESUME_PDF}#view=FitH&toolbar=0&navpanes=0`} title="Daevik Jain résumé" />
}
