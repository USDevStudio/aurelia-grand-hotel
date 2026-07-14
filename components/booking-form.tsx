'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { CalendarDays, Loader2, Users, BedDouble, Check } from 'lucide-react'
import { useSite } from '@/components/site-provider'
import { ROOMS } from '@/lib/site-data'

type Status = 'idle' | 'loading' | 'result'

export function BookingForm() {
  const { t, price } = useSite()
  const today = new Date().toISOString().split('T')[0]
  const [checkIn, setCheckIn] = useState(today)
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('2')
  const [roomId, setRoomId] = useState(ROOMS[0].id)
  const [status, setStatus] = useState<Status>('idle')

  const selectedRoom = ROOMS.find((r) => r.id === roomId) ?? ROOMS[0]

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    setTimeout(() => setStatus('result'), 1400)
  }

  return (
    <div className="glass-strong overflow-hidden rounded-3xl p-4 sm:p-6">
      <form
        onSubmit={submit}
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:items-end"
      >
        <Field label={t('book.checkin')} icon={<CalendarDays className="size-4" />}>
          <input
            type="date"
            value={checkIn}
            min={today}
            onChange={(e) => setCheckIn(e.target.value)}
            className="w-full bg-transparent text-sm text-foreground outline-none [color-scheme:dark]"
          />
        </Field>
        <Field label={t('book.checkout')} icon={<CalendarDays className="size-4" />}>
          <input
            type="date"
            value={checkOut}
            min={checkIn || today}
            onChange={(e) => setCheckOut(e.target.value)}
            className="w-full bg-transparent text-sm text-foreground outline-none [color-scheme:dark]"
          />
        </Field>
        <Field label={t('book.guests')} icon={<Users className="size-4" />}>
          <select
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className="w-full cursor-pointer bg-transparent text-sm text-foreground outline-none"
          >
            {['1', '2', '3', '4', '5+'].map((g) => (
              <option key={g} value={g} className="bg-background">
                {g}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Suite" icon={<BedDouble className="size-4" />}>
          <select
            value={roomId}
            onChange={(e) => setRoomId(e.target.value)}
            className="w-full cursor-pointer bg-transparent text-sm text-foreground outline-none"
          >
            {ROOMS.map((r) => (
              <option key={r.id} value={r.id} className="bg-background">
                {r.name}
              </option>
            ))}
          </select>
        </Field>
        <button
          type="submit"
          disabled={status === 'loading'}
          className="flex h-[52px] items-center justify-center gap-2 rounded-xl bg-gold px-6 text-sm font-medium uppercase tracking-wider text-[color:var(--primary-foreground)] transition-all hover:gold-glow disabled:opacity-70"
        >
          {status === 'loading' ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            t('book.availability')
          )}
        </button>
      </form>

      <AnimatePresence>
        {status === 'result' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-4 flex flex-col items-start justify-between gap-3 rounded-2xl border border-gold/25 bg-secondary/40 p-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-full bg-gold/15 text-gold">
                  <Check className="size-4" />
                </span>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {selectedRoom.name} is available
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Only {selectedRoom.available}{' '}
                    {selectedRoom.available === 1 ? 'suite' : 'suites'} left ·{' '}
                    {guests} {Number(guests) === 1 ? 'guest' : 'guests'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="font-serif text-2xl text-gold">
                    {price(selectedRoom.price)}
                  </p>
                  <p className="text-[0.65rem] uppercase tracking-wider text-muted-foreground">
                    per night
                  </p>
                </div>
                <a
                  href="#contact"
                  className="rounded-full border border-gold px-5 py-2 text-xs font-medium uppercase tracking-wider text-gold transition-colors hover:bg-gold hover:text-[color:var(--primary-foreground)]"
                >
                  Reserve
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function Field({
  label,
  icon,
  children,
}: {
  label: string
  icon: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <label className="flex flex-col gap-1.5 rounded-xl border border-border bg-background/30 px-4 py-2.5 text-left transition-colors focus-within:border-gold/60">
      <span className="flex items-center gap-1.5 text-[0.65rem] uppercase tracking-wider text-muted-foreground">
        <span className="text-gold">{icon}</span>
        {label}
      </span>
      {children}
    </label>
  )
}
