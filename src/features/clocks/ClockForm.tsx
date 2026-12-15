import { useState } from 'react'
import type { FormEvent } from 'react'

import type {
  Clock,
  ClockType,
  ClockSegmentCount,
  CreateClockOptions,
} from '../../types/clock'

import {
  CLOCK_TYPES,
  CLOCK_SEGMENTS,
  CLOCK_COLORS,
} from '../../constants/clockConstants'

import ProgressClock from './ProgressClock'

interface ClockFormProps {
  initialClock?: Clock
  onSubmit: (options: CreateClockOptions) => void
  onCancel: () => void
}

export default function ClockForm({
  initialClock,
  onSubmit,
  onCancel,
}: ClockFormProps) {
  const isEditing = initialClock !== undefined

  const [name, setName] = useState(
    initialClock?.name ?? '',
  )

  const [description, setDescription] = useState(
    initialClock?.description ?? '',
  )

  const [type, setType] = useState<ClockType>(
    initialClock?.type ?? 'simple',
  )

  const [segments, setSegments] =
    useState<ClockSegmentCount>(
      initialClock?.segments ?? 4,
    )

  const [color, setColor] = useState(
    initialClock?.color ?? '#8b5cf6',
  )

  const [completionOutcome, setCompletionOutcome] =
    useState(initialClock?.completionOutcome ?? '')

  const inputStyle =
    'w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-violet-500'

  const labelStyle =
    'mb-2 block text-sm font-medium text-slate-300'

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!name.trim()) return

    onSubmit({
      name: name.trim(),
      description: description.trim(),
      type,
      segments,
      color,
      completionOutcome: completionOutcome.trim(),
    })
  }

  const isSamplePreview = !initialClock || initialClock.progress === 0

  const previewClock = {
    id: 'preview',
    name: name.trim() || 'Untitled Clock',
    description,
    type,
    segments,
    progress: isSamplePreview
      ? Math.ceil(segments / 2)
      : Math.min(initialClock?.progress ?? 0, segments),
    color,
    completionOutcome,
    createdAt: '',
    updatedAt: '',
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-slate-700 bg-slate-900 p-6"
    >
      <div>
        <h2 className="text-2xl font-bold">
          {isEditing ? 'Edit Clock' : 'Create New Clock'}
        </h2>

        <p className="mt-1 text-slate-400">
          {isEditing
            ? 'Update your clock configuration.'
            : 'Configure a progress clock for your adventure.'}
        </p>
      </div>

      <div>
        <label htmlFor="clock-name" className={labelStyle}>
          Clock Name *
        </label>

        <input
          id="clock-name"
          className={inputStyle}
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Escape the Dungeon"
          maxLength={100}
          required
        />
      </div>

      <div>
        <label
          htmlFor="clock-description"
          className={labelStyle}
        >
          Description
        </label>

        <textarea
          id="clock-description"
          className={inputStyle}
          value={description}
          onChange={(event) =>
            setDescription(event.target.value)
          }
          placeholder="What does this clock track?"
          rows={3}
          maxLength={500}
        />
      </div>

      <div>
        <label htmlFor="clock-type" className={labelStyle}>
          Clock Type
        </label>

        <select
          id="clock-type"
          className={inputStyle}
          value={type}
          onChange={(event) =>
            setType(event.target.value as ClockType)
          }
        >
          {CLOCK_TYPES.map((clockType) => (
            <option
              key={clockType.value}
              value={clockType.value}
            >
              {clockType.label}
            </option>
          ))}
        </select>
      </div>

      <fieldset>
        <legend className={labelStyle}>
          Number of Segments
        </legend>

        <div className="flex flex-wrap gap-2">
          {CLOCK_SEGMENTS.map((count) => (
            <button
              key={count}
              type="button"
              aria-pressed={segments === count}
              onClick={() => setSegments(count)}
              className={`rounded-lg px-4 py-2 ${
                segments === count
                  ? 'bg-violet-600 text-white'
                  : 'bg-slate-700 hover:bg-slate-600'
              }`}
            >
              {count}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className={labelStyle}>
          Clock Color
        </legend>

        <div className="flex flex-wrap gap-3">
          {CLOCK_COLORS.map((option) => (
            <button
              key={option.value}
              type="button"
              title={option.name}
              aria-label={option.name}
              aria-pressed={color === option.value}
              onClick={() => setColor(option.value)}
              style={{ backgroundColor: option.value }}
              className={`h-9 w-9 rounded-full ${
                color === option.value
                  ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-900'
                  : 'hover:opacity-75'
              }`}
            />
          ))}
        </div>
      </fieldset>

      <div>
        <label
          htmlFor="clock-outcome"
          className={labelStyle}
        >
          Completion Outcome
        </label>

        <textarea
          id="clock-outcome"
          className={inputStyle}
          value={completionOutcome}
          onChange={(event) =>
            setCompletionOutcome(event.target.value)
          }
          placeholder="What happens when the clock is complete?"
          rows={3}
          maxLength={500}
        />
      </div>

      <div className="rounded-xl bg-slate-950 p-5 text-center">
        <p className="mb-3 text-sm text-slate-400">
          Live Preview
        </p>

        <h3 className="mb-3 break-words text-lg font-semibold">
          {previewClock.name}
        </h3>

        <div className="flex justify-center">
          <ProgressClock
            clock={previewClock}
            size={160}
          />
        </div>

        <p className="mt-2 text-sm text-slate-400">
          {segments} segments ·{' '}
          {isSamplePreview ? 'Sample progress' : 'Current progress'}
        </p>
      </div>

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg bg-slate-700 px-4 py-2 hover:bg-slate-600"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={!name.trim()}
          className="rounded-lg bg-violet-600 px-4 py-2 font-medium hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isEditing ? 'Save Changes' : 'Create Clock'}
        </button>
      </div>
    </form>
  )
}