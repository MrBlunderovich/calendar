import { WEEK_ANGLE_DEG, getWeekDays } from '../lib/calendar'
import { Day } from './Day'

/** One ray of the circle: 7 days from the rim inwards, then the week number. */
export function Week({ year, weekNumber, now }: { year: number; weekNumber: number; now: Date }) {
  const angleDeg = weekNumber * WEEK_ANGLE_DEG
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
        className="text-[10px] leading-normal text-neutral-300"
        style={{ transform: `rotate(-${angleDeg + 180}deg)` }}
      >
        {weekNumber}
      </div>
    </div>
  )
}
