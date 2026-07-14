'use client'

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import {
  CURRENCIES,
  TRANSLATIONS,
  type Currency,
} from '@/lib/site-data'

type Theme = 'dark' | 'light'

type SiteContextValue = {
  theme: Theme
  toggleTheme: () => void
  currency: Currency
  setCurrency: (c: Currency) => void
  lang: string
  setLang: (l: string) => void
  t: (key: string) => string
  price: (usd: number) => string
}

const SiteContext = createContext<SiteContextValue | null>(null)

export function SiteProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('dark')
  const [currency, setCurrencyState] = useState<Currency>(CURRENCIES[0])
  const [lang, setLangState] = useState<string>('en')

  // sync theme with the pre-hydration script
  useEffect(() => {
    const stored =
      (typeof window !== 'undefined' &&
        (localStorage.getItem('aurelia-theme') as Theme | null)) ||
      null
    if (stored) setTheme(stored)
    else
      setTheme(
        document.documentElement.classList.contains('dark') ? 'dark' : 'light',
      )

    const c = localStorage.getItem('aurelia-currency')
    if (c) {
      const found = CURRENCIES.find((x) => x.code === c)
      if (found) setCurrencyState(found)
    }
    const l = localStorage.getItem('aurelia-lang')
    if (l && TRANSLATIONS[l]) setLangState(l)
  }, [])

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') root.classList.add('dark')
    else root.classList.remove('dark')
    localStorage.setItem('aurelia-theme', theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang)
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr')
    localStorage.setItem('aurelia-lang', lang)
  }, [lang])

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  const setCurrency = (c: Currency) => {
    setCurrencyState(c)
    localStorage.setItem('aurelia-currency', c.code)
  }

  const setLang = (l: string) => setLangState(l)

  const t = (key: string) =>
    TRANSLATIONS[lang]?.[key] ?? TRANSLATIONS.en[key] ?? key

  const price = (usd: number) => {
    const value = Math.round(usd * currency.rate)
    return `${currency.symbol}${value.toLocaleString('en-US')}`
  }

  return (
    <SiteContext.Provider
      value={{
        theme,
        toggleTheme,
        currency,
        setCurrency,
        lang,
        setLang,
        t,
        price,
      }}
    >
      {children}
    </SiteContext.Provider>
  )
}

export function useSite() {
  const ctx = useContext(SiteContext)
  if (!ctx) throw new Error('useSite must be used within SiteProvider')
  return ctx
}
