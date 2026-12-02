import { useState } from 'react'
import { CurvedMonthLabels, HorizontalMonthLabels } from './components/MonthLabels'
import { Week } from './components/Week'
import { getWeekCount } from './lib/calendar'

export function App() {
  const [now] = useState(() => new Date())
  const year = now.getFullYear()
  // One ray per week plus the weekday-name header at the bottom
  const rayCount = getWeekCount(year) + 1

  return (
    <main className="flex h-dvh w-full items-center justify-center overflow-hidden">
      {/* Zero-size anchor at the centre of the circle; everything is positioned around it. */}
      <div className="relative">
        <div className="absolute top-[calc(var(--inner-d)/-2)] left-[calc(var(--inner-d)/-2)] flex size-(--inner-d) items-center justify-center rounded-full border border-neutral-300">
          <div className="text-[calc(var(--inner-d)*0.21)] font-bold text-neutral-300">{year}</div>
        </div>
        {Array.from({ length: rayCount }, (_, weekNumber) => (
          <Week
            key={weekNumber}
            year={year}
            weekNumber={weekNumber}
            angleDeg={(weekNumber * 360) / rayCount}
            now={now}
          />
        ))}
        <CurvedMonthLabels year={year} rayCount={rayCount} />
        <HorizontalMonthLabels year={year} rayCount={rayCount} />
      </div>
    </main>
  )
}
