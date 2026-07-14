'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import { useSite } from '@/components/site-provider'
import { BookingForm } from '@/components/booking-form'

export function Hero() {
  const { t } = useSite()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '35%'])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  const title = t('hero.title')

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <motion.div
        style={{ y, scale }}
        className="absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <img
          src="/images/hero.png"
          alt=""
          className="size-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/30 to-background" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" />
      </motion.div>

      {/* Floating decorative elements */}
      <motion.div
        aria-hidden="true"
        className="animate-floaty absolute left-[8%] top-[22%] hidden size-24 rounded-full border border-gold/30 md:block"
      />
      <motion.div
        aria-hidden="true"
        className="animate-floaty absolute right-[10%] top-[30%] hidden size-4 rounded-full bg-gold/60 md:block"
        style={{ animationDelay: '1.5s' }}
      />

      <motion.div
        style={{ opacity }}
        className="relative z-10 flex flex-col items-center px-4 pt-28 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.3 }}
          className="mb-6 flex items-center gap-3"
        >
          <span className="h-px w-10 bg-gold" />
          <span className="text-xs font-medium uppercase tracking-luxe text-gold">
            {t('hero.eyebrow')}
          </span>
          <span className="h-px w-10 bg-gold" />
        </motion.div>

        <h1 className="max-w-5xl text-balance font-serif text-5xl font-light leading-[1.02] sm:text-6xl md:text-7xl lg:text-8xl">
          {title.split(' ').map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{
                duration: 1,
                delay: 2.4 + i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mr-[0.25em] inline-block"
            >
              {word === 'Luxury' ||
              word === 'Luxe' ||
              word === 'Lujo' ||
              word === 'Lusso' ||
              word === 'فخامة' ? (
                <span className="italic text-gold">{word}</span>
              ) : (
                word
              )}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 3 }}
          className="mt-6 max-w-xl text-pretty text-base font-light leading-relaxed text-foreground/80 md:text-lg"
        >
          {t('hero.subtitle')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 3.2 }}
          className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
        >
          <a
            href="#book"
            className="group relative overflow-hidden rounded-full bg-gold px-8 py-3.5 text-sm font-medium uppercase tracking-wider text-[color:var(--primary-foreground)] transition-all hover:gold-glow"
          >
            <span className="relative z-10">{t('hero.book')}</span>
          </a>
          <a
            href="#about"
            className="rounded-full border border-gold/40 px-8 py-3.5 text-sm font-medium uppercase tracking-wider text-foreground transition-all hover:border-gold hover:text-gold"
          >
            {t('hero.explore')}
          </a>
        </motion.div>
      </motion.div>

      {/* Booking form */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 3.4 }}
        className="relative z-10 mt-12 w-full max-w-4xl px-4"
      >
        <BookingForm />
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to explore"
        style={{ opacity }}
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.6 }}
      >
        <span className="text-[0.6rem] uppercase tracking-luxe">
          {t('hero.scroll')}
        </span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="size-5 text-gold" />
        </motion.span>
      </motion.a>
    </section>
  )
}
