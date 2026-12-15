import type { Clock } from '../../types/clock'
import { createSegmentPath } from '../../utils/clockGeometry'

interface ProgressClockProps {
  clock: Clock
  size?: number
  onProgressChange?: (progress: number) => void
}

export default function ProgressClock({
  clock,
  size = 200,
  onProgressChange,
}: ProgressClockProps) {
  const center = 100
  const radius = 94
  const anglePerSegment = 360 / clock.segments

  function handleSegmentClick(index: number) {
    const selectedProgress = index + 1

    const newProgress =
      selectedProgress === clock.progress
        ? clock.progress - 1
        : selectedProgress

    onProgressChange?.(newProgress)
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      role={onProgressChange ? 'group' : 'img'}
      aria-label={`${clock.name}: ${clock.progress} of ${clock.segments} segments complete`}
      className="max-w-full h-auto select-none"
    >
      {Array.from({ length: clock.segments }, (_, index) => {
        const startAngle = index * anglePerSegment
        const endAngle = startAngle + anglePerSegment
        const isFilled = index < clock.progress

        return (
          <path
            key={index}
            d={createSegmentPath(
              center,
              center,
              radius,
              startAngle,
              endAngle,
            )}
            fill={isFilled ? clock.color : '#334155'}
            stroke="#0f172a"
            strokeWidth={3}
            strokeLinejoin="round"
            role={onProgressChange ? 'button' : undefined}
            tabIndex={onProgressChange ? 0 : undefined}
            aria-label={`Segment ${index + 1}`}
            aria-pressed={
              onProgressChange ? isFilled : undefined
            }
            onClick={() => handleSegmentClick(index)}
            onKeyDown={(event) => {
              if (
                event.key === 'Enter' ||
                event.key === ' '
              ) {
                event.preventDefault()
                handleSegmentClick(index)
              }
            }}
            className={
              onProgressChange
                ? 'cursor-pointer transition-opacity hover:opacity-75 outline-none focus-visible:stroke-white focus-visible:stroke-[3px]'
                : undefined
            }
          />
        )
      })}
    </svg>
  )
}