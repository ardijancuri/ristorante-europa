import { useLanguage } from './language'

export function Logo({ light }) {
  const { t, link } = useLanguage()
  return <a href={link('/')} aria-label={'Ristorante Europa – ' + t.home} className={'logo' + (light ? ' light' : '')}>
    <img src="/logo.png" alt="Ristorante Europa" width="536" height="420" />
  </a>
}

export function Starburst({ className }) {
  return <svg aria-hidden="true" className={className} viewBox="0 0 32 32" width="20" height="20" fill="currentColor">
    <path d="M16 0c1 11.1 4.9 15 16 16-11.1 1-15 4.9-16 16C15 20.9 11.1 17 0 16 11.1 15 15 11.1 16 0Z"/>
  </svg>
}

export function Label({ children }) {
  return <div className="label"><Fleur/>{children}<Fleur/></div>
}

export function Arrow() {
  return <svg width="30" height="18" viewBox="0 0 30 18" aria-hidden="true" fill="none"
    stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 9h27m-8-7 8 7-8 7"/>
  </svg>
}


export function Fleur() {
  return <svg viewBox="0 0 112 30" fill="none" className="fleur" aria-hidden="true">
    <g stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
      <path d="M110 16C82 0 56 31 40 17C30 8 56 2 62 12C68 24 35 21 26 18C-6 6-1 21 9 17"/>
      <path d="M78 13C62 16 40 33 27 23M84 12C66 12 47 -5 35 7"/>
    </g>
    <path fill="currentColor" d="M111 16C93 9 85 11 65 19Q89 4 111 16M61 15C44 15 14 9 15 5C17 -1 23 13 61 15M56 18Q19 19 15 23C14 27 24 23 25 22Z"/>
  </svg>
}

export function Stamp() {
  const { t } = useLanguage()
  return <svg viewBox="0 0 180 180" className="stamp" aria-hidden="true" fill="currentColor">
    <defs>
      <path id="stamp-top" d="M26 90a64 64 0 1 1 128 0" />
      <path id="stamp-bottom" d="M14 90a76 76 0 0 0 152 0" />
    </defs>
    <g fill="none" stroke="currentColor">
      <circle cx="90" cy="90" r="87" strokeWidth="1.8" />
      <circle cx="90" cy="90" r="83.8" strokeWidth=".8" />
      <circle cx="90" cy="90" r="56.5" strokeWidth="1.25" />
    </g>
    <g className="stamp-letters">
      <text textAnchor="middle" fontSize="15" letterSpacing="2.15" fontWeight="640">
        <textPath href="#stamp-top" startOffset="50%">HERBOLZHEIM</textPath>{' '}
        <textPath href="#stamp-bottom" startOffset="50%" letterSpacing="5">EUROPA</textPath>
      </text>
      <path d="M20 81q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9m140 0q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9"/>
    </g>
    {' '}<g textAnchor="middle" fontFamily="var(--serif)">
      <text x="89" y="78" fontStyle="italic" fontSize="30">{t.since}</text>{' '}
      <text x="89" y="122" fontSize="52" letterSpacing="-1.5">2003</text>
    </g>
  </svg>
}
