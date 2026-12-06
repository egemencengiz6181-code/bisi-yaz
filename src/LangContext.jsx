import { createContext, useContext } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { translations } from './i18n'
import { splitPath, localizePath } from './seo'

const LangContext = createContext(null)

/* The URL decides the language: /bahcesehir is English, /tr/bahcesehir is Turkish. */
export function LangProvider({ children }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { lang, path } = splitPath(pathname)

  const setLang = (next) => {
    if (next !== lang) navigate(localizePath(path, next), { state: { keepScroll: true } })
  }
  const to = (target) => localizePath(target, lang)

  return (
    <LangContext.Provider value={{ lang, setLang, t: translations[lang], path, to }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  return useContext(LangContext)
}
