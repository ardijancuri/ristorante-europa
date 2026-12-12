import { useId, useLayoutEffect, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'

export default function CategoryPicker({ copy, category, searching, onSelect }) {
  const { categories } = copy
  const [open, setOpen] = useState(false)
  const trigger = useRef(null)
  const options = useRef(null)
  const id = useId()
  const selected = searching ? -1 : category

  useLayoutEffect(() => {
    if (!open) return
    const button = trigger.current
    const list = options.current
    function position() {
      if (!button.offsetWidth) return setOpen(false)
      const { top, bottom } = button.getBoundingClientRect()
      const above = top - 16
      const below = window.innerHeight - bottom - 16
      const flip = below < list.scrollHeight && above > below
      list.dataset.above = String(flip)
      list.style.setProperty('--available-height', (flip ? above : below) + 'px')
    }
    function outside(event) {
      if (!button.contains(event.target) && !list.contains(event.target)) setOpen(false)
    }
    position()
    list.children[Math.max(0, selected)].focus()
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    window.addEventListener('resize', position)
    window.addEventListener('scroll', position)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      window.removeEventListener('resize', position)
      window.removeEventListener('scroll', position)
    }
  }, [open, selected])

  function close() {
    setOpen(false)
    trigger.current.focus({ preventScroll: true })
  }

  function handleKey(event) {
    const { key, target } = event
    if (open && (key === 'Escape' || key === 'Tab')) {
      if (key === 'Escape') event.preventDefault()
      close()
      return
    }
    if (!['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(key)) return
    event.preventDefault()
    if (!open) return setOpen(true)
    const buttons = Array.from(options.current.children)
    const index = buttons.indexOf(target)
    const step = key === 'ArrowUp' ? -1 : 1
    const next = (index + step + buttons.length) % buttons.length
    buttons[key === 'Home' ? 0 : key === 'End' ? buttons.length - 1 : next].focus()
  }

  return <div className="choose-category" onKeyDown={handleKey}>
    <button type="button" ref={trigger} className="category-trigger"
      aria-label={searching ? undefined : categories[category] + ', ' + copy.choose}
      aria-expanded={open} aria-controls={open ? id : undefined} onClick={() => setOpen(!open)}>
      {categories[selected] ?? copy.choose} <ChevronDown size={18} aria-hidden="true"/>
    </button>
    {open && <div className="category-options" ref={options} id={id} role="group" aria-label={copy.category}>
      {categories.map((name, index) => <button key={name} type="button" className="category-option"
        aria-pressed={selected === index} onClick={() => { close(); onSelect(index) }}>
        <span aria-hidden="true">0{index + 1}</span>{name}
        {selected === index && <Check size={18} aria-hidden="true"/>}
      </button>)}
    </div>}
  </div>
}
