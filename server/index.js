import axios from 'axios'
import dotenv from 'dotenv'
import express from 'express'
import rateLimit from 'express-rate-limit'
import { existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const serverDirectory = dirname(fileURLToPath(import.meta.url))
dotenv.config({ path: resolve(serverDirectory, '../.env') })

const app = express()
const port = Number(process.env.PORT) || 3001
const apiKey = process.env.OPENWEATHER_API_KEY?.trim()
const buildDirectory = resolve(serverDirectory, '../dist')

const supportedCities = new Map([
  ['Kathmandu,NP', { name: 'Kathmandu', countryCode: 'NP' }],
  ['Dubai,AE', { name: 'Dubai', countryCode: 'AE' }],
  ['Toronto,CA', { name: 'Toronto', countryCode: 'CA' }],
  ['Singapore,SG', { name: 'Singapore', countryCode: 'SG' }],
  ['Rome,IT', { name: 'Rome', countryCode: 'IT' }],
])

const weatherRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: { code: 'RATE_LIMITED' },
})

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok', apiKeyConfigured: Boolean(apiKey) })
})

app.get('/api/weather', weatherRateLimit, async (request, response) => {
  if (!apiKey) {
    response.status(503).json({ code: 'MISSING_API_KEY' })
    return
  }

  const city = typeof request.query.city === 'string'
    ? supportedCities.get(request.query.city)
    : undefined

  if (!city) {
    response.status(400).json({ code: 'INVALID_CITY' })
    return
  }

  try {
    const geocodingResponse = await axios.get(
      'https://api.openweathermap.org/geo/1.0/direct',
      {
        params: {
          q: `${city.name},${city.countryCode}`,
          limit: 1,
          appid: apiKey,
        },
        timeout: 10000,
      },
    )
    const location = geocodingResponse.data[0]

    if (!location || location.country?.toUpperCase() !== city.countryCode) {
      response.status(404).json({ code: 'CITY_NOT_FOUND' })
      return
    }

    const weatherResponse = await axios.get(
      'https://api.openweathermap.org/data/2.5/weather',
      {
        params: {
          lat: location.lat,
          lon: location.lon,
          appid: apiKey,
          units: 'metric',
        },
        timeout: 10000,
      },
    )

    response.json(weatherResponse.data)
  } catch (error) {
    const upstreamStatus = error.response?.status

    if (upstreamStatus === 401) {
      console.error('OpenWeather rejected the server API key.')
      response.status(502).json({ code: 'INVALID_API_KEY' })
    } else if (upstreamStatus === 429) {
      response.status(503).json({ code: 'UPSTREAM_RATE_LIMITED' })
    } else if (upstreamStatus === 404) {
      response.status(404).json({ code: 'CITY_NOT_FOUND' })
    } else if (!error.response) {
      console.error('OpenWeather request failed without a response.')
      response.status(503).json({ code: 'UPSTREAM_UNAVAILABLE' })
    } else {
      console.error(`OpenWeather request failed with status ${upstreamStatus}.`)
      response.status(502).json({ code: 'WEATHER_SERVICE_ERROR' })
    }
  }
})

app.use('/api', (_request, response) => {
  response.status(404).json({ code: 'API_ROUTE_NOT_FOUND' })
})

if (existsSync(buildDirectory)) {
  app.use(express.static(buildDirectory))
  app.get(/.*/, (_request, response) => {
    response.sendFile(resolve(buildDirectory, 'index.html'))
  })
}

app.listen(port, () => {
  console.log(`Weather App server listening on port ${port}.`)
})
