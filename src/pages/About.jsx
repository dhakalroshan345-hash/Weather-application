import { CloudSun, Database, LayoutDashboard, ShieldCheck } from 'lucide-react'

const capabilities = [
  { icon: LayoutDashboard, title: 'Clear dashboard', text: 'View current conditions without unnecessary visual clutter.' },
  { icon: Database, title: 'Live API data', text: 'Weather values are retrieved directly from OpenWeather.' },
  { icon: CloudSun, title: 'Useful guidance', text: 'The Smart Weather Advisor turns weather details into short actions.' },
  { icon: ShieldCheck, title: 'Personalized display', text: 'Your preferred city, temperature unit, and theme stay in browser storage.' },
]

function About() {
  return (
    <div className="content-page page-container">
      <header className="page-heading">
        <p className="eyebrow">About the application</p>
        <h1>Weather information, made practical.</h1>
        <p>
          Weather App is a responsive React application created to present live
          weather information in a clear and approachable interface.
        </p>
      </header>

      <section className="about-section" aria-labelledby="capabilities-heading">
        <div>
          <p className="section-kicker">Main capabilities</p>
          <h2 id="capabilities-heading">A focused daily-weather experience</h2>
        </div>
        <div className="capability-grid">
          {capabilities.map(({ icon: Icon, title, text }) => (
            <article className="capability-card" key={title}>
              <Icon size={22} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="technology-section" aria-label="Technologies used">
        <article>
          <p className="section-kicker">Built with</p>
          <h2>Modern frontend technologies</h2>
          <p>
            React and Vite provide the component model and development environment.
            React Router enables client-side navigation. An Express server keeps the
            OpenWeather API key out of the browser and makes the weather requests.
          </p>
          <p>
            CSS controls the responsive layout and visual system. Lucide React supplies
            consistent interface icons, Axios handles server-side HTTP requests, and
            browser Local Storage preserves preferences.
          </p>
        </article>
        <div className="tech-list" aria-label="Technology list">
          <span>React</span>
          <span>Vite</span>
          <span>React Router</span>
          <span>Axios</span>
          <span>Express</span>
          <span>OpenWeather</span>
          <span>CSS</span>
          <span>Local Storage</span>
        </div>
      </section>
    </div>
  )
}

export default About
