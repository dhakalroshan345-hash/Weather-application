import { Cloud, CloudRain, Sun, Wind } from 'lucide-react'
import { formatTemperature } from '../utils/temperature'

function WeatherCard({ weather, unit }) {
  if (!weather) return null

  const condition = weather.weather?.[0]
  const conditionKey = condition?.main?.toLowerCase() ?? ''
  const iconCode = condition?.icon
  const Icon =
    conditionKey.includes('rain') || conditionKey.includes('drizzle')
      ? CloudRain
      : conditionKey.includes('cloud')
        ? Cloud
        : conditionKey.includes('clear')
          ? Sun
          : Wind

  return (
    <section className="weather-card" aria-label="Current weather">
      <div className="weather-location">
        <span>Now in</span>
        <h1>{weather.name}</h1>
      </div>
      <div className="temperature-row">
        <span className="weather-symbol" aria-hidden="true">
          {iconCode ? (
            <img
              src={`https://openweathermap.org/img/wn/${iconCode}@2x.png`}
              alt=""
            />
          ) : (
            <Icon size={76} strokeWidth={1.5} />
          )}
        </span>
        <div>
          <p className="temperature">{formatTemperature(weather.main?.temp, unit)}</p>
          <p className="condition">{condition?.description || 'Condition unavailable'}</p>
        </div>
      </div>
      <p className="feels-like">
        Feels like {formatTemperature(weather.main?.feels_like, unit)}
      </p>
    </section>
  )
}

export default WeatherCard
