import { useState } from 'react'

import type {
  Clock,
  CreateClockOptions,
} from './types/clock'

import ClockForm from './features/clocks/ClockForm'
import ClockCard from './features/clocks/ClockCard'
import {
  createClock,
  updateClock,
} from './utils/clockUtils'

function App() {
  const [showClockForm, setShowClockForm] = useState(false)
  const [editingClockId, setEditingClockId] =
    useState<string | null>(null)

  const [deletingClockId, setDeletingClockId] =
    useState<string | null>(null)


  const [clocks, setClocks] = useState<Clock[]>(() => [
    createClock({
      name: 'Escape the Dungeon',
      description: 'Find a way out before the guards arrive.',
      segments: 6,
      color: '#8b5cf6',
      completionOutcome: 'The party escapes!',
    }),

    createClock({
      name: 'Guards Raise the Alarm',
      description: 'The guards are becoming suspicious.',
      type: 'danger',
      segments: 4,
      color: '#ef4444',
      completionOutcome: 'The guards seal the exits!',
    }),

    createClock({
      name: 'Discover the Artifact',
      description: 'Search the ancient ruins.',
      segments: 8,
      color: '#3b82f6',
      completionOutcome: 'The artifact is discovered!',
    }),
  ])

  const editingClock = clocks.find(
    (clock) => clock.id === editingClockId,
  )

  const deletingClock = clocks.find(
    (clock) => clock.id === deletingClockId,
  )

  function handleUpdateClock(updatedClock: Clock) {
    setClocks((currentClocks) =>
      currentClocks.map((clock) =>
        clock.id === updatedClock.id
          ? updatedClock
          : clock,
      ),
    )
  }
 
  function handleCreateClock(options: CreateClockOptions) {
    const newClock = createClock(options)

    setClocks((currentClocks) => [
      ...currentClocks,
      newClock,
    ])

    setShowClockForm(false)
  }

  function handleEditClock(clockId: string) {
    setEditingClockId(clockId)
    setShowClockForm(true)
  }

  function handleSaveClock(options: CreateClockOptions) {
    if (editingClockId !== null) {
      setClocks((currentClocks) =>
        currentClocks.map((clock) =>
          clock.id === editingClockId
            ? updateClock(clock, options)
            : clock,
        ),
      )
    } else {
      handleCreateClock(options)
    }

    handleCloseForm()
  }

  function handleCloseForm() {
    setShowClockForm(false)
    setEditingClockId(null)
  }

  function handleDeleteClock() {
    if (deletingClockId === null) return

    setClocks((currentClocks) =>
      currentClocks.filter(
        (clock) => clock.id !== deletingClockId,
      ),
    )

    if (editingClockId === deletingClockId) {
      handleCloseForm()
    }

    setDeletingClockId(null)
  }

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-violet-400">
          Progress Clocks
        </h1>

        <p className="mt-2 text-slate-400">
          Track the story, one segment at a time.
        </p>
      </header>

      <section className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold">
              Your Clocks
            </h2>

            <p className="text-sm text-slate-400">
              {clocks.length} {clocks.length === 1 ? 'clock' : 'clocks'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              if (showClockForm) {
                handleCloseForm()
              } else {
                setEditingClockId(null)
                setShowClockForm(true)
              }
            }}
            className="rounded-lg bg-violet-600 px-4 py-2 font-medium hover:bg-violet-500"
          >
            {showClockForm ? 'Close Form' : '+ New Clock'}
          </button>
        </div>

        {showClockForm && (
          <div className="mx-auto mb-8 max-w-xl">
            <ClockForm
              key={editingClock?.id ?? 'new-clock'}
              initialClock={editingClock}
              onSubmit={handleSaveClock}
              onCancel={handleCloseForm}
            />
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {clocks.map((clock) => (
            <ClockCard
              key={clock.id}
              clock={clock}
              onUpdate={handleUpdateClock}
              onEdit={() => handleEditClock(clock.id)}
              onDelete={() => setDeletingClockId(clock.id)}
            />
          ))}
        </div>
      </section>

      {deletingClock && (
        <section
          aria-labelledby="delete-clock-heading"
          className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-md rounded-2xl border border-red-800 bg-slate-900 p-6 shadow-2xl"
        >
          <h2
            id="delete-clock-heading"
            className="text-xl font-bold text-white"
          >
            Delete Clock?
          </h2>

          <p className="mt-3 break-words text-slate-300">
            Are you sure you want to delete{' '}
            <strong>{deletingClock.name}</strong>?
          </p>

          <p className="mt-2 text-sm text-red-400">
            This action cannot be undone.
          </p>

          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setDeletingClockId(null)}
              className="rounded-lg bg-slate-700 px-4 py-2 hover:bg-slate-600"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleDeleteClock}
              className="rounded-lg bg-red-600 px-4 py-2 font-medium hover:bg-red-500"
            >
              Delete Clock
            </button>
          </div>
        </section>
      )}
    </main>
  )
}

export default App
