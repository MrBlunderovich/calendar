import type { CSSProperties } from 'react'
import {
  DAY_SCALE_FACTOR,
  WEEKDAY_NAMES,
  getDayColor,
  isCurrentDay,
  isCurrentWeek,
  isPastDay,
  type CalendarDay,
} from '../lib/calendar'

export function Day({
  day,
  weekNumber,
  weekAngleDeg,
  now,
}: {
  day: CalendarDay
  weekNumber: number
  weekAngleDeg: number
  now: Date
}) {
  const { date, weekday, isInYear } = day
  const isHeader = weekNumber === 0
  const label = isHeader ? WEEKDAY_NAMES[weekday - 1] : date.getDate()
  // Days of the neighbouring years keep their slot on the ray but are not drawn
  const isHidden = !isHeader && !isInYear
  const sizeFactor = DAY_SCALE_FACTOR ** (weekday - 1)

  let boxShadow = 'none'
  if (isCurrentWeek(date, now)) {
    const hueOffsetDeg = isCurrentDay(date, now) ? -120 : -60
    boxShadow = `0 0 0 calc(var(--week-w) * 0.065) ${getDayColor({ day, weekNumber, now, hueOffsetDeg })}`
  }

  return (
    <div
      className={`flex size-(--day-size) shrink-0 items-center justify-center rounded-full border border-black text-[calc(var(--week-w)*0.3)] font-medium ${isHidden ? 'invisible' : ''}`}
      style={
        {
          '--day-size': `calc(var(--week-w) * ${sizeFactor})`,
          transform: `rotate(-${weekAngleDeg + 180}deg)`,
          backgroundColor: getDayColor({ day, weekNumber, now }),
          boxShadow,
          color: isPastDay(date, now) ? '#444' : undefined,
        } as CSSProperties
      }
    >
      {label}
    </div>
  )
}
