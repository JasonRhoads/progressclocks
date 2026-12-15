import { describe, expect, it } from 'vitest'

import {
  polarToCartesian,
  createSegmentPath,
} from './clockGeometry'

describe('polarToCartesian', () => {
  it('starts at the 12 o’clock position', () => {
    const point = polarToCartesian(100, 100, 50, 0)

    expect(point.x).toBeCloseTo(100)
    expect(point.y).toBeCloseTo(50)
  })

  it('calculates the 3 o’clock position', () => {
    const point = polarToCartesian(100, 100, 50, 90)

    expect(point.x).toBeCloseTo(150)
    expect(point.y).toBeCloseTo(100)
  })

  it('calculates the 6 o’clock position', () => {
    const point = polarToCartesian(100, 100, 50, 180)

    expect(point.x).toBeCloseTo(100)
    expect(point.y).toBeCloseTo(150)
  })

  it('calculates the 9 o’clock position', () => {
    const point = polarToCartesian(100, 100, 50, 270)

    expect(point.x).toBeCloseTo(50)
    expect(point.y).toBeCloseTo(100)
  })

  it('returns to the starting position at 360 degrees', () => {
    const start = polarToCartesian(100, 100, 50, 0)
    const end = polarToCartesian(100, 100, 50, 360)

    expect(end.x).toBeCloseTo(start.x)
    expect(end.y).toBeCloseTo(start.y)
  })

  it('supports different centers and radii', () => {
    const point = polarToCartesian(200, 150, 75, 90)

    expect(point.x).toBeCloseTo(275)
    expect(point.y).toBeCloseTo(150)
  })
})

describe('createSegmentPath', () => {
  it('starts the path at the center', () => {
    const path = createSegmentPath(100, 100, 50, 0, 90)

    expect(path.startsWith('M 100 100')).toBe(true)
  })

  it('closes the segment path', () => {
    const path = createSegmentPath(100, 100, 50, 0, 90)

    expect(path.endsWith('Z')).toBe(true)
  })

  it('uses the small arc flag for a 90-degree segment', () => {
    const path = createSegmentPath(100, 100, 50, 0, 90)

    expect(path).toContain('A 50 50 0 0 1')
  })

  it('uses the large arc flag for angles over 180 degrees', () => {
    const path = createSegmentPath(100, 100, 50, 0, 270)

    expect(path).toContain('A 50 50 0 1 1')
  })

  it.each([4, 6, 8, 10, 12])(
    'generates valid paths for a %i-segment clock',
    (segments) => {
      const angle = 360 / segments

      for (let index = 0; index < segments; index++) {
        const path = createSegmentPath(
          100,
          100,
          94,
          index * angle,
          (index + 1) * angle,
        )

        expect(path).not.toContain('NaN')
        expect(path).not.toContain('Infinity')
        expect(path.endsWith('Z')).toBe(true)
      }
    },
  )
})