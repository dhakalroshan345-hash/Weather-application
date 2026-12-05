import { Lightbulb } from 'lucide-react'
import { getWeatherAdvice } from '../utils/weatherAdvice'

function WeatherAdvisor({ weather }) {
  const advice = getWeatherAdvice(weather)
  if (advice.length === 0) return null

  return (
    <aside className="advisor">
      <div className="advisor-heading">
        <span><Lightbulb size={18} aria-hidden="true" /></span>
        <div>
          <p>Smart Weather Advisor</p>
          <h2>Today's useful guidance</h2>
        </div>
      </div>
      <div className="advice-list">
        {advice.map((item) => (
          <article key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
          </article>
        ))}
      </div>
    </aside>
  )
}

export default WeatherAdvisor
