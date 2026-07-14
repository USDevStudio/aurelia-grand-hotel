'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { Reveal } from '@/components/reveal'

export function Beach() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['-15%', '15%'])

  return (
    <section
      id="beach"
      ref={ref}
      className="relative flex min-h-[90vh] items-center justify-center overflow-hidden"
    >
      <motion.div style={{ y }} className="absolute inset-0 -z-10 scale-125">
        <img
          src="/images/beach.png"
          alt="Aurelia private beach at golden hour"
          className="size-full object-cover"
        />
        <div className="absolute inset-0 bg-background/55" />
      </motion.div>

      <div className="mx-auto max-w-3xl px-6 text-center">
        <Reveal>
          <div className="mx-auto flex w-fit items-center gap-3">
            <span className="h-px w-8 bg-gold" />
            <span className="text-xs font-medium uppercase tracking-luxe text-gold">
              Private Beach
            </span>
            <span className="h-px w-8 bg-gold" />
          </div>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="mt-6 text-balance font-serif text-4xl font-light leading-tight sm:text-6xl md:text-7xl">
            Your own stretch of{' '}
            <span className="italic text-gold">golden shore</span>
          </h2>
        </Reveal>
        <Reveal delay={2}>
          <p className="mx-auto mt-6 max-w-xl text-pretty leading-relaxed text-foreground/80">
            A secluded expanse of powder-soft sand reserved solely for our
            guests. Sink into a draped cabana, sip champagne as the sun melts
            into the sea, and dine barefoot beneath the stars at a private,
            candlelit table set just for you.
          </p>
        </Reveal>
        <Reveal delay={3}>
          <a
            href="#book"
            className="mt-9 inline-block rounded-full border border-gold/50 bg-background/30 px-8 py-3.5 text-sm font-medium uppercase tracking-wider text-foreground backdrop-blur-md transition-all hover:border-gold hover:text-gold"
          >
            Reserve a Beach Experience
          </a>
        </Reveal>
      </div>
    </section>
  )
}
