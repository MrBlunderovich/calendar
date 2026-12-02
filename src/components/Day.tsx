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
  day: { date, dayOfYear, weekday },
  weekNumber,
  weekAngleDeg,
  now,
}: {
  day: CalendarDay
  weekNumber: number
  weekAngleDeg: number
  now: Date
}) {
  const isHeader = weekNumber === 0
  const label = isHeader ? WEEKDAY_NAMES[weekday - 1] : dayOfYear > 0 ? date.getDate() : null
  const sizeFactor = DAY_SCALE_FACTOR ** (weekday - 1)

  let boxShadow = 'none'
  if (isCurrentWeek(date, now)) {
    const hueOffsetDeg = isCurrentDay(date, now) ? -120 : -60
    boxShadow = `0 0 0 3px ${getDayColor({ date, weekNumber, now, hueOffsetDeg })}`
  }

  return (
    <div
      className="flex size-(--day-size) shrink-0 items-center justify-center rounded-full border border-black text-[calc(var(--week-w)*0.3)] font-medium"
      style={
        {
          '--day-size': `calc(var(--week-w) * ${sizeFactor})`,
          transform: `rotate(-${weekAngleDeg + 180}deg)`,
          backgroundColor: getDayColor({ date, weekNumber, now }),
          boxShadow,
          color: isPastDay(date, now) ? '#444' : undefined,
        } as CSSProperties
      }
    >
      {label}
    </div>
  )
}
