# Weather App

Weather App is a React application that displays live weather information for Kathmandu, London, Tokyo, New York, and Sydney.

## API Choice

This project uses the OpenWeather API because it provides real-time weather data and is easy to integrate into web applications.

## Features

- View current weather for 5 cities
- Switch between Celsius and Fahrenheit
- Choose from different themes
- Weather advice based on current conditions
- Saves user preferences using Local Storage
- Responsive design

## Technologies Used

- React
- Vite
- React Router
- Axios
- Express
- OpenWeather API
- CSS

## Setup

Install dependencies:

```bash
npm install
```

Run the application:

```bash
npm run dev
```

## Environment Variable

Create a `.env` file in the project root:

```env
OPENWEATHER_API_KEY=your_api_key_here
```

Get your API key from: https://openweathermap.org/api

## Project Structure

```text
server/
src/
  components/
  pages/
  hooks/
  styles/
```

## Limitations

- Contact form does not send messages
- Only current weather is displayed
- Requires a valid OpenWeather API key