'use client'

import { formatTime } from '../../lib/timer'

const VIEWBOX_SIZE = 320
const CENTER = 160
const RADIUS = 118
const CIRCUMFERENCE = 2 * Math.PI * RADIUS
const TICKS = Array.from({ length: 60 }, (_, index) => index)

function buildTick(index) {
  const isMajor = index % 5 === 0
  const angle = ((index * 6) - 90) * (Math.PI / 180)
  const innerRadius = isMajor ? 136 : 141
  const outerRadius = 146

  return {
    x1: CENTER + Math.cos(angle) * innerRadius,
    y1: CENTER + Math.sin(angle) * innerRadius,
    x2: CENTER + Math.cos(angle) * outerRadius,
    y2: CENTER + Math.sin(angle) * outerRadius,
    isMajor,
  }
}

const TICK_LINES = TICKS.map(buildTick)

export default function TimerDisplay({ time, totalTime, mode, large = false }) {
  const progress = totalTime > 0 ? Math.min(1, Math.max(0, time / totalTime)) : 0
  const dashOffset = CIRCUMFERENCE * (1 - progress)
  const displayTime = formatTime(time)
  const isLongTime = displayTime.length > 5

  const containerSize = large
    ? 'h-[300px] w-[300px] sm:h-[400px] sm:w-[400px]'
    : 'h-[264px] w-[264px] sm:h-[320px] sm:w-[320px] lg:h-[352px] lg:w-[352px]'

  const digitSize = large
    ? (isLongTime ? 'text-[48px] sm:text-[60px]' : 'text-[64px] sm:text-[84px]')
    : (isLongTime ? 'text-[44px] sm:text-[52px]' : 'text-[56px] sm:text-[68px] lg:text-[72px]')

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center ${containerSize}`}
      role="timer"
      aria-label={displayTime}
      data-mode={mode}
    >
      <svg viewBox={`0 0 ${VIEWBOX_SIZE} ${VIEWBOX_SIZE}`} className="h-full w-full" aria-hidden="true">
        <g>
          {TICK_LINES.map((tick, index) => (
            <line
              key={index}
              x1={tick.x1}
              y1={tick.y1}
              x2={tick.x2}
              y2={tick.y2}
              stroke={tick.isMajor ? 'rgba(238, 240, 245, 0.28)' : 'rgba(238, 240, 245, 0.12)'}
              strokeWidth={tick.isMajor ? 1.5 : 1}
              strokeLinecap="round"
            />
          ))}
        </g>

        <circle
          cx={CENTER}
          cy={CENTER}
          r={RADIUS}
          fill="none"
          stroke="rgba(238, 240, 245, 0.08)"
          strokeWidth="6"
        />

        <circle
          cx={CENTER}
          cy={CENTER}
          r={RADIUS}
          fill="none"
          stroke="var(--mode-accent, #7da7d1)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={dashOffset}
          transform={`rotate(-90 ${CENTER} ${CENTER})`}
          className="transition-[stroke-dashoffset] duration-300 ease-linear"
        />
      </svg>

      <span
        className={`absolute font-mono font-medium tabular-nums tracking-tight text-ink ${digitSize}`}
      >
        {displayTime}
      </span>
    </div>
  )
}
