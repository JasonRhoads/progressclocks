import type {
  Clock,
  ClockType,
  ClockSegmentCount,
} from '../types/clock'

interface CreateClockOptions {
  name: string
  description?: string
  type?: ClockType
  segments?: ClockSegmentCount
  color?: string
  completionOutcome?: string
}

export function createClock(options: CreateClockOptions): Clock {
  const timestamp = new Date().toISOString()

  return {
    id: crypto.randomUUID(),
    name: options.name,
    description: options.description ?? '',
    type: options.type ?? 'simple',
    segments: options.segments ?? 4,
    progress: 0,
    color: options.color ?? '#8b5cf6',
    completionOutcome: options.completionOutcome ?? '',
    createdAt: timestamp,
    updatedAt: timestamp,
  }
}

export function setClockProgress(
  clock: Clock,
  progress: number,
): Clock {
  if (!Number.isFinite(progress)) {
    return clock
  }

  const clampedProgress = Math.min(
    clock.segments,
    Math.max(0, Math.trunc(progress)),
  )

  if (clampedProgress === clock.progress) {
    return clock
  }

  return {
    ...clock,
    progress: clampedProgress,
    updatedAt: new Date().toISOString(),
  }
}

export function incrementClock(clock: Clock): Clock {
  return setClockProgress(clock, clock.progress + 1)
}

export function decrementClock(clock: Clock): Clock {
  return setClockProgress(clock, clock.progress - 1)
}

export function resetClock(clock: Clock): Clock {
  return setClockProgress(clock, 0)
}

export function completeClock(clock: Clock): Clock {
  return setClockProgress(clock, clock.segments)
}

export function isClockComplete(clock: Clock): boolean {
  return clock.progress >= clock.segments
}

export function getClockPercentage(clock: Clock): number {
  return Math.round((clock.progress / clock.segments) * 100)
}