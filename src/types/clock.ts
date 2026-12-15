export type ClockType =
  | 'simple'
  | 'danger'
  | 'racing'
  | 'linked'
  | 'mission'
  | 'tug-of-war'
  | 'long-term'
  | 'faction'

export type ClockSegmentCount = 4 | 6 | 8 | 10 | 12

export interface Clock {
  id: string
  name: string
  description: string
  type: ClockType
  segments: ClockSegmentCount
  progress: number
  color: string
  completionOutcome: string
  createdAt: string
  updatedAt: string
}

export interface CreateClockOptions {
  name: string
  description?: string
  type?: ClockType
  segments?: ClockSegmentCount
  color?: string
  completionOutcome?: string
}

export type UpdateClockOptions = Partial<CreateClockOptions>