'use client'

import { Camera, Globe, AtSign, Send } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const LINKS = {
  Discover: [
    { label: 'The Hotel', href: '#about' },
    { label: 'Suites', href: '#rooms' },
    { label: 'Dining', href: '#dining' },
    { label: 'Pool & Spa', href: '#wellness' },
  ],
  Experiences: [
    { label: 'Private Beach', href: '#beach' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Reservations', href: '#book' },
    { label: 'Contact', href: '#contact' },
  ],
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-gold/15 bg-card">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          <Reveal className="lg:col-span-1">
            <div className="flex flex-col gap-4">
              <span className="font-serif text-2xl tracking-widest text-gold">
                AURELIA
              </span>
              <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
                An ultra-luxury beachfront sanctuary where every moment is
                composed like a masterpiece.
              </p>
              <div className="mt-2 flex gap-3">
                {[Camera, Globe, AtSign].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    aria-label="Social media"
                    className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-gold hover:text-gold"
                  >
                    <Icon className="size-4" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          {Object.entries(LINKS).map(([title, links]) => (
            <Reveal key={title}>
              <div className="flex flex-col gap-4">
                <h4 className="text-[0.7rem] uppercase tracking-luxe text-muted-foreground">
                  {title}
                </h4>
                <ul className="flex flex-col gap-2.5">
                  {links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className="text-sm text-foreground/80 transition-colors hover:text-gold"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}

          <Reveal>
            <div className="flex flex-col gap-4">
              <h4 className="text-[0.7rem] uppercase tracking-luxe text-muted-foreground">
                Le Journal
              </h4>
              <p className="text-sm text-muted-foreground">
                Receive private offers and stories from Aurelia.
              </p>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="flex items-center gap-2 rounded-full border border-border bg-background/40 py-1.5 pl-4 pr-1.5"
              >
                <input
                  type="email"
                  placeholder="Email address"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gold text-[color:var(--primary-foreground)]"
                >
                  <Send className="size-4" />
                </button>
              </form>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Aurelia Grand Hotel. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-gold">
              Privacy
            </a>
            <a href="#" className="transition-colors hover:text-gold">
              Terms
            </a>
            <a href="#" className="transition-colors hover:text-gold">
              Careers
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
