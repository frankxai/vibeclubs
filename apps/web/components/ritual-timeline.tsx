/**
 * The ritual as one timeline, drawn from the page's own five-step `flow`.
 *
 * Two stages carry a mark because the product says they do: the ship checkpoint
 * and the recap card. The marks are keyed to the stage numbers, not to a
 * position, so reordering the flow cannot move them to the wrong stage.
 *
 * aria-hidden: the ordered list beside it prints the same numbers, titles and
 * descriptions, including the ship and recap wording.
 */
export type RitualStage = {
  number: string
  title: string
}

const SHIP = '04'
const RECAP = '05'

export function RitualTimeline({ stages }: { stages: readonly RitualStage[] }) {
  const W = 720
  const H = 74
  const pad = 44
  const left = pad
  const right = W - pad
  const gap = stages.length > 1 ? (right - left) / (stages.length - 1) : 0
  const y = 26
  const last = stages.length - 1

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="ritual-timeline mt-5 hidden w-full md:block"
      role="presentation"
      aria-hidden="true"
      focusable="false"
      data-ritual-timeline={stages.length}
    >
      <path
        d={`M${left} ${y}H${right}`}
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="1"
      />
      {stages.map((stage, i) => {
        const cx = left + i * gap
        const isShip = stage.number === SHIP
        const isRecap = stage.number === RECAP
        const labelAlignment = i === 0 ? 'start' : i === last ? 'end' : 'middle'
        return (
          <g key={stage.number}>
            {isShip ? (
              <>
                <path
                  d={`M${cx - 5} ${y - 18}v13M${cx - 5} ${y - 18}h9l-3 3 3 3h-9`}
                  stroke="currentColor"
                  strokeWidth="1.4"
                  fill="none"
                  className="text-amber-300"
                />
                <text
                  x={cx}
                  y="6"
                  textAnchor="middle"
                  fill="currentColor"
                  fillOpacity="0.72"
                  fontSize="8"
                  fontFamily="ui-monospace, Consolas, monospace"
                  letterSpacing="0.12em"
                >
                  SHIP
                </text>
              </>
            ) : null}
            {isRecap ? (
              <>
                <rect
                  x={cx - 6}
                  y={y - 20}
                  width="12"
                  height="9"
                  rx="1.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  fill="none"
                  className="text-amber-300"
                />
                <text
                  x={cx}
                  y="6"
                  textAnchor="middle"
                  fill="currentColor"
                  fillOpacity="0.72"
                  fontSize="8"
                  fontFamily="ui-monospace, Consolas, monospace"
                  letterSpacing="0.12em"
                >
                  RECAP
                </text>
              </>
            ) : null}
            <circle
              cx={cx}
              cy={y}
              r={isRecap || isShip ? 3.4 : 2.6}
              fill={isRecap || isShip ? 'currentColor' : 'none'}
              stroke="currentColor"
              strokeWidth="1.2"
              strokeOpacity={0.8}
            />
            <text
              x={cx}
              y={H - 20}
              textAnchor={labelAlignment}
              fill="currentColor"
              fillOpacity="0.72"
              fontSize="10"
              fontFamily="ui-monospace, Consolas, monospace"
              letterSpacing="0.12em"
            >
              {stage.number}
            </text>
            <text
              x={cx}
              y={H - 6}
              textAnchor={labelAlignment}
              fill="currentColor"
              fillOpacity="0.9"
              fontSize="12"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
            >
              {stage.title}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
