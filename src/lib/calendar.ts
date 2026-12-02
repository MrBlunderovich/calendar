import { endOfDay, getDaysInYear, isSameDay, isSameWeek } from 'date-fns'

/** Each day further from the rim is this much smaller than the previous one. */
export const DAY_SCALE_FACTOR = 0.88
export const WEEKDAY_NAMES = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']

const HEADER_COLOR = 'hsl(350.55deg 49.8% 50%)'

export type CalendarDay = {
  date: Date
  /** 1 = Monday … 7 = Sunday */
  weekday: number
  /** False for the neighbouring years' days that pad the first and last weeks. */
  isInYear: boolean
}

/** How many Mondays-to-Sundays of the year come before Jan 1 (0 when it is a Monday). */
function getJanFirstOffset(year: number) {
  return (new Date(year, 0, 1).getDay() + 6) % 7
}

/** Weeks (Monday to Sunday) that contain at least one day of the year: 53 or 54. */
export function getWeekCount(year: number) {
  return Math.ceil((getJanFirstOffset(year) + getDaysInYear(new Date(year, 0, 1))) / 7)
}

/** Days of the given week, 1-based; week 0 is the weekday-name header. */
export function getWeekDays(year: number, weekNumber: number): CalendarDay[] {
  const janFirstOffset = getJanFirstOffset(year)
  return WEEKDAY_NAMES.map((_, i) => {
    const weekday = i + 1
    const date = new Date(year, 0, (weekNumber - 1) * 7 + weekday - janFirstOffset)
    return { date, weekday, isInYear: date.getFullYear() === year }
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
  day,
  weekNumber,
  now,
  hueOffsetDeg = 0,
}: {
  day: CalendarDay
  weekNumber: number
  now: Date
  hueOffsetDeg?: number
}) {
  if (weekNumber === 0) return HEADER_COLOR
  const month = day.date.getMonth() + 1
  const hueDeg = -month * 30 + day.date.getDate() * 0.7 + 230 + hueOffsetDeg
  const saturationPct = isPastDay(day.date, now) ? 20 : 50
  return `hsl(${hueDeg} ${saturationPct}% 50%)`
}
