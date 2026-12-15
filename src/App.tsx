import { useState } from 'react'

import ProgressClock from './features/clocks/ProgressClock'

import {
  createClock,
  setClockProgress,
  incrementClock,
  decrementClock,
  resetClock,
  completeClock,
  getClockPercentage,
} from './utils/clockUtils'

function App() {
  const [clock, setClock] = useState(() =>
    createClock({
      name: 'Escape the Dungeon',
      description: 'Find a way out before the guards arrive.',
      segments: 6,
      color: '#8b5cf6',
      completionOutcome: 'The party escapes!',
    }),
  )

  const buttonStyle =
    'rounded-lg bg-slate-700 px-4 py-2 hover:bg-slate-600 disabled:opacity-40 disabled:cursor-not-allowed'

  return (
    <main className="min-h-screen bg-slate-950 text-white p-6">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-violet-400">
          Progress Clocks
        </h1>

        <p className="mt-2 text-slate-400">
          Track the story, one segment at a time.
        </p>
      </header>

      <section className="mx-auto max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-6">
        <h2 className="text-center text-2xl font-bold">
          {clock.name}
        </h2>

        <p className="mt-2 text-center text-slate-400">
          {clock.description}
        </p>

        <div className="my-6 flex justify-center">
          <ProgressClock
            clock={clock}
            size={240}
            onProgressChange={(progress) =>
              setClock((current) =>
                setClockProgress(current, progress),
              )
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
            onClick={() => setClock(decrementClock)}
            aria-label="Decrease progress"
          >
            −
          </button>

          <button
            className={buttonStyle}
            onClick={() => setClock(resetClock)}
          >
            Reset
          </button>

          <button
            className={buttonStyle}
            onClick={() => setClock(completeClock)}
          >
            Fill
          </button>

          <button
            className={buttonStyle}
            disabled={clock.progress === clock.segments}
            onClick={() => setClock(incrementClock)}
            aria-label="Increase progress"
          >
            +
          </button>
        </div>

        {clock.progress === clock.segments && (
          <div className="mt-6 rounded-lg border border-green-700 bg-green-950 p-4 text-center text-green-400">
            <p className="font-bold">Clock Complete!</p>
            <p>{clock.completionOutcome}</p>
          </div>
        )}
      </section>
    </main>
  )
}

export default App