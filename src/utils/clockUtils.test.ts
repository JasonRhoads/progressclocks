import { describe, expect, it } from 'vitest'

import {
  createClock,
  setClockProgress,
  incrementClock,
  decrementClock,
  resetClock,
  completeClock,
  isClockComplete,
  getClockPercentage,
  updateClock,
} from './clockUtils'

describe('createClock', () => {
  it('creates a clock with default values', () => {
    const clock = createClock({
      name: 'Test Clock',
    })

    expect(clock.name).toBe('Test Clock')
    expect(clock.type).toBe('simple')
    expect(clock.segments).toBe(4)
    expect(clock.progress).toBe(0)
    expect(clock.color).toBe('#8b5cf6')
    expect(clock.description).toBe('')
    expect(clock.completionOutcome).toBe('')
  })

  it('creates a clock with custom values', () => {
    const clock = createClock({
      name: 'Raise the Alarm',
      description: 'The guards are suspicious.',
      type: 'danger',
      segments: 6,
      color: '#ef4444',
      completionOutcome: 'The guards attack.',
    })

    expect(clock.name).toBe('Raise the Alarm')
    expect(clock.description).toBe('The guards are suspicious.')
    expect(clock.type).toBe('danger')
    expect(clock.segments).toBe(6)
    expect(clock.color).toBe('#ef4444')
    expect(clock.completionOutcome).toBe('The guards attack.')
  })

  it('generates unique clock IDs', () => {
    const first = createClock({ name: 'First' })
    const second = createClock({ name: 'Second' })

    expect(first.id).not.toBe(second.id)
  })

  it('sets creation and modification timestamps', () => {
    const clock = createClock({ name: 'Test' })

    expect(Number.isNaN(Date.parse(clock.createdAt))).toBe(false)
    expect(clock.createdAt).toBe(clock.updatedAt)
  })
})

describe('setClockProgress', () => {
  it('sets progress to the requested value', () => {
    const clock = createClock({ name: 'Test' })

    expect(setClockProgress(clock, 3).progress).toBe(3)
  })

  it('prevents negative progress', () => {
    const clock = createClock({ name: 'Test' })

    expect(setClockProgress(clock, -5).progress).toBe(0)
  })

  it('prevents progress exceeding the segment count', () => {
    const clock = createClock({ name: 'Test' })

    expect(setClockProgress(clock, 100).progress).toBe(4)
  })

  it('converts fractional progress to a whole number', () => {
    const clock = createClock({ name: 'Test' })

    expect(setClockProgress(clock, 2.8).progress).toBe(2)
  })

  it('ignores invalid numeric values', () => {
    const clock = createClock({ name: 'Test' })

    expect(setClockProgress(clock, NaN)).toBe(clock)
    expect(setClockProgress(clock, Infinity)).toBe(clock)
    expect(setClockProgress(clock, -Infinity)).toBe(clock)
  })

  it('does not mutate the original clock', () => {
    const clock = createClock({ name: 'Test' })
    const updatedClock = setClockProgress(clock, 2)

    expect(clock.progress).toBe(0)
    expect(updatedClock.progress).toBe(2)
    expect(updatedClock).not.toBe(clock)
  })

  it('returns the original clock when progress is unchanged', () => {
    const clock = createClock({ name: 'Test' })

    expect(setClockProgress(clock, 0)).toBe(clock)
  })
})

describe('incrementClock', () => {
  it('increments progress by one segment', () => {
    const clock = createClock({ name: 'Test' })

    expect(incrementClock(clock).progress).toBe(1)
  })

  it('does not increment a completed clock', () => {
    const clock = completeClock(
      createClock({ name: 'Test' }),
    )

    expect(incrementClock(clock).progress).toBe(4)
  })
})

describe('decrementClock', () => {
  it('decrements progress by one segment', () => {
    const clock = setClockProgress(
      createClock({ name: 'Test' }),
      3,
    )

    expect(decrementClock(clock).progress).toBe(2)
  })

  it('does not decrement an empty clock', () => {
    const clock = createClock({ name: 'Test' })

    expect(decrementClock(clock).progress).toBe(0)
  })
})

describe('resetClock', () => {
  it('resets progress to zero', () => {
    const clock = completeClock(
      createClock({ name: 'Test' }),
    )

    expect(resetClock(clock).progress).toBe(0)
  })
})

describe('completeClock', () => {
  it('fills all clock segments', () => {
    const clock = createClock({
      name: 'Test',
      segments: 8,
    })

    expect(completeClock(clock).progress).toBe(8)
  })
})

describe('isClockComplete', () => {
  it('returns false for an incomplete clock', () => {
    const clock = createClock({ name: 'Test' })

    expect(isClockComplete(clock)).toBe(false)
  })

  it('returns true for a completed clock', () => {
    const clock = completeClock(
      createClock({ name: 'Test' }),
    )

    expect(isClockComplete(clock)).toBe(true)
  })
})

describe('getClockPercentage', () => {
  it('returns zero for an empty clock', () => {
    const clock = createClock({ name: 'Test' })

    expect(getClockPercentage(clock)).toBe(0)
  })

  it('calculates partial progress', () => {
    const clock = setClockProgress(
      createClock({ name: 'Test' }),
      2,
    )

    expect(getClockPercentage(clock)).toBe(50)
  })

  it('rounds fractional percentages', () => {
    const clock = setClockProgress(
      createClock({
        name: 'Test',
        segments: 6,
      }),
      2,
    )

    expect(getClockPercentage(clock)).toBe(33)
  })

  it('returns 100 for a completed clock', () => {
    const clock = completeClock(
      createClock({ name: 'Test' }),
    )

    expect(getClockPercentage(clock)).toBe(100)
  })

})

describe('updateClock', () => {
  it('updates the clock name', () => {
    const clock = createClock({ name: 'Original' })

    const updated = updateClock(clock, {
      name: 'Updated',
    })

    expect(updated.name).toBe('Updated')
  })

  it('preserves the original clock ID', () => {
    const clock = createClock({ name: 'Test' })

    expect(
      updateClock(clock, { name: 'Updated' }).id,
    ).toBe(clock.id)
  })

  it('preserves the creation timestamp', () => {
    const clock = createClock({ name: 'Test' })

    expect(
      updateClock(clock, { name: 'Updated' }).createdAt,
    ).toBe(clock.createdAt)
  })

  it('preserves progress when increasing segments', () => {
    const clock = setClockProgress(
      createClock({ name: 'Test', segments: 4 }),
      3,
    )

    const updated = updateClock(clock, { segments: 8 })

    expect(updated.segments).toBe(8)
    expect(updated.progress).toBe(3)
  })

  it('clamps progress when reducing segments', () => {
    const clock = setClockProgress(
      createClock({ name: 'Test', segments: 8 }),
      6,
    )

    const updated = updateClock(clock, { segments: 4 })

    expect(updated.segments).toBe(4)
    expect(updated.progress).toBe(4)
  })

  it('preserves properties that are not updated', () => {
    const clock = createClock({
      name: 'Test',
      description: 'Original description',
      type: 'danger',
      color: '#ef4444',
    })

    const updated = updateClock(clock, {
      name: 'Updated',
    })

    expect(updated.description).toBe(clock.description)
    expect(updated.type).toBe(clock.type)
    expect(updated.color).toBe(clock.color)
  })

  it('does not mutate the original clock', () => {
    const clock = createClock({ name: 'Original' })

    const updated = updateClock(clock, {
      name: 'Updated',
    })

    expect(clock.name).toBe('Original')
    expect(updated).not.toBe(clock)
  })

  it('allows optional text fields to be cleared', () => {
    const clock = createClock({
      name: 'Test',
      description: 'Description',
      completionOutcome: 'Outcome',
    })

    const updated = updateClock(clock, {
      description: '',
      completionOutcome: '',
    })

    expect(updated.description).toBe('')
    expect(updated.completionOutcome).toBe('')
  })
})