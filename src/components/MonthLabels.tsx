import { getMonthArcs, polarToXY } from '../lib/calendar'

/*
 * Month names around the rim, in one of two styles depending on the screen shape:
 * horizontal labels where there is room beside the circle, curved ones where there is not.
 * Both use the same units: the circle's outer diameter is 100, so the rim is at radius 50.
 */

const RIM_RADIUS = 50
const LABEL_GAP = 1.5
const FONT_SIZE = 3.2
/** Overlay size in circle units; leaves room for the labels outside the rim. */
const OVERLAY_SIZE = 130

function isOnTopHalf(angleDeg: number) {
  return Math.cos((angleDeg * Math.PI) / 180) > 0
}

/**
 * Narrow and portrait screens: names follow the rim via SVG <textPath>. On the top half the path runs clockwise,
 * so letter tops face outwards; on the bottom half it runs anticlockwise, with letter tops facing
 * the centre, so no name is upside down.
 */
export function CurvedMonthLabels({ year, rayCount }: { year: number; rayCount: number }) {
  const arcs = getMonthArcs(year, rayCount)
  return (
    <svg
      className="pointer-events-none absolute top-[calc(var(--outer-d)*-0.65)] left-[calc(var(--outer-d)*-0.65)] size-[calc(var(--outer-d)*1.3)] overflow-visible wide:hidden"
      viewBox={`${-OVERLAY_SIZE / 2} ${-OVERLAY_SIZE / 2} ${OVERLAY_SIZE} ${OVERLAY_SIZE}`}
      aria-hidden
    >
      {arcs.map(({ name, month, startAngleDeg, endAngleDeg, midAngleDeg }) => {
        const isTop = isOnTopHalf(midAngleDeg)
        // Bottom-half letters hang inwards from the path, so push the path out by their height
        const radius = RIM_RADIUS + LABEL_GAP + (isTop ? 0 : FONT_SIZE * 0.75)
        const start = polarToXY(radius, isTop ? startAngleDeg : endAngleDeg)
        const end = polarToXY(radius, isTop ? endAngleDeg : startAngleDeg)
        const sweepFlag = isTop ? 1 : 0
        const pathId = `month-arc-${month}`
        return (
          <g key={month}>
            <path
              id={pathId}
              d={`M ${start.x} ${start.y} A ${radius} ${radius} 0 0 ${sweepFlag} ${end.x} ${end.y}`}
              fill="none"
            />
            <text
              className="fill-black font-semibold tracking-[0.15em] uppercase"
              fontSize={FONT_SIZE}
            >
              <textPath href={`#${pathId}`} startOffset="50%" textAnchor="middle">
                {name}
              </textPath>
            </text>
          </g>
        )
      })}
    </svg>
  )
}

/**
 * Wide screens: plain horizontal HTML labels. Each one is placed at its month's mid-arc and
 * shifted so that the side of the label facing the circle touches that point.
 */
export function HorizontalMonthLabels({ year, rayCount }: { year: number; rayCount: number }) {
  const arcs = getMonthArcs(year, rayCount)
  return (
    // `contents` keeps the labels positioned relative to the circle's centre anchor
    <div className="hidden wide:contents">
      {arcs.map(({ name, month, midAngleDeg }) => {
        const anchor = polarToXY(RIM_RADIUS + LABEL_GAP, midAngleDeg)
        const unit = polarToXY(1, midAngleDeg)
        return (
          <div
            key={month}
            className="pointer-events-none absolute text-[calc(var(--outer-d)*0.032)] font-semibold tracking-[0.15em] whitespace-nowrap text-black uppercase"
            style={{
              left: `calc(var(--outer-d) * ${anchor.x / 100})`,
              top: `calc(var(--outer-d) * ${anchor.y / 100})`,
              translate: `${(-(1 - unit.x) / 2) * 100}% ${(-(1 - unit.y) / 2) * 100}%`,
            }}
          >
            {name}
          </div>
        )
      })}
    </div>
  )
}
