'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Quote, Star } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { REVIEWS } from '@/lib/site-data'
import { cn } from '@/lib/utils'

export function Reviews() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(
      () => setIndex((i) => (i + 1) % REVIEWS.length),
      6000,
    )
    return () => clearInterval(id)
  }, [])

  const review = REVIEWS[index]

  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading eyebrow="Guest Reviews" title="Whispered praise" />

        <div className="relative mt-14 flex min-h-64 flex-col items-center text-center">
          <Quote className="size-10 text-gold/40" />
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
              className="mt-6 flex flex-col items-center"
            >
              <p className="max-w-2xl text-balance font-serif text-2xl font-light italic leading-relaxed md:text-3xl">
                “{review.quote}”
              </p>
              <div className="mt-8 flex gap-1 text-gold">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-sm font-medium uppercase tracking-wider">
                {review.name}
              </p>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">
                {review.origin}
              </p>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {REVIEWS.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Show review ${i + 1}`}
              className={cn(
                'h-1.5 rounded-full transition-all duration-500',
                i === index ? 'w-8 bg-gold' : 'w-1.5 bg-border',
              )}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
