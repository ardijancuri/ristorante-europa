import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { Phone, Search, X } from 'lucide-react'
import CategoryPicker from './CategoryPicker'
import { phone } from './details'
import { Arrow } from './Print'
import { useLanguage } from './language'
import { menuCopy } from './menuCopy'
import { getMenu } from './menuData'
import './menu.css'

const slugs = ['vorspeisen','pasta','pizza','hauptgerichte','getraenke','wein']
// Use the original section identifiers to keep the same grouping in every language.
const original = getMenu('de').menu
function categoryFor({page, title}) {
  if (page === 1 || (page === 2 && title.startsWith('Insalata'))) return 0
  if (page <= 4) return 1
  if (page === 5) return 2
  if (page === 6) return 3
  return page < 9 ? 4 : 5
}
function normalize(text) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/ß/g, 'ss').replace(/œ/g, 'oe').replace(/[’‘]/g, "'")
}

function searchSection(section, index, terms, copy) {
  const source = original[index]
  const group = categoryFor(source)
  const tags = [
    group === 1 && !source.title.startsWith('Risotto') && copy.tags.pasta,
    group === 3 && (source.title.startsWith('Vom') ? copy.tags.meat : copy.tags.fish),
    group === 4 && copy.categories[group],
    /bier/i.test(source.title) && copy.tags.beer,
    group === 5 && !source.title.startsWith('Sekt') && copy.tags.wine,
  ].filter(Boolean)
  const headings = normalize([section.title, ...tags].join(' ')).split(/\s+/)
  const items = section.items.filter(item => {
    const dish = normalize([item.name, item.description].join(' '))
    return terms.every(term => /^\d+$/.test(term)
      ? item.number === term
      : headings.some(word => word.startsWith(term)) || dish.includes(term))
  })
  return { ...section, items }
}

function MenuSection({ section, additives, onRequest }) {
  return <section className="menu-section">
    <h2>{section.title}</h2>
    {section.note && <p>{section.note}</p>}
    <ul>
      {section.items.map((item, i) =>
        <li key={item.number || i}>
          {item.number && <span className="item-number">{item.number}</span>}
          <div className="item-details">
            <div className="item-line">
              <div>
                <strong>{item.name}</strong>
                {item.additives && <sup title={item.additives.split(',').map(n => additives[n]).join(', ')}>{item.additives}</sup>}
              </div>
              <span className="leader" />
              <span className="item-price">{item.price || onRequest}</span>
            </div>
            {item.description && <p>{item.description}</p>}
          </div>
        </li>
      )}
    </ul>
  </section>
}

function Legend({ copy, additives }) {
  return <details className="legend">
    <summary>{copy.legend}</summary>
    <div>{Object.entries(additives).map(([key, value]) => <p key={key}><b>{key}</b> {value}</p>)}</div>
    <p>{copy.allergens}</p>
  </details>
}

function categoryFromUrl() {
  const param = new URLSearchParams(location.search).get('karte')
  return Math.max(0, slugs.indexOf(param))
}

export default function MenuBook() {
  const { lang, link } = useLanguage()
  const copy = menuCopy[lang]
  const { categories, title } = copy
  const { menu, additives } = getMenu(lang)
  const [category, setCategory] = useState(categoryFromUrl)
  const [query, setQuery] = useState('')
  const [showSearch, setShowSearch] = useState(false)
  const searchToggle = useRef(null)
  const top = useRef(null)
  const search = useRef(null)
  const normalized = normalize(query.trim())
  const searching = Boolean(normalized)

  useEffect(() => {
    function restoreCategory() {
      const next = categoryFromUrl()
      if (next !== category) {
        setCategory(next)
        setQuery('')
        setShowSearch(false)
      }
    }
    window.addEventListener('popstate', restoreCategory)
    return () => window.removeEventListener('popstate', restoreCategory)
  }, [category])

  function viewResults() {
    // Preserve the header if it is still visible while selecting a course.
    if (top.current.getBoundingClientRect().top < 0) {
      top.current.scrollIntoView({block: 'start', behavior: 'instant'})
    }
  }

  function switchCategory(index) {
    if (category !== index) {
      const params = new URLSearchParams(location.search)
      params.set('karte', slugs[index])
      history.pushState(null, '', link(location.pathname + '?' + params))
    }
    setCategory(index)
    setQuery('')
    setShowSearch(false)
    viewResults()
  }

  function openSearch() {
    // Keep focus in the tap event so mobile browsers can open the keyboard.
    flushSync(() => setShowSearch(true))
    viewResults()
    search.current.focus({preventScroll: true})
  }

  function resetSearch() {
    flushSync(() => {
      setQuery('')
      setShowSearch(false)
    })
    viewResults()
    const target = searchToggle.current.offsetWidth ? searchToggle : search
    target.current.focus({preventScroll: true})
  }

  const terms = normalized.split(/\s+/)
  const categoryMatch = searching ? categories.findIndex(name => normalize(name) === normalized) : category
  const sections = categoryMatch >= 0
    ? menu.filter((_, index) => categoryFor(original[index]) === categoryMatch)
    : menu.map((section, index) => searchSection(section, index, terms, copy)).filter(section => section.items.length)

  return <article className="menu-book">
    <div className="menu-cover">
      <h1 aria-label={title.join('')}>{title[0]}<em>{title[1]}</em></h1>
      <a className="order" href={phone}>
        <span>{copy.takeaway}</span>
        <strong><Phone size={17} strokeWidth={1.6}/>07643 4904</strong>
      </a>
      <img alt="" src="/service-ink.webp" width="1983" height="793" fetchPriority="high"/>
    </div>
    <div className="menu-spread" ref={top}>
      <aside className="index" aria-label={copy.index} data-search={showSearch || !!query}>
        <CategoryPicker copy={copy} category={category} searching={searching} onSelect={switchCategory}/>
        <button className="open-search" ref={searchToggle} aria-label={copy.openSearch} onClick={openSearch}><Search size={21} strokeWidth={1.6}/></button>
        <div className="search">
          <Search size={19} strokeWidth={1.5}/>
          <input type="search" value={query} ref={search} aria-label={copy.search}
            placeholder={copy.placeholder} onChange={e => { setQuery(e.target.value); viewResults() }}
            onKeyDown={e => {
              if (e.key === 'Escape') { e.preventDefault(); resetSearch() }
              if (e.key === 'Enter') e.currentTarget.blur()
            }}/>
          <button aria-label={query ? copy.clear : copy.closeSearch} onClick={resetSearch}><X size={20}/></button>
        </div>
        <div className="categories" role="group" aria-label={copy.category}>
          {categories.map((name, i) => <button key={name} aria-pressed={!searching && i === category}
            onClick={() => switchCategory(i)}><span>0{i + 1}</span>{name}<Arrow/></button>)}
        </div>
      </aside>
      <div className="courses">
        <div className="menu-content" key={category}>
          {searching && <div className="search-result" role="status">
            {sections.length ? copy.results(sections.reduce((total, section) => total + section.items.length, 0)) :
              <>{copy.noResults(query.trim())} <button className="text-link" onClick={resetSearch}>{copy.reset}</button></>}
          </div>}
          {sections.map(s => <MenuSection section={s} key={s.title} additives={additives} onRequest={copy.onRequest}/>)}
        </div>
        <Legend copy={copy} additives={additives}/>
        {!searching && <button className="underlined next-course" onClick={() => {
          const next = (category + 1) % categories.length
          flushSync(() => switchCategory(next))
          const button = top.current.querySelectorAll('.categories button')[next]
          const control = button.offsetWidth ? button : top.current.querySelector('.category-trigger')
          control.focus({preventScroll:true})
        }}>{categories[(category + 1) % categories.length]} <Arrow/></button>}
      </div>
    </div>
  </article>
}
