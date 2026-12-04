import CitySelector from '../components/CitySelector'
import { cities } from '../data/cities'
import WeatherCard from '../components/WeatherCard'
import WeatherDetails from '../components/WeatherDetails'
import WeatherAdvisor from '../components/WeatherAdvisor'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { useWeather } from '../hooks/useWeather'

function Home() {
  const [city, setCity] = useLocalStorage(
    'weather-app-city',
    'Kathmandu,NP',
    (value) => cities.some((item) => item.query === value),
  )
  const [unit, setUnit] = useLocalStorage(
    'weather-app-temperature-unit',
    'C',
    (value) => value === 'C' || value === 'F',
  )
  const { weather, loading, error } = useWeather(city)

  return (
    <div className="home-page page-container">
      <section className="dashboard-toolbar" aria-label="Weather controls">
        <div>
          <p className="eyebrow">Weather dashboard</p>
          <h1>Plan your day</h1>
          <p className="tagline">Understand the weather. Plan your day.</p>
        </div>
        <div className="control-group">
          <CitySelector value={city} onChange={setCity} />
          <div className="unit-toggle" aria-label="Temperature unit">
            <button
              type="button"
              className={unit === 'C' ? 'selected' : ''}
              aria-pressed={unit === 'C'}
              onClick={() => setUnit('C')}
            >
              °C
            </button>
            <button
              type="button"
              className={unit === 'F' ? 'selected' : ''}
              aria-pressed={unit === 'F'}
              onClick={() => setUnit('F')}
            >
              °F
            </button>
          </div>
        </div>
      </section>

      {loading && <Loader />}
      {!loading && error && <ErrorMessage message={error} />}
      {!loading && !error && weather && (
        <div className="dashboard-grid">
          <div className="primary-weather">
            <WeatherCard weather={weather} unit={unit} />
            <WeatherDetails weather={weather} />
          </div>
          <WeatherAdvisor weather={weather} />
        </div>
      )}
    </div>
  )
}

export default Home
