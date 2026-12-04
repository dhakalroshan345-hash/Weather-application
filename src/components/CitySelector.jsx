import { ChevronDown, MapPin } from 'lucide-react'
import { cities } from '../data/cities'

function CitySelector({ value, onChange }) {
  return (
    <label className="city-selector">
      <MapPin size={17} aria-hidden="true" />
      <span className="sr-only">Select city</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {cities.map((city) => (
          <option key={city.query} value={city.query}>
            {city.name}, {city.country}
          </option>
        ))}
      </select>
      <ChevronDown className="select-chevron" size={16} aria-hidden="true" />
    </label>
  )
}

export default CitySelector
