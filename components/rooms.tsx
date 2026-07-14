'use client'

import { motion } from 'motion/react'
import { ArrowUpRight, Maximize, Users } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { useSite } from '@/components/site-provider'
import { ROOMS } from '@/lib/site-data'

export function Rooms() {
  const { price } = useSite()

  return (
    <section id="rooms" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Rooms & Suites"
          title="Suites that feel like private worlds"
          description="Each residence is a composition of light, space and sea — dressed in gold, marble and the softest linens."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ROOMS.map((room, i) => (
            <Reveal key={room.id} delay={i}>
              <motion.article
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card"
              >
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={room.image || '/placeholder.svg'}
                    alt={room.name}
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                  <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-background/70 px-3 py-1 text-[0.7rem] font-medium text-gold backdrop-blur-md">
                    <span className="size-1.5 animate-pulse rounded-full bg-gold" />
                    {room.available} left
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-2xl">{room.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {room.tagline}
                  </p>

                  <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Maximize className="size-3.5 text-gold" /> {room.size}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Users className="size-3.5 text-gold" /> {room.guests}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {room.features.map((f) => (
                      <span
                        key={f}
                        className="rounded-full border border-border px-2.5 py-1 text-[0.7rem] text-muted-foreground"
                      >
                        {f}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-end justify-between pt-6">
                    <div>
                      <p className="font-serif text-2xl text-gold">
                        {price(room.price)}
                      </p>
                      <p className="text-[0.65rem] uppercase tracking-wider text-muted-foreground">
                        per night
                      </p>
                    </div>
                    <a
                      href="#book"
                      className="flex items-center gap-1 rounded-full border border-gold/40 px-4 py-2 text-xs font-medium uppercase tracking-wider text-gold transition-all hover:bg-gold hover:text-[color:var(--primary-foreground)]"
                    >
                      Reserve <ArrowUpRight className="size-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
