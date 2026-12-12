import { createContext, useContext, useEffect, useLayoutEffect, useState } from 'react'
import { siteCopy } from './siteCopy'

export const languages = { de: 'Deutsch', en: 'English', it: 'Italiano', fr: 'Français' }
const Language = createContext(null)
const preference = 'europa.language'

function readLanguage() {
  let code = new URLSearchParams(location.search).get('lang')
  if (!code) {
    try {
      code = localStorage.getItem(preference)
    } catch {
      // Language links still work if the browser blocks storage.
    }
  }
  return Object.hasOwn(languages, code) ? code : 'de'
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(readLanguage)

  useLayoutEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  useEffect(() => {
    function restore() { setLang(readLanguage()) }
    window.addEventListener('popstate', restore)
    window.addEventListener('pageshow', restore)
    return () => {
      window.removeEventListener('popstate', restore)
      window.removeEventListener('pageshow', restore)
    }
  }, [])

  function changeLanguage(code) {
    const url = new URL(location.href)
    url.searchParams.set('lang', code)
    history.replaceState(history.state, '', url)
    try {
      localStorage.setItem(preference, code)
    } catch {
      // Keep the language in the URL for the rest of this visit.
    }
    setLang(code)
  }

  function link(path) {
    if (lang === 'de' && !new URLSearchParams(location.search).has('lang')) return path
    const url = new URL(path, location.origin)
    url.searchParams.set('lang', lang)
    return url.pathname + url.search + url.hash
  }

  return <Language.Provider value={{lang, changeLanguage, link, t: siteCopy[lang]}}>{children}</Language.Provider>
}

export function useLanguage() {
  return useContext(Language)
}
