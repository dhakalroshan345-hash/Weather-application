import axios from 'axios'

export async function getCurrentWeather(city, signal) {
  try {
    const response = await axios.get('/api/weather', {
      params: { city },
      signal,
    })
    return response.data
  } catch (error) {
    if (axios.isCancel(error)) throw error
    if (error.response?.data?.code) {
      throw new Error(error.response.data.code)
    }
    if (!error.response) throw new Error('NETWORK_ERROR')
    throw new Error('WEATHER_SERVICE_ERROR')
  }
}
