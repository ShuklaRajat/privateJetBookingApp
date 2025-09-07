import React, { createContext, useContext, useMemo, useState } from 'react'

const BookingContext = createContext(null)

export function BookingProvider({ children }) {
  const [search, setSearch] = useState({ from: '', to: '', date: '', passengers: 1 })
  const [results, setResults] = useState([])
  const [selectedJet, setSelectedJet] = useState(null)

  const value = useMemo(() => ({
    search,
    setSearch,
    results,
    setResults,
    selectedJet,
    selectJet: setSelectedJet,
    clear: () => { setResults([]); setSelectedJet(null) }
  }), [search, results, selectedJet])

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
}

export function useBooking() {
  const ctx = useContext(BookingContext)
  if (!ctx) throw new Error('useBooking must be used within BookingProvider')
  return ctx
}
