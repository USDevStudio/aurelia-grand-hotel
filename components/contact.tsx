'use client'

import { useState } from 'react'
import { motion } from 'motion/react'
import { Check, Mail, Phone, Send } from 'lucide-react'
import { Reveal } from '@/components/reveal'

export function Contact() {
  const [sent, setSent] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <span id="book" className="absolute -top-24" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-6">
        <div className="overflow-hidden rounded-[2rem] border border-gold/25 bg-card">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left copy */}
            <div className="flex flex-col justify-between gap-10 p-8 md:p-12">
              <div className="flex flex-col gap-6">
                <Reveal>
                  <div className="flex items-center gap-3">
                    <span className="h-px w-8 bg-gold" />
                    <span className="text-xs font-medium uppercase tracking-luxe text-gold">
                      Reservations
                    </span>
                  </div>
                </Reveal>
                <Reveal delay={1}>
                  <h2 className="text-balance font-serif text-4xl font-light leading-tight md:text-5xl">
                    Begin your{' '}
                    <span className="italic text-gold">Aurelia</span> story
                  </h2>
                </Reveal>
                <Reveal delay={2}>
                  <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
                    Share your dates and desires. Our reservations atelier will
                    craft a stay composed entirely around you.
                  </p>
                </Reveal>
              </div>

              <Reveal delay={3}>
                <div className="flex flex-col gap-4">
                  <a
                    href="tel:+18002873542"
                    className="flex items-center gap-3 text-sm transition-colors hover:text-gold"
                  >
                    <span className="flex size-10 items-center justify-center rounded-full border border-gold/30 text-gold">
                      <Phone className="size-4" />
                    </span>
                    +1 (800) AURELIA
                  </a>
                  <a
                    href="mailto:stay@aureliagrand.com"
                    className="flex items-center gap-3 text-sm transition-colors hover:text-gold"
                  >
                    <span className="flex size-10 items-center justify-center rounded-full border border-gold/30 text-gold">
                      <Mail className="size-4" />
                    </span>
                    stay@aureliagrand.com
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Right form */}
            <div className="border-t border-gold/15 bg-secondary/30 p-8 md:p-12 lg:border-l lg:border-t-0">
              <form onSubmit={submit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Input label="First Name" name="first" />
                  <Input label="Last Name" name="last" />
                </div>
                <Input label="Email" name="email" type="email" />
                <Input label="Phone" name="phone" type="tel" />
                <div className="flex flex-col gap-1.5">
                  <label className="text-[0.7rem] uppercase tracking-wider text-muted-foreground">
                    Message
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about your perfect stay..."
                    className="resize-none rounded-xl border border-border bg-background/40 px-4 py-3 text-sm outline-none transition-colors focus:border-gold/60"
                  />
                </div>
                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.98 }}
                  className="mt-2 flex items-center justify-center gap-2 rounded-full bg-gold py-3.5 text-sm font-medium uppercase tracking-wider text-[color:var(--primary-foreground)] transition-all hover:gold-glow"
                >
                  {sent ? (
                    <>
                      <Check className="size-4" /> Request Received
                    </>
                  ) : (
                    <>
                      Send Request <Send className="size-4" />
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Input({
  label,
  name,
  type = 'text',
}: {
  label: string
  name: string
  type?: string
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={name}
        className="text-[0.7rem] uppercase tracking-wider text-muted-foreground"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        className="rounded-xl border border-border bg-background/40 px-4 py-3 text-sm outline-none transition-colors focus:border-gold/60"
      />
    </div>
  )
}
