import { useState } from 'react'
import { Week } from './components/Week'
import { WEEKS_COUNT } from './lib/calendar'

export function App() {
  const [now] = useState(() => new Date())
  const year = now.getFullYear()

  return (
    <main className="flex h-dvh w-full items-center justify-center">
      {/* Zero-size anchor at the centre of the circle; everything is positioned around it. */}
      <div className="relative">
        <div className="absolute top-[calc(var(--inner-d)/-2)] left-[calc(var(--inner-d)/-2)] flex size-(--inner-d) items-center justify-center rounded-full border border-neutral-300">
          <div className="text-[80px] font-bold text-neutral-300 underline">{year}</div>
        </div>
        {Array.from({ length: WEEKS_COUNT }, (_, weekNumber) => (
          <Week key={weekNumber} year={year} weekNumber={weekNumber} now={now} />
        ))}
      </div>
    </main>
  )
}
