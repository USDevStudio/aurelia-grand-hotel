'use client'

import { MapPin, Plane, Ship, Clock } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const DETAILS = [
  {
    icon: <MapPin className="size-5" />,
    title: 'Address',
    text: 'Aurelia Bay, Côte Dorée, Riviera Peninsula',
  },
  {
    icon: <Plane className="size-5" />,
    title: 'By Air',
    text: '18 min by private helicopter from International Airport',
  },
  {
    icon: <Ship className="size-5" />,
    title: 'By Sea',
    text: 'Private marina berths for yachts up to 90m',
  },
  {
    icon: <Clock className="size-5" />,
    title: 'Concierge',
    text: 'Available 24 hours · +1 (800) AURELIA',
  },
]

export function Location() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Location"
          title="Where the coast turns to gold"
          description="Hidden along a private stretch of the Riviera Peninsula, yet effortless to reach."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Reveal className="lg:col-span-2">
            <div className="relative overflow-hidden rounded-3xl border border-border">
              <iframe
                title="Aurelia Grand Hotel location map"
                className="h-[420px] w-full grayscale-[35%] contrast-110"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.openstreetmap.org/export/embed.html?bbox=7.20%2C43.65%2C7.35%2C43.75&layer=mapnik&marker=43.70%2C7.27"
              />
              <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-gold/20" />
            </div>
          </Reveal>

          <Reveal delay={1}>
            <div className="flex h-full flex-col justify-center gap-6 rounded-3xl border border-border bg-card p-8">
              {DETAILS.map((d) => (
                <div key={d.title} className="flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-gold/30 text-gold">
                    {d.icon}
                  </span>
                  <div>
                    <p className="text-[0.7rem] uppercase tracking-wider text-muted-foreground">
                      {d.title}
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed">{d.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
