import type { Clock } from '../../types/clock'
import ProgressClock from './ProgressClock'

import {
  setClockProgress,
  incrementClock,
  decrementClock,
  resetClock,
  completeClock,
  isClockComplete,
  getClockPercentage,
} from '../../utils/clockUtils'

interface ClockCardProps {
  clock: Clock
  onUpdate: (clock: Clock) => void
  onEdit: () => void
  onDelete: () => void
}

export default function ClockCard({
  clock,
  onUpdate,
  onEdit,
  onDelete,
}: ClockCardProps) {
  const isComplete = isClockComplete(clock)

  const buttonStyle =
    'rounded-lg bg-slate-700 px-4 py-2 hover:bg-slate-600 disabled:opacity-40 disabled:cursor-not-allowed'

  return (
    <article className="rounded-2xl border border-slate-700 bg-slate-900 p-6">
      <div className="mb-4 flex items-center justify-between gap-2">
        <span className="rounded-full bg-slate-800 px-3 py-1 text-xs capitalize text-slate-300">
          {clock.type.replaceAll('-', ' ')}
        </span>

        <div className="flex gap-2">
          <button
            onClick={onEdit}
            aria-label={`Edit ${clock.name}`}
            className="rounded-lg px-3 py-1 text-sm text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            Edit
          </button>

          <button
            onClick={onDelete}
            aria-label={`Delete ${clock.name}`}
            className="rounded-lg px-3 py-1 text-sm text-red-400 hover:bg-red-950 hover:text-red-300"
          >
            Delete
          </button>
        </div>
      </div>
      <h2 className="text-center text-2xl font-bold">
        {clock.name}
      </h2>

      {clock.description && (
        <p className="mt-2 text-center text-slate-400">
          {clock.description}
        </p>
      )}

      <div className="my-6 flex justify-center">
        <ProgressClock
          clock={clock}
          size={240}
          onProgressChange={(progress) =>
            onUpdate(setClockProgress(clock, progress))
          }
        />
      </div>

      <div className="text-center">
        <p className="text-2xl font-bold">
          {clock.progress} / {clock.segments}
        </p>

        <p className="text-slate-400">
          {getClockPercentage(clock)}% complete
        </p>
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-2">
        <button
          className={buttonStyle}
          disabled={clock.progress === 0}
          onClick={() => onUpdate(decrementClock(clock))}
          aria-label="Decrease progress"
        >
          −
        </button>

        <button
          className={buttonStyle}
          disabled={clock.progress === 0}
          onClick={() => onUpdate(resetClock(clock))}
        >
          Reset
        </button>

        <button
          className={buttonStyle}
          disabled={isComplete}
          onClick={() => onUpdate(completeClock(clock))}
        >
          Fill
        </button>

        <button
          className={buttonStyle}
          disabled={isComplete}
          onClick={() => onUpdate(incrementClock(clock))}
          aria-label="Increase progress"
        >
          +
        </button>
      </div>

      {isComplete && (
        <div
          role="status"
          className="mt-6 rounded-lg border border-green-700 bg-green-950 p-4 text-center text-green-400"
        >
          <p className="font-bold">Clock Complete!</p>

          {clock.completionOutcome && (
            <p>{clock.completionOutcome}</p>
          )}
        </div>
      )}
    </article>
  )
}