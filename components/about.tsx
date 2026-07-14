'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { Reveal } from '@/components/reveal'
import { Counter } from '@/components/counter'
import { WeatherWidget } from '@/components/weather-widget'

const STATS = [
  { to: 5, suffix: '★', label: 'Forbes Five-Star' },
  { to: 148, suffix: '', label: 'Private Suites' },
  { to: 3, suffix: '', label: 'Michelin Stars' },
  { to: 24, suffix: '/7', label: 'Butler Service' },
]

export function About() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <section id="about" className="bg-grain relative overflow-hidden py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
        {/* Image */}
        <div ref={ref} className="relative order-2 lg:order-1">
          <div className="relative overflow-hidden rounded-3xl">
            <motion.img
              style={{ y }}
              src="/images/about.png"
              alt="The grand lobby of Aurelia Grand Hotel"
              className="h-[440px] w-full scale-110 object-cover md:h-[560px]"
            />
          </div>
          <Reveal className="absolute -bottom-8 left-4 sm:left-8">
            <WeatherWidget />
          </Reveal>
          <div className="animate-floaty absolute -right-4 -top-4 hidden size-20 rounded-full border border-gold/30 md:block" />
        </div>

        {/* Copy */}
        <div className="order-1 flex flex-col gap-6 lg:order-2">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <span className="text-xs font-medium uppercase tracking-luxe text-gold">
                The Aurelia Story
              </span>
            </div>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="text-balance font-serif text-4xl font-light leading-tight sm:text-5xl md:text-6xl">
              A sanctuary composed like a{' '}
              <span className="italic text-gold">masterpiece</span>
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground">
              Perched where the golden coastline meets an endless navy horizon,
              Aurelia Grand is more than a hotel — it is a private world of
              cinematic beauty. Every arch, every glow of light, every whisper
              of the sea has been orchestrated to move you.
            </p>
          </Reveal>
          <Reveal delay={3}>
            <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground">
              Here, discretion is an art form and indulgence is effortless. From
              our Michelin-starred kitchens to our private beach, Aurelia
              redefines what five stars can mean.
            </p>
          </Reveal>

          <Reveal delay={4}>
            <div className="mt-4 grid grid-cols-2 gap-6 border-t border-border pt-8 sm:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.label} className="flex flex-col gap-1">
                  <span className="font-serif text-3xl text-gold md:text-4xl">
                    <Counter to={s.to} suffix={s.suffix} />
                  </span>
                  <span className="text-[0.7rem] uppercase tracking-wider text-muted-foreground">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
