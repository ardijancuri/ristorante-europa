import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { LanguageProvider, useLanguage } from './language'
import { LanguagePicker, MobileLanguages } from './LanguagePicker'
import { ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, ChevronRight, Menu, Phone, Star, X } from 'lucide-react'
import { Arrow, Label, Logo, Stamp } from './Print'
import { phone, email, instagram, maps, dishes, reviewers } from './details'
import Panels, { panelNames } from './Panels'
import MenuBook from './MenuBook'
import Watercolor from './Watercolor'
import Spaghetti from './Spaghetti'
import './styles.css'

const menuPage = /^\/speisekarte(?:\/index\.html|\/)?$/.test(location.pathname)
const compactHeader = matchMedia('(max-width: 920px)')

function Navigation() {
  const { t, link } = useLanguage()
  return <nav aria-label={t.navigation}>
    {menuPage ? <a href={link('/')}>{t.home}</a> : <a href={link('/speisekarte/')}>{t.menu}</a>}
    <a href={menuPage ? link('/#geschichte') : '#geschichte'}>{t.story}</a>
    <a href={menuPage ? link('/#bewertungen') : '#bewertungen'}>{t.reviews}</a>
    <a href="#kontakt">{t.contact}</a>
  </nav>
}

function MobileNavigation() {
  const { t } = useLanguage()
  const menu = useRef(null)
  const close = useRef(null)

  useEffect(() => {
    const dismiss = () => menu.current.close()
    window.addEventListener('popstate', dismiss)
    return () => window.removeEventListener('popstate', dismiss)
  }, [])

  return <>
    <button className="nav-trigger" aria-haspopup="dialog" aria-controls="mobile-nav"
      aria-label={t.openNav} onClick={() => {
        menu.current.showModal()
        close.current.focus({preventScroll: true})
      }}><Menu/></button>
    <dialog id="mobile-nav" className="mobile-nav" ref={menu} aria-label={t.navigation}
      onClick={e => { if (e.target.closest('a')) menu.current.close() }}>
      <div className="mobile-top">
        <Logo light/>
        <MobileLanguages/>
        <button className="round" aria-label={t.closeNav} ref={close} onClick={() => menu.current.close()}><X/></button>
      </div>
      <Navigation/>
      <div className="mobile-contact">
        <a className="button cream" href="#reservieren">{t.book} <ArrowUpRight size={18}/></a>
        <a href={phone}><Phone size={16}/>07643 4904</a>
      </div>
    </dialog>
  </>
}

function Header() {
  const { t } = useLanguage()
  const [compact, setCompact] = useState(compactHeader.matches)
  useEffect(() => {
    const update = () => setCompact(compactHeader.matches)
    compactHeader.addEventListener('change', update)
    return () => compactHeader.removeEventListener('change', update)
  }, [])

  return <header className="header">
    <Logo />
    {!compact && <Navigation/>}
    <div className="header-actions">
      <LanguagePicker/>
      <a className="button red reserve" href="#reservieren">
        <span>{t.book}</span><span className="book-short">{t.bookShort}</span><ArrowUpRight size={19} strokeWidth={1.6}/>
      </a>
    </div>
    {compact && <MobileNavigation/>}
  </header>
}

function Poster() {
  const { t, link } = useLanguage()
  return <section className="poster" aria-labelledby="hero-title">
    <h1 id="hero-title" aria-label="Ristorante Europa">
      <Label>Ristorante</Label>
      <svg className="masthead" viewBox="0 0 1000 206" fill="currentColor" aria-hidden="true" preserveAspectRatio="none">
        <text x="6" y="192" fontSize="265" textLength="975" lengthAdjust="spacingAndGlyphs">EUROPA</text>
      </svg>
    </h1>
    <div className="waiter">
      <div className="waiter-print">
        <img alt="" fetchPriority="high" src="/cameriere-ink.webp" width="1254" height="1254"
          srcSet="/cameriere-ink-small.webp 760w, /cameriere-ink.webp 1254w" sizes="(max-width: 740px) 75vw, 38vw"/>
        <span className="pasta-origin" aria-hidden="true"/>
      </div>
    </div>
    <div className="invitation">
      <p>{t.hero[0]}<br/><em>{t.hero[1]}</em></p>
      <a className="underlined" href={link('/speisekarte/')}>{t.viewMenu} <Arrow/></a>
    </div>
    <a className="seal" href="#geschichte" aria-label={`Herbolzheim – Europa – ${t.since} 2003 – ${t.story}`}><Stamp/></a>
    <div className="checks" aria-hidden="true" />
  </section>
}

function Story() {
  const { t } = useLanguage()
  return <section className="story" id="geschichte">
    <div className="story-art">
      <Watercolor alt={t.terrace}/>
      <a href={maps} target="_blank" rel="noreferrer">Am Marktplatz 1–3, Herbolzheim <ArrowUpRight size={18}/></a>
    </div>
    <div className="story-text reveal">
      <Label>{t.story}</Label>
      <h2>{t.storyTitle[0]} <em>{t.storyTitle[1]}</em></h2>
      {t.storyParagraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      <a className="underlined" href="#events">{t.enquire} <Arrow/></a>
    </div>
  </section>
}

function Kitchen() {
  const { t, link } = useLanguage()
  const [active, setActive] = useState(0)
  const photoSizes = '(max-width: 740px) min(65vw, 360px, 34svh), (max-width: 1100px) 34vw, 31vw'

  return <section id="kueche" className="kitchen" aria-labelledby="kitchen-title">
    <img className="landing-dish" alt="" src="/spaghetti.webp" width="960" height="480" loading="lazy"/>
    <div className="kitchen-copy">
      <div className="kitchen-heading">
        <Label>{t.favourites}</Label>
        <h2 id="kitchen-title">{t.kitchen[0]} <em>{t.kitchen[1]}</em></h2>
      </div>
      <div className="dish-list" role="group" aria-label={t.chooseDish}>
        {dishes.map(({name, file}, i) => <div key={name} className={'dish' + (active === i ? ' selected' : '')}>
          <button type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
            <span aria-hidden="true">0{i + 1}</span>{name}<ChevronRight aria-hidden="true"/>
          </button>
          <div className="dish-caption" aria-hidden={i !== active}><p>{t.descriptions[file]}</p></div>
        </div>)}
      </div>
      <a className="underlined" href={link('/speisekarte/')}>{t.fullMenu} <Arrow/></a>
    </div>
    <div className="photographs">
      <button type="button" aria-label={t.nextDish + ' ' + dishes[active].name} onClick={() => setActive((active + 1) % dishes.length)}>
        {dishes.map(({name, file}, i) => <picture key={file}>
          <source type="image/avif" sizes={photoSizes} srcSet={`/kitchen/${file}-small.avif 776w, /kitchen/${file}.avif 1122w`}/>
          <img src={`/kitchen/${file}.webp`} alt={name} loading="lazy" width="1122" height="1402"
            sizes={photoSizes} srcSet={`/kitchen/${file}-small.webp 776w, /kitchen/${file}.webp 1122w`}
            data-layer={(i - active + dishes.length) % dishes.length} aria-hidden={i !== active}/>
        </picture>)}
      </button>
    </div>
  </section>
}

function Reviews() {
  const { t } = useLanguage()
  const [current, setCurrent] = useState(0)
  const name = reviewers[current]
  const turn = step => setCurrent(i => (i + step + reviewers.length) % reviewers.length)
  const origin = useRef(0)

  return <section className="reviews" id="bewertungen" aria-label={t.reviews}
    onTouchStart={e => {origin.current = e.touches[0].clientX}}
    onTouchEnd={e => {
      const delta = origin.current - e.changedTouches[0].clientX
      if (Math.abs(delta) > 70) turn(Math.sign(delta))
    }}>
    <Label>{t.reviewTitle}</Label>
    <a className="stars" href={maps} target="_blank" rel="noreferrer" aria-label={t.rating}>
      {Array.from({length: 5}, (_, i) => <Star size={23} key={i} fill="currentColor" strokeWidth={1}/>)}
    </a>
    <div aria-live="polite" aria-atomic="true" className="quote-area">
      <figure key={name}>
        <blockquote>{t.quotes[current]}</blockquote>
        <figcaption>{name} · {t.reviewSource}</figcaption>
      </figure>
    </div>
    <div className="review-nav">
      <button className="round" aria-label={t.previousReview} onClick={() => turn(-1)}><ArrowLeft/></button>
      <span>0{current + 1}<i/>0{reviewers.length}</span>
      <button className="round" aria-label={t.nextReview} onClick={() => turn(1)}><ArrowRight/></button>
    </div>
  </section>
}

function Footer() {
  const { t } = useLanguage()
  return <footer id="kontakt">
    <div className="visit">
      <div className="reveal">
        <Label>Ristorante Europa</Label>
        <h2>{t.farewell[0]} <em>{t.farewell[1]}</em></h2>
        <a className="button cream" href="#reservieren">{t.book} <Arrow/></a>
      </div>
      <div className="visit-info">
        <div>
          <h3>{t.hours}</h3>
          <p>{t.daily}<br/>{t.lunch}<br/>{t.dinner}</p>
        </div>
        <div>
          <h3>{t.location}</h3>
          <p>Am Marktplatz 1–3<br/>79336 Herbolzheim</p>
          <a href={maps} target="_blank" rel="noreferrer">{t.directions} <ArrowUpRight/></a>
          <details>
            <summary>{t.parking}</summary>
            <p>{t.travel}</p>
          </details>
        </div>
        <div>
          <h3>{t.pickup}</h3>
          <a href={phone}>07643 4904</a>
          <a href={'mailto:' + email}>{email}</a>
          <a href={instagram} target="_blank" rel="noreferrer">Instagram <ArrowUpRight/></a>
        </div>
        <div>
          <h3>{t.events}</h3>
          <p>{t.guests}</p>
          <a href="#events">{t.enquire} <ArrowUpRight/></a>
        </div>
      </div>
    </div>
    <div className="legal">
      <Logo light />
      <p>© {new Date().getFullYear()} Ristorante Europa</p>
      <a href="#impressum">{t.legal}</a>
      <a href="#datenschutz">{t.privacy}</a>
      <a href="#start" className="round" aria-label={t.top}><ArrowUp/></a>
    </div>
  </footer>
}

function App() {
  const { t } = useLanguage()
  useLayoutEffect(() => {
    document.title = menuPage ? t.menuTitle : t.homeTitle
    document.querySelector('meta[name="description"]').content = menuPage ? t.menuDescription : t.homeDescription
  }, [t])
  const [hash, setHash] = useState(() => location.hash.slice(1))
  useLayoutEffect(() => {
    // Cross-page fragments may be resolved before React has mounted their targets.
    const section = document.getElementById(location.hash.slice(1))
    if (!section || window.scrollY !== 0) return
    section.scrollIntoView({behavior: 'instant'})
    // The browser's scroll anchor can shift as the display face loads.
    document.fonts.ready.then(() => {
      if (location.hash === '#' + section.id && Math.abs(section.getBoundingClientRect().top) < 140) {
        section.scrollIntoView({behavior: 'instant'})
      }
    })
  }, [])
  useEffect(() => {
    const onChange = () => setHash(location.hash.slice(1))
    // Preserve the underlying scroll position when closing a stack of dialogs.
    function openPanel(event) {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      const link = event.target.closest('a[href^="#"]')
      const page = link?.hash.slice(1)
      if (!panelNames.includes(page)) return
      event.preventDefault()
      history.pushState({depth: (history.state?.depth || 0) + 1}, '', link.hash)
      setHash(page)
    }
    document.addEventListener('click', openPanel)
    window.addEventListener('popstate', onChange)
    window.addEventListener('hashchange', onChange)
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('shown')
          observer.unobserve(entry.target)
        }
      }
    }, {rootMargin: '0px 0px -6%'})
    document.querySelectorAll('.reveal').forEach(element => observer.observe(element))
    return () => {
      observer.disconnect()
      document.removeEventListener('click', openPanel)
      window.removeEventListener('popstate', onChange)
      window.removeEventListener('hashchange', onChange)
    }
  }, [])

  function close() {
    if (history.state?.depth) {
      history.go(-history.state.depth)
      return
    }
    history.replaceState(null, '', location.pathname + location.search)
    setHash('')
  }

  return <>
    <div id="start"/>
    <Header/>
    <main className={menuPage ? undefined : 'home'}>
      {menuPage ? <MenuBook/> : <>
        <Poster/>
        <Story/>
        <Kitchen/>
        <Reviews/>
        <Spaghetti/>
      </>}
    </main>
    <Footer/>
    {panelNames.includes(hash) && <Panels page={hash} close={close} />}
  </>
}

// Continue to accept links from the previous site on hosts with an SPA fallback.
const legacyRoutes = {

  '/events': 'events',
  '/impressum': 'impressum',
  '/datenschutzerkl%C3%A4rug': 'datenschutz',
  '/datenschutzerkl%C3%A4rung': 'datenschutz',
}
const oldRoute = legacyRoutes[location.pathname.replace(/\/$/, '')]
if (oldRoute) history.replaceState(null, '', '/' + location.search + '#' + oldRoute)

if (location.pathname === '/speisekarte') {
  location.replace('/speisekarte/' + location.search + location.hash)
} else if (!menuPage && location.hash === '#speisekarte') {
  location.replace('/speisekarte/' + location.search)
} else {
  createRoot(document.getElementById('root')).render(<LanguageProvider><App/></LanguageProvider>)
}
