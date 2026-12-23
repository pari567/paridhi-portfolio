import { useRef, useState } from 'react'
import { site } from '../content/site.js'
import Section from '../components/Section.jsx'
import Button from '../components/Button.jsx'

export default function Contact() {
  const { contact, links, labels } = site
  const [status, setStatus] = useState('')
  const emailRef = useRef(null)

  const selectEmail = () => {
    const range = document.createRange()
    range.selectNodeContents(emailRef.current)
    const selection = window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(links.email)
      setStatus(labels.copied)
    } catch {
      selectEmail()
      setStatus(labels.copyFailed)
    }
  }

  return (
    <Section id="contact" title={site.sections.contact} tone="cocoa" className="contact">
      <p className="contact-text">{contact.text}</p>
      <a ref={emailRef} className="contact-email" href={`mailto:${links.email}`}>
        {links.email}
      </a>
      <p className="contact-details label">
        {contact.details.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </p>
      <p className="ticket">
        <span className="ticket-stub">{contact.ticket.stub}</span>
        <span className="ticket-main">
          <span className="ticket-title">{contact.ticket.title}</span>
          <span className="ticket-detail">{contact.ticket.detail}</span>
        </span>
      </p>
      <div className="btn-row">
        {contact.buttons.map((b) =>
          b.action === 'copyEmail' ? (
            <Button key={b.label} label={b.label} style={b.style} onClick={copyEmail} />
          ) : (
            <Button key={b.label} {...b} />
          ),
        )}
      </div>
      <p className="copy-status" role="status" aria-live="polite">
        {status}
      </p>
      <footer className="footer">{site.footer}</footer>
    </Section>
  )
}
