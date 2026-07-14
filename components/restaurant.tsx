'use client'

import { motion } from 'motion/react'
import { Star, UtensilsCrossed, Wine } from 'lucide-react'
import { Reveal } from '@/components/reveal'

export function Restaurant() {
  return (
    <section id="dining" className="relative overflow-hidden py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-6">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <span className="text-xs font-medium uppercase tracking-luxe text-gold">
                Michelin Dining
              </span>
            </div>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="text-balance font-serif text-4xl font-light leading-tight sm:text-5xl md:text-6xl">
              A three-star{' '}
              <span className="italic text-gold">culinary theatre</span>
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground">
              At <span className="text-foreground">Lumière</span>, our
              three-Michelin-starred restaurant, every plate is a narrative.
              Chef Aurèle Marchetti conducts a seasonal tasting menu of rare
              ingredients, theatrical presentation and impossibly precise
              flavour — served beneath a canopy of candlelight and stars.
            </p>
          </Reveal>

          <Reveal delay={3}>
            <div className="flex flex-col gap-4 pt-2">
              {[
                {
                  icon: <Star className="size-5" />,
                  title: 'Three Michelin Stars',
                  text: 'Awarded five years consecutively.',
                },
                {
                  icon: <Wine className="size-5" />,
                  title: '12,000 Bottle Cellar',
                  text: 'Curated by our master sommelier.',
                },
                {
                  icon: <UtensilsCrossed className="size-5" />,
                  title: "Chef's Table",
                  text: 'An intimate eight-seat kitchen experience.',
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <span className="mt-0.5 flex size-11 shrink-0 items-center justify-center rounded-full border border-gold/30 text-gold">
                    {item.icon}
                  </span>
                  <div>
                    <p className="font-medium">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={4}>
            <a
              href="#contact"
              className="mt-4 w-fit rounded-full bg-gold px-7 py-3 text-sm font-medium uppercase tracking-wider text-[color:var(--primary-foreground)] transition-all hover:gold-glow"
            >
              Reserve a Table
            </a>
          </Reveal>
        </div>

        <Reveal delay={2}>
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 150, damping: 20 }}
            className="relative overflow-hidden rounded-3xl"
          >
            <img
              src="/images/restaurant.png"
              alt="Michelin-starred plated dish at Lumière"
              className="h-[520px] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
            <div className="glass absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl px-5 py-4">
              <div>
                <p className="font-serif text-xl">Lumière</p>
                <p className="text-xs text-muted-foreground">
                  Contemporary Haute Cuisine
                </p>
              </div>
              <div className="flex gap-0.5 text-gold">
                {Array.from({ length: 3 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </div>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  )
}
