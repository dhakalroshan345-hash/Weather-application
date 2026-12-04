import { useEffect, useState } from 'react'

export function useLocalStorage(key, initialValue, isValid = () => true) {
  const [value, setValue] = useState(() => {
    try {
      const savedValue = window.localStorage.getItem(key)
      if (savedValue === null) return initialValue
      const parsedValue = JSON.parse(savedValue)
      return isValid(parsedValue) ? parsedValue : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      
    }
  }, [key, value])

  return [value, setValue]
}
