export function getWeatherAdvice(weather) {
  if (!weather) return []
  const advice = []
  const conditions = weather.weather?.map((item) => item.main?.toLowerCase()) ?? []
  const temperature = weather.main?.temp
  const humidity = weather.main?.humidity
  const windSpeed = weather.wind?.speed

  if (conditions.includes('rain') || conditions.includes('drizzle') || conditions.includes('thunderstorm')) {
    advice.push({ title: 'Carry an umbrella', detail: 'Wet weather is present. A waterproof layer is a sensible choice.' })
  }
  if (Number.isFinite(temperature) && temperature < 10) {
    advice.push({ title: 'Dress in warm layers', detail: 'Temperatures are cold enough that extra insulation will help.' })
  } else if (Number.isFinite(temperature) && temperature > 30) {
    advice.push({ title: 'Stay hydrated', detail: 'The heat is high. Drink water and take breaks in the shade.' })
  }
  if (Number.isFinite(windSpeed) && windSpeed >= 8) {
    advice.push({ title: 'Prepare for strong winds', detail: 'Secure loose items and allow extra time in exposed areas.' })
  }
  if (Number.isFinite(humidity) && humidity >= 80) {
    advice.push({ title: 'Expect humid conditions', detail: 'High humidity may make the temperature feel more uncomfortable.' })
  }
  if (advice.length === 0) {
    advice.push({ title: 'A comfortable outlook', detail: 'Conditions look manageable, but check for updates before heading out.' })
  }
  return advice.slice(0, 3)
}
