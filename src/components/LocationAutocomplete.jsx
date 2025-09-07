import React, { useEffect, useRef, useState } from 'react'
import { searchLocations } from '../services/locationService.js'

export default function LocationAutocomplete({ label, value, onChange, placeholder }) {
  const [query, setQuery] = useState(value || '')
  const [suggestions, setSuggestions] = useState([])
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => { setQuery(value || '') }, [value])

  useEffect(() => {
    if (!query) { setSuggestions([]); return }
    setSuggestions(searchLocations(query))
  }, [query])

  useEffect(() => {
    const onClick = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  const select = (val) => {
    onChange(val)
    setQuery(val)
    setOpen(false)
  }

  return (
    <div className="field" ref={ref}>
      {label && <label>{label}</label>}
      <input
        className="input"
        value={query}
        placeholder={placeholder}
        onFocus={() => setOpen(true)}
        onChange={(e) => { setQuery(e.target.value); onChange(e.target.value) }}
      />
      {open && suggestions.length > 0 && (
        <div className="dropdown">
          {suggestions.map(s => (
            <div key={s} className="dropdown-item" onClick={() => select(s)}>{s}</div>
          ))}
        </div>
      )}
    </div>
  )
}
