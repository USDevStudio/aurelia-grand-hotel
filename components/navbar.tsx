'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  Check,
  ChevronDown,
  Globe,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react'
import { useSite } from '@/components/site-provider'
import { CURRENCIES, LANGUAGES } from '@/lib/site-data'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { key: 'nav.about', href: '#about' },
  { key: 'nav.rooms', href: '#rooms' },
  { key: 'nav.dining', href: '#dining' },
  { key: 'nav.wellness', href: '#wellness' },
  { key: 'nav.beach', href: '#beach' },
  { key: 'nav.gallery', href: '#gallery' },
  { key: 'nav.contact', href: '#contact' },
]

export function Navbar() {
  const { t, theme, toggleTheme, currency, setCurrency, lang, setLang } =
    useSite()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState<'lang' | 'currency' | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
  }, [mobileOpen])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 2.2 }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4"
    >
      <nav
        className={cn(
          'mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 sm:px-6',
          scrolled ? 'glass-strong gold-glow' : 'glass',
        )}
      >
        {/* Brand */}
        <a href="#top" className="flex items-center gap-2">
          <span className="font-serif text-xl leading-none tracking-widest text-gold sm:text-2xl">
            AURELIA
          </span>
          <span className="hidden text-[0.6rem] uppercase tracking-luxe text-muted-foreground sm:block">
            Grand
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.key}>
              <a
                href={link.href}
                className="group relative text-sm font-light text-foreground/80 transition-colors hover:text-gold"
              >
                {t(link.key)}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        {/* Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Language */}
          <div className="relative hidden sm:block">
            <button
              onClick={() =>
                setOpenMenu((m) => (m === 'lang' ? null : 'lang'))
              }
              className="flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs text-foreground/80 transition-colors hover:text-gold"
              aria-label="Select language"
            >
              <Globe className="size-4" />
              <span className="uppercase">{lang}</span>
              <ChevronDown className="size-3" />
            </button>
            <Dropdown open={openMenu === 'lang'}>
              {LANGUAGES.map((l) => (
                <DropdownItem
                  key={l.code}
                  active={lang === l.code}
                  onClick={() => {
                    setLang(l.code)
                    setOpenMenu(null)
                  }}
                >
                  {l.label}
                </DropdownItem>
              ))}
            </Dropdown>
          </div>

          {/* Currency */}
          <div className="relative hidden sm:block">
            <button
              onClick={() =>
                setOpenMenu((m) => (m === 'currency' ? null : 'currency'))
              }
              className="flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs text-foreground/80 transition-colors hover:text-gold"
              aria-label="Select currency"
            >
              <span>{currency.code}</span>
              <ChevronDown className="size-3" />
            </button>
            <Dropdown open={openMenu === 'currency'}>
              {CURRENCIES.map((c) => (
                <DropdownItem
                  key={c.code}
                  active={currency.code === c.code}
                  onClick={() => {
                    setCurrency(c)
                    setOpenMenu(null)
                  }}
                >
                  <span className="w-6 text-gold">{c.symbol}</span>
                  {c.code}
                </DropdownItem>
              ))}
            </Dropdown>
          </div>

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="flex size-9 items-center justify-center rounded-full text-foreground/80 transition-colors hover:bg-secondary hover:text-gold"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {theme === 'dark' ? (
                  <Sun className="size-4" />
                ) : (
                  <Moon className="size-4" />
                )}
              </motion.span>
            </AnimatePresence>
          </button>

          {/* Reserve */}
          <a
            href="#book"
            className="hidden rounded-full bg-gold px-5 py-2 text-xs font-medium uppercase tracking-wider text-[color:var(--primary-foreground)] transition-all hover:gold-glow md:inline-block"
          >
            {t('nav.book')}
          </a>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(true)}
            className="flex size-9 items-center justify-center rounded-full text-foreground lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex flex-col bg-background/95 backdrop-blur-xl lg:hidden"
          >
            <div className="flex items-center justify-between px-6 py-5">
              <span className="font-serif text-xl tracking-widest text-gold">
                AURELIA
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="flex size-10 items-center justify-center rounded-full border border-border"
              >
                <X className="size-5" />
              </button>
            </div>
            <ul className="flex flex-1 flex-col justify-center gap-2 px-8">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.key}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="font-serif text-3xl font-light text-foreground/90 transition-colors hover:text-gold"
                  >
                    {t(link.key)}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="flex flex-col gap-4 px-8 pb-10">
              <div className="flex flex-wrap gap-2">
                {LANGUAGES.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => setLang(l.code)}
                    className={cn(
                      'rounded-full border px-3 py-1 text-xs',
                      lang === l.code
                        ? 'border-gold text-gold'
                        : 'border-border text-muted-foreground',
                    )}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {CURRENCIES.map((c) => (
                  <button
                    key={c.code}
                    onClick={() => setCurrency(c)}
                    className={cn(
                      'rounded-full border px-3 py-1 text-xs',
                      currency.code === c.code
                        ? 'border-gold text-gold'
                        : 'border-border text-muted-foreground',
                    )}
                  >
                    {c.symbol} {c.code}
                  </button>
                ))}
              </div>
              <a
                href="#book"
                onClick={() => setMobileOpen(false)}
                className="rounded-full bg-gold py-3 text-center text-sm font-medium uppercase tracking-wider text-[color:var(--primary-foreground)]"
              >
                {t('nav.book')}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

function Dropdown({
  open,
  children,
}: {
  open: boolean
  children: React.ReactNode
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.ul
          initial={{ opacity: 0, y: 8, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.97 }}
          transition={{ duration: 0.2 }}
          className="glass-strong absolute right-0 top-full mt-2 min-w-36 overflow-hidden rounded-2xl p-1.5"
        >
          {children}
        </motion.ul>
      )}
    </AnimatePresence>
  )
}

function DropdownItem({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <li>
      <button
        onClick={onClick}
        className={cn(
          'flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm transition-colors hover:bg-secondary',
          active ? 'text-gold' : 'text-foreground/80',
        )}
      >
        {children}
        {active && <Check className="ml-auto size-3.5" />}
      </button>
    </li>
  )
}
