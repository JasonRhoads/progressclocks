export function polarToCartesian(
  centerX: number,
  centerY: number,
  radius: number,
  angle: number,
) {
  const radians = ((angle - 90) * Math.PI) / 180

  return {
    x: centerX + radius * Math.cos(radians),
    y: centerY + radius * Math.sin(radians),
  }
}

export function createSegmentPath(
  centerX: number,
  centerY: number,
  radius: number,
  startAngle: number,
  endAngle: number,
): string {
  const start = polarToCartesian(
    centerX,
    centerY,
    radius,
    startAngle,
  )

  const end = polarToCartesian(
    centerX,
    centerY,
    radius,
    endAngle,
  )

  const largeArcFlag = endAngle - startAngle > 180 ? 1 : 0

  return [
    `M ${centerX} ${centerY}`,
    `L ${start.x} ${start.y}`,
    `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${end.x} ${end.y}`,
    'Z',
  ].join(' ')
}