'use client'

import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { Sun, Wind, Droplets } from 'lucide-react'

export function WeatherWidget() {
  const [time, setTime] = useState('')

  useEffect(() => {
    const update = () =>
      setTime(
        new Date().toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      )
    update()
    const id = setInterval(update, 30_000)
    return () => clearInterval(id)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="glass flex items-center gap-4 rounded-2xl px-5 py-3"
    >
      <div className="flex items-center gap-2">
        <Sun className="size-6 text-gold" />
        <div className="leading-none">
          <p className="font-serif text-2xl">28°</p>
          <p className="text-[0.65rem] uppercase tracking-wider text-muted-foreground">
            Aurelia Bay
          </p>
        </div>
      </div>
      <div className="h-8 w-px bg-border" />
      <div className="flex flex-col gap-1 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <Wind className="size-3.5 text-gold" /> 6 km/h
        </span>
        <span className="flex items-center gap-1.5">
          <Droplets className="size-3.5 text-gold" /> 42%
        </span>
      </div>
      <div className="h-8 w-px bg-border" />
      <div className="leading-none">
        <p className="font-serif text-lg tabular-nums">{time || '--:--'}</p>
        <p className="text-[0.65rem] uppercase tracking-wider text-muted-foreground">
          Local Time
        </p>
      </div>
    </motion.div>
  )
}
