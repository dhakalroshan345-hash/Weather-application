export function convertTemperature(celsius, unit) {
  if (!Number.isFinite(celsius)) return null
  return unit === 'F' ? (celsius * 9) / 5 + 32 : celsius
}

export function formatTemperature(celsius, unit) {
  const temperature = convertTemperature(celsius, unit)
  return temperature === null ? '--' : `${Math.round(temperature)}°${unit}`
}
