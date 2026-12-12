import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUp, ArrowUpRight, Check, Copy, Mail, Phone, X } from 'lucide-react'
import { email, phone } from './details'
import { useLanguage } from './language'
import { panelCopy } from './panelCopy'
import { Label } from './Print'
import './panels.css'

export const panelNames = ['reservieren', 'events', 'impressum', 'datenschutz']

function usePanelCopy() {
  const { lang } = useLanguage()
  return panelCopy[lang]
}

function CopyText({value, children}) {
  const copy = usePanelCopy()
  const [result, setResult] = useState('')
  const timer = useRef(null)
  useLayoutEffect(() => () => clearTimeout(timer.current), [])
  async function copyValue() {
    try {
      await navigator.clipboard.writeText(value)
      setResult('copied')
    } catch {
      setResult('copyManually')
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setResult(''), 2400)
  }
  return <button type="button" className="text-link" onClick={copyValue} aria-live="polite">
    {result === 'copied' ? <Check size={17}/> : <Copy size={16}/>}{copy[result] || children}
  </button>
}

function Reservations() {
  const { booking } = usePanelCopy()
  return <div className="reservation">
    <Label>Ristorante Europa</Label>
    <h2 id="panel-title">{booking.title[0]} <em>{booking.title[1]}</em></h2>
    <p>{booking.info}</p>
    <a className="button red" href={phone}><Phone size={20}/>07643 4904</a>
    <CopyText value="+49 7643 4904">{booking.copyNumber}</CopyText>
    <div className="hours">
      <h3>{booking.daily}</h3>
      <p>{booking.hours}</p>
      <p>Am Marktplatz 1–3, 79336 Herbolzheim</p>
    </div>
    <a className="text-link" href="#events">{booking.events} <ArrowUpRight size={18}/></a>
  </div>
}

function EventInquiry() {
  const { event } = usePanelCopy()
  const [draft, setDraft] = useState(null)
  const form = useRef(null)

  function prepare(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    const subject = data.event + ' ' + event.venue
    const body = [event.greeting, '', event.enquiry, '',
      event.occasion + ': ' + data.event, event.sender + ': ' + data.name.trim(),
      event.email + ': ' + data.email, '', data.message.trim()].join('\r\n')
    setDraft({body, url: 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)})
  }

  function validateField({target}) {
    target.setCustomValidity('')
    if (!target.validity.valid || !target.value.trim()) {
      target.setCustomValidity(event.errors[target.name])
    }
  }

  useLayoutEffect(() => {
    form.current.closest('dialog').scrollTop = 0
    if (draft) form.current.parentNode.querySelector('.draft a').focus({preventScroll: true})
  }, [draft])
  return <div className="inquiry">
    <Label>{event.label}</Label>
    <h2 id="panel-title">{draft ? event.preview : event.title}</h2>
    <form ref={form} hidden={!!draft} onSubmit={prepare} onInput={validateField} onInvalid={validateField}>
      <p>{event.intro}</p>
      <label>{event.name}<input name="name" autoComplete="name" pattern=".*\S.*" maxLength={100} required /></label>
      <label>{event.email}<input type="email" name="email" autoComplete="email" required maxLength={150}/></label>
      <label>{event.occasion}<select name="event" defaultValue="" required>
        <option value="" disabled>{event.choose}</option>
        {event.types.map(type => <option key={type}>{type}</option>)}
      </select></label>
      <label>{event.message}<textarea name="message" rows={3} maxLength={650} required placeholder={event.placeholder}/></label>
      <button className="button green" type="submit">{event.prepare} <ArrowRight size={19}/></button>
      <small>{event.next}</small>
    </form>
    {draft && <div className="draft">
      <p>{event.send} <strong>{email}</strong>. {event.instructions}</p>
      <p className="letter">{draft.body}</p>
      <a href={draft.url} className="button red"><Mail size={18}/>{event.openMail}</a>
      <div>
        <button type="button" className="text-link" onClick={() => setDraft(null)}>{event.edit}</button>
        <CopyText value={draft.body}>{event.copy}</CopyText>
      </div>
    </div>}
  </div>
}

function Legal({privacy}) {
  const { legal } = usePanelCopy()
  return <article className="notice">
    <h2 id="panel-title">{privacy ? legal.privacy : legal.imprint}</h2>
    <h3>{privacy ? legal.controller : 'Ristorante Europa'}</h3>
    <p>Jahi Emeri<br/>Am Marktplatz 1–3<br/>79336 Herbolzheim</p>
    <p><a href={phone}>+49 7643 4904</a><br/><a href={'mailto:' + email}>{email}</a></p>
    {privacy ? <>
      <h3>{legal.visit}</h3>
      <p>{legal.server}</p>
      <p>{legal.services}</p>
      <p>{legal.language}</p>
      <h3>{legal.bookings}</h3>
      <p>{legal.enquiries}</p>
      <p>{legal.retention}</p>
      <h3>{legal.rights}</h3>
      <p>{legal.exercise}</p>
    </> : <>
      <h3>{legal.identifier}</h3>
      <p>DE367348785-00001</p>
      <h3>{legal.disputes}</h3>
      <p>{legal.participation}</p>
      <p>{legal.source} <a href="https://www.e-recht24.de/impressum-generator.html" target="_blank" rel="noreferrer">eRecht24</a></p>
    </>}
  </article>
}

export default function Panels({page, close}) {
  const copy = usePanelCopy()
  const dialog = useRef(null)
  const [scrolled, setScrolled] = useState(false)
  useLayoutEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => element.close()
  }, [])
  useLayoutEffect(() => {
    dialog.current.scrollTop = 0
    dialog.current.querySelector('.close').focus({preventScroll: true})
  }, [page])

  return <dialog className={'panel ' + page} ref={dialog} aria-labelledby="panel-title"
    onCancel={e => { e.preventDefault(); close() }}
    onScroll={e => setScrolled(e.currentTarget.scrollTop > 60)}
    onClick={e => { if (e.target === dialog.current) close() }}>
    <div className="panel-inner">
      <div className={'panel-top' + (scrolled ? ' scrolled' : '')}>
        {scrolled && <button className="to-top text-link" onClick={() => {
          dialog.current.scrollTop = 0
          dialog.current.querySelector('.close').focus({preventScroll: true})
        }}><ArrowUp size={16}/>{copy.top}</button>}
        <button aria-label={copy.close} className="close round" onClick={close}><X/></button>
      </div>
      {page === 'reservieren' ? <Reservations/> :
        page === 'events' ? <EventInquiry/> : <Legal privacy={page === 'datenschutz'}/>}
    </div>
  </dialog>
}
