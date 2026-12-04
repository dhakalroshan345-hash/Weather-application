import { Droplets, Gauge, Sunrise, Sunset, Wind } from 'lucide-react'

function formatTime(timestamp, timezone) {
  if (!Number.isFinite(timestamp)) return '--'
  return new Intl.DateTimeFormat(undefined, {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'UTC',
  }).format(new Date((timestamp + timezone) * 1000))
}

function WeatherDetails({ weather }) {
  if (!weather) return null
  const details = [
    { icon: Droplets, label: 'Humidity', value: `${weather.main?.humidity ?? '--'}%` },
    { icon: Wind, label: 'Wind', value: `${weather.wind?.speed ?? '--'} m/s` },
    { icon: Gauge, label: 'Pressure', value: `${weather.main?.pressure ?? '--'} hPa` },
    { icon: SunIcon, label: 'Daylight', value: `${formatTime(weather.sys?.sunrise, weather.timezone)} — ${formatTime(weather.sys?.sunset, weather.timezone)}` },
  ]

  return (
    <section className="detail-grid" aria-label="Weather details">
      {details.map(({ icon: Icon, label, value }) => (
        <article className="detail-item" key={label}>
          <Icon size={19} aria-hidden="true" />
          <div>
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        </article>
      ))}
    </section>
  )
}

const SunIcon = ({ size = 19, ...props }) => (
  <span className="daylight-icon" {...props}>
    <Sunrise size={size} />
    <Sunset size={size} />
  </span>
)

export default WeatherDetails
