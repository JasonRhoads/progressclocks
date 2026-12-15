import type {
  ClockType,
  ClockSegmentCount,
} from '../types/clock'

export const CLOCK_TYPES: {
  value: ClockType
  label: string
}[] = [
  { value: 'simple', label: 'Simple' },
  { value: 'danger', label: 'Danger' },
  { value: 'mission', label: 'Mission' },
  { value: 'tug-of-war', label: 'Tug-of-War' },
  { value: 'long-term', label: 'Long-Term Project' },
  { value: 'faction', label: 'Faction' },
]

export const CLOCK_SEGMENTS: ClockSegmentCount[] = [
  4, 6, 8, 10, 12,
]

export const CLOCK_COLORS = [
  { name: 'Violet', value: '#8b5cf6' },
  { name: 'Red', value: '#ef4444' },
  { name: 'Blue', value: '#3b82f6' },
  { name: 'Green', value: '#22c55e' },
  { name: 'Amber', value: '#f59e0b' },
  { name: 'Pink', value: '#ec4899' },
  { name: 'Teal', value: '#14b8a6' },
  { name: 'Slate', value: '#94a3b8' },
]