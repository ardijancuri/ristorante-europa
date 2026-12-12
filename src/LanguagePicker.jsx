import { useEffect, useId, useRef, useState } from 'react'
import { Check, ChevronDown, Globe2 } from 'lucide-react'
import { languages, useLanguage } from './language'

function Choices({compact, onSelect}) {
  const {lang, changeLanguage} = useLanguage()
  return Object.entries(languages).map(([code, name]) =>
    <button type="button" key={code} lang={code} aria-pressed={code === lang}
      aria-label={compact ? code.toUpperCase() + ' – ' + name : undefined}
      onClick={() => { changeLanguage(code); onSelect?.() }}>
      {compact ? code.toUpperCase() : name}
      {!compact && code === lang && <Check size={16} aria-hidden="true"/>}
    </button>
  )
}

export function MobileLanguages() {
  const {t} = useLanguage()
  return <div className="mobile-languages" role="group" aria-label={t.language}><Choices compact/></div>
}

export function LanguagePicker() {
  const {lang, t} = useLanguage()
  const [open, setOpen] = useState(false)
  const picker = useRef(null)
  const trigger = useRef(null)
  const id = useId()

  useEffect(() => {
    if (!open) return
    const outside = e => { if (!picker.current.contains(e.target)) setOpen(false) }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [open])

  function close() {
    setOpen(false)
    trigger.current.focus({preventScroll: true})
  }

  function keys(event) {
    if (event.key === 'Escape' && open) {
      event.preventDefault()
      close()
    }
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return
    event.preventDefault()
    if (!open) {
      setOpen(true)
      requestAnimationFrame(() => picker.current?.querySelector('[aria-pressed=true]')?.focus())
      return
    }
    const choices = [...picker.current.querySelectorAll('[aria-pressed]')]
    const step = event.key === 'ArrowUp' ? -1 : 1
    const next = (choices.indexOf(event.target) + step + choices.length) % choices.length
    const index = event.key === 'Home' ? 0 : event.key === 'End' ? choices.length - 1 : next
    choices[index].focus()
  }

  return <div className="language" ref={picker} onKeyDown={keys}>
    <button type="button" className="language-trigger" ref={trigger}
      aria-expanded={open} aria-controls={open ? id : undefined}
      aria-label={lang.toUpperCase() + ' – ' + t.language} title={t.language}
      onClick={() => setOpen(!open)}>
      <Globe2 size={17} strokeWidth={1.55}/>{lang.toUpperCase()}<ChevronDown size={14}/>
    </button>
    {open && <div id={id} className="language-list" role="group" aria-label={t.language}>
      <Choices onSelect={close}/>
    </div>}
  </div>
}
