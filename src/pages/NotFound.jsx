import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="not-found page-container">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <p>The page you requested does not exist in Weather App.</p>
      <Link className="submit-button" to="/">Return home</Link>
    </div>
  )
}

export default NotFound
