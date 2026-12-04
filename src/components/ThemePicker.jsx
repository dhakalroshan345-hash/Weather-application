import { Palette } from 'lucide-react'
import { useEffect } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { themes } from '../data/themes'

function ThemePicker() {
  const [theme, setTheme] = useLocalStorage(
    'weather-app-theme',
    'sky',
    (value) => themes.some((item) => item.value === value),
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return (
    <label className="theme-picker">
      <Palette size={17} aria-hidden="true" />
      <span className="sr-only">Choose a color theme</span>
      <select value={theme} onChange={(event) => setTheme(event.target.value)}>
        {themes.map((item) => (
          <option value={item.value} key={item.value}>
            {item.label}
          </option>
        ))}
      </select>
    </label>
  )
}

export default ThemePicker
