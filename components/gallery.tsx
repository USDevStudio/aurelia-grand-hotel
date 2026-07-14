'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { cn } from '@/lib/utils'

const IMAGES = [
  { src: '/images/gallery-1.png', label: 'The Grand Facade' },
  { src: '/images/pool.png', label: 'Infinity Pool' },
  { src: '/images/gallery-2.png', label: 'Marble Bath' },
  { src: '/images/restaurant.png', label: 'Lumière' },
  { src: '/images/gallery-3.png', label: 'The Gold Bar' },
  { src: '/images/beach.png', label: 'Private Beach' },
]

export function Gallery() {
  const [active, setActive] = useState<number | null>(null)

  const close = () => setActive(null)
  const next = () =>
    setActive((a) => (a === null ? null : (a + 1) % IMAGES.length))
  const prev = () =>
    setActive((a) =>
      a === null ? null : (a - 1 + IMAGES.length) % IMAGES.length,
    )

  return (
    <section id="gallery" className="bg-grain relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Gallery"
          title="A world worth wandering"
          description="Step into the frame. Explore the moments and spaces that define the Aurelia experience."
        />

        <div className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {IMAGES.map((img, i) => (
            <Reveal
              key={img.src}
              delay={i % 4}
              className={cn(
                i === 0 && 'col-span-2 row-span-2',
                i === 3 && 'md:col-span-2',
              )}
            >
              <button
                onClick={() => setActive(i)}
                className="group relative block size-full overflow-hidden rounded-2xl"
              >
                <img
                  src={img.src || '/placeholder.svg'}
                  alt={img.label}
                  className={cn(
                    'w-full object-cover transition-transform duration-700 group-hover:scale-110',
                    i === 0 ? 'h-full min-h-72' : 'h-44 md:h-56',
                  )}
                />
                <div className="absolute inset-0 bg-background/0 transition-colors duration-500 group-hover:bg-background/30" />
                <span className="absolute bottom-3 left-3 translate-y-2 text-sm font-light text-foreground opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  {img.label}
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-background/90 p-4 backdrop-blur-lg"
          >
            <button
              onClick={close}
              aria-label="Close gallery"
              className="absolute right-5 top-5 flex size-11 items-center justify-center rounded-full glass text-foreground"
            >
              <X className="size-5" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                prev()
              }}
              aria-label="Previous image"
              className="absolute left-4 flex size-11 items-center justify-center rounded-full glass text-foreground sm:left-8"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                next()
              }}
              aria-label="Next image"
              className="absolute right-4 flex size-11 items-center justify-center rounded-full glass text-foreground sm:right-8"
            >
              <ChevronRight className="size-5" />
            </button>

            <motion.figure
              key={active}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[85vh] max-w-4xl flex-col items-center gap-4"
            >
              <img
                src={IMAGES[active].src || '/placeholder.svg'}
                alt={IMAGES[active].label}
                className="max-h-[75vh] w-auto rounded-2xl object-contain"
              />
              <figcaption className="text-sm uppercase tracking-luxe text-gold">
                {IMAGES[active].label}
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
