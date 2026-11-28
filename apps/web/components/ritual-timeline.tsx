/**
 * The ritual as one timeline, drawn from the page's own five-step `flow`.
 *
 * Two stages carry a mark because the product says they do: stage four is the
 * ship checkpoint, stage five is the recap card. Everything else is the line and
 * the stage label the list below already prints.
 *
 * aria-hidden: the ordered list beside it is the text equivalent, with the same
 * numbers, titles and descriptions.
 */
export type RitualStage = {
  number: string;
  title: string;
};

export function RitualTimeline({ stages }: { stages: readonly RitualStage[] }) {
  const W = 720;
  const H = 64;
  const left = 16;
  const right = W - 16;
  const gap = stages.length > 1 ? (right - left) / (stages.length - 1) : 0;
  const y = 22;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="ritual-timeline mt-4 hidden w-full md:block"
      role="presentation"
      aria-hidden="true"
      focusable="false"
      data-ritual-timeline={stages.length}
    >
      <path d={`M${left} ${y}H${right}`} stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" />
      {stages.map((stage, i) => {
        const cx = left + i * gap;
        const isShip = i === stages.length - 2;
        const isRecap = i === stages.length - 1;
        return (
          <g key={stage.number}>
            {isShip ? (
              <path
                d={`M${cx - 5} ${y - 16}v12M${cx - 5} ${y - 16}h9l-3 3 3 3h-9`}
                stroke="currentColor"
                strokeWidth="1.4"
                fill="none"
                className="text-amber-300"
                opacity="0.9"
              />
            ) : null}
            {isRecap ? (
              <rect
                x={cx - 6}
                y={y - 18}
                width="12"
                height="9"
                rx="1.5"
                stroke="currentColor"
                strokeWidth="1.4"
                fill="none"
                className="text-amber-300"
                opacity="0.9"
              />
            ) : null}
            <circle
              cx={cx}
              cy={y}
              r={isRecap || isShip ? 3.4 : 2.6}
              fill={isRecap || isShip ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="1.2"
              strokeOpacity={0.8}
            />
            <text
              x={cx}
              y={H - 14}
              textAnchor="middle"
              fill="currentColor"
              fillOpacity="0.5"
              fontSize="9"
              fontFamily="ui-monospace, Consolas, monospace"
              letterSpacing="0.14em"
            >
              {stage.number}
            </text>
            <text
              x={cx}
              y={H - 2}
              textAnchor="middle"
              fill="currentColor"
              fillOpacity="0.78"
              fontSize="10.5"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
            >
              {stage.title}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
