'use client'

import { motion } from 'motion/react'
import { Waves, Flower2 } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const CARDS = [
  {
    id: 'pool',
    image: '/images/pool.png',
    icon: <Waves className="size-5" />,
    title: 'The Infinity Pool',
    text: 'A mirror-edge pool that dissolves into the ocean, glowing gold at dusk. Cabanas, poolside mixology and uninterrupted horizons.',
    tag: 'Rooftop · Heated · 40m',
  },
  {
    id: 'spa',
    image: '/images/spa.png',
    icon: <Flower2 className="size-5" />,
    title: 'The Aurelia Spa',
    text: 'A candlelit temple of wellness with thermal suites, hammams and rituals crafted from rare botanicals and gold-infused oils.',
    tag: 'Hammam · Thermal · Ritual',
  },
]

export function Wellness() {
  return (
    <section id="wellness" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Pool & Spa"
          title="Where stillness becomes indulgence"
          description="Suspended between sky and sea, our wellness sanctuary is designed to melt the world away."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
          {CARDS.map((card, i) => (
            <Reveal key={card.id} delay={i}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                className="group relative h-[440px] overflow-hidden rounded-3xl"
              >
                <img
                  src={card.image || '/placeholder.svg'}
                  alt={card.title}
                  className="size-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-7">
                  <span className="flex size-11 items-center justify-center rounded-full glass text-gold">
                    {card.icon}
                  </span>
                  <span className="text-[0.65rem] uppercase tracking-luxe text-gold">
                    {card.tag}
                  </span>
                  <h3 className="font-serif text-3xl">{card.title}</h3>
                  <p className="max-w-md text-sm leading-relaxed text-foreground/80">
                    {card.text}
                  </p>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
