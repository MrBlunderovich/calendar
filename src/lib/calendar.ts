import { endOfDay, getDaysInYear, isSameDay, isSameWeek } from 'date-fns'

/** Each day further from the rim is this much smaller than the previous one. */
export const DAY_SCALE_FACTOR = 0.88
export const WEEKDAY_NAMES = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']
export const MONTH_NAMES = [
  'Январь',
  'Февраль',
  'Март',
  'Апрель',
  'Май',
  'Июнь',
  'Июль',
  'Август',
  'Сентябрь',
  'Октябрь',
  'Ноябрь',
  'Декабрь',
]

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

/** Week (ray) number of a date of the year. */
function getWeekNumber(year: number, date: Date) {
  const dayIndex = Math.round((date.getTime() - new Date(year, 0, 1).getTime()) / 86_400_000)
  return Math.floor((getJanFirstOffset(year) + dayIndex) / 7) + 1
}

/**
 * Screen angle of a ray, clockwise from 12 o'clock. Week 0 points straight down and the year
 * runs clockwise from there. Fractional week numbers give angles between rays.
 */
export function getRayScreenAngleDeg(weekNumber: number, rayCount: number) {
  return (weekNumber * 360) / rayCount + 180
}

/** Point at `radius` along a screen angle, with y pointing down as on screen. */
export function polarToXY(radius: number, screenAngleDeg: number) {
  const rad = (screenAngleDeg * Math.PI) / 180
  return { x: radius * Math.sin(rad), y: -radius * Math.cos(rad) }
}

/** Angular extent of each month around the circle, from its first week's ray to its last's. */
export function getMonthArcs(year: number, rayCount: number) {
  return MONTH_NAMES.map((name, month) => {
    const firstWeek = getWeekNumber(year, new Date(year, month, 1))
    const lastWeek = getWeekNumber(year, new Date(year, month + 1, 0))
    return {
      name,
      month,
      // Half a ray of padding on both sides so the arc covers the rays' full width
      startAngleDeg: getRayScreenAngleDeg(firstWeek - 0.5, rayCount),
      endAngleDeg: getRayScreenAngleDeg(lastWeek + 0.5, rayCount),
      midAngleDeg: getRayScreenAngleDeg((firstWeek + lastWeek) / 2, rayCount),
    }
  })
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
