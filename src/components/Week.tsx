import { getWeekDays } from '../lib/calendar'
import { Day } from './Day'

/** One ray of the circle: 7 days from the rim inwards, then the week number. */
export function Week({
  year,
  weekNumber,
  angleDeg,
  now,
}: {
  year: number
  weekNumber: number
  angleDeg: number
  now: Date
}) {
  return (
    <div
      className="absolute top-[calc(var(--outer-d)/-2)] left-[calc(var(--week-w)/-2)] flex h-(--outer-d) w-(--week-w) flex-col items-center gap-[calc(var(--week-w)*0.1)]"
      style={{ transform: `rotate(${angleDeg + 180}deg)` }}
    >
      {getWeekDays(year, weekNumber).map((day) => (
        <Day
          key={day.weekday}
          day={day}
          weekNumber={weekNumber}
          weekAngleDeg={angleDeg}
          now={now}
        />
      ))}
      <div
        className="text-[calc(var(--week-w)*0.21)] leading-normal text-neutral-300"
        style={{ transform: `rotate(-${angleDeg + 180}deg)` }}
      >
        {weekNumber}
      </div>
    </div>
  )
}
