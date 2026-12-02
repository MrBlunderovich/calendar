import { endOfDay, isSameDay, isSameWeek } from 'date-fns'

/** Rays around the circle: week 0 is the weekday-name header, then weeks 1..52. */
export const WEEKS_COUNT = 53
export const WEEK_ANGLE_DEG = 360 / WEEKS_COUNT
/** Each day further from the rim is this much smaller than the previous one. */
export const DAY_SCALE_FACTOR = 0.88
export const WEEKDAY_NAMES = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']

const HEADER_COLOR = 'hsl(350.55deg 49.8% 50%)'

export type CalendarDay = {
  date: Date
  /** 1-based day of the year; ≤ 0 for the days of the previous year that pad week 1. */
  dayOfYear: number
  /** 1 = Monday … 7 = Sunday */
  weekday: number
}

export function getWeekDays(year: number, weekNumber: number): CalendarDay[] {
  // NB: getDay() is 0 for Sunday, so a year starting on Sunday is shifted by a week.
  const janFirstOffset = new Date(year, 0, 1).getDay()
  return WEEKDAY_NAMES.map((_, i) => {
    const weekday = i + 1
    const dayOfYear = (weekNumber - 1) * 7 + weekday - janFirstOffset + 1
    return { date: new Date(year, 0, dayOfYear), dayOfYear, weekday }
  })
}

export function isPastDay(date: Date, now: Date) {
  return endOfDay(date) < now
}

export function isCurrentWeek(date: Date, now: Date) {
  return isSameWeek(now, date, { weekStartsOn: 1 })
}

export function isCurrentDay(date: Date, now: Date) {
  return isSameDay(now, date)
}

/** Hue drifts through the year: −30° per month plus a little per day. */
export function getDayColor({
  date,
  weekNumber,
  now,
  hueOffsetDeg = 0,
}: {
  date: Date
  weekNumber: number
  now: Date
  hueOffsetDeg?: number
}) {
  if (weekNumber === 0) return HEADER_COLOR
  const month = date.getMonth() + 1
  const hueDeg = -month * 30 + date.getDate() * 0.7 + 230 + hueOffsetDeg
  const saturationPct = isPastDay(date, now) ? 20 : 50
  return `hsl(${hueDeg} ${saturationPct}% 50%)`
}
