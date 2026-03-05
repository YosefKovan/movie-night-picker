import { useState, useEffect } from 'react'

export function useLocalStorage(key, initialValue) {
  const [localValue, setLocalValue] = useState(JSON.parse(localStorage.getItem(key)) || initialValue);

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(localValue));
  }, [key, localValue])

  return [localValue, setLocalValue]
}