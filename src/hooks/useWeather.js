import { useEffect, useState } from 'react'
import { getCurrentWeather } from '../api/weatherApi'

export function useWeather(city) {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    async function loadWeather() {
      setLoading(true)
      setError('')
      try {
        const data = await getCurrentWeather(city, controller.signal)
        console.log('Weather data:', data) // Log the weather data for debugging
        setWeather(data)
      } catch (requestError) {
        if (requestError.name === 'CanceledError' || requestError.name === 'AbortError') return
        setWeather(null)
        if (requestError.message === 'MISSING_API_KEY') {
          setError('Add your OpenWeather key to OPENWEATHER_API_KEY in the root .env file, then restart the server.')
        } else if (requestError.message === 'INVALID_API_KEY') {
          setError('The API key was rejected. Please check that it is active and entered correctly.')
        } else if (requestError.message === 'CITY_NOT_FOUND') {
          setError('Weather data could not be found for that city.')
        } else if (requestError.message === 'NETWORK_ERROR') {
          setError('A network error occurred. Check your connection and try again.')
        } else if (requestError.message === 'GEOCODING_SERVICE_ERROR') {
          setError('City location information is temporarily unavailable. Please try again.')
        } else if (requestError.message === 'RATE_LIMITED') {
          setError('Too many weather requests were made. Please wait a few minutes and try again.')
        } else if (requestError.message === 'UPSTREAM_RATE_LIMITED') {
          setError('The weather provider is receiving too many requests. Please try again later.')
        } else if (
          requestError.message === 'UPSTREAM_UNAVAILABLE' ||
          requestError.message === 'WEATHER_SERVICE_ERROR'
        ) {
          setError('The weather provider is temporarily unavailable. Please try again.')
        } else {
          setError('Weather information is temporarily unavailable. Please try again.')
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }
    loadWeather()
    return () => controller.abort()
  }, [city])
  return { weather, loading, error }
}
