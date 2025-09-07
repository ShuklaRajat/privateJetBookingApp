import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import LocationAutocomplete from '../components/LocationAutocomplete.jsx'
import { useBooking } from '../state/BookingContext.jsx'
import { getAvailableJets } from '../services/jetsService.js'

export default function HomePage() {
  const { search, setSearch, setResults } = useBooking()
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const canSearch = search.from && search.to && search.date && Number(search.passengers) > 0

  const doSearch = async (e) => {
    e.preventDefault()
    if (!canSearch) return
    setLoading(true)
    const res = await getAvailableJets({ passengers: Number(search.passengers) })
    setResults(res)
    setLoading(false)
    navigate('/results')
  }

  return (
    <div>
      <div className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-title">Your private sky awaits</div>
          <div className="hero-sub">Book luxury charters with seamless elegance</div>
        </div>
      </div>

      <motion.form className="search-panel" onSubmit={doSearch} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <LocationAutocomplete label="From" value={search.from} onChange={(v) => setSearch(s => ({ ...s, from: v }))} placeholder="City or Airport" />
        <LocationAutocomplete label="To" value={search.to} onChange={(v) => setSearch(s => ({ ...s, to: v }))} placeholder="City or Airport" />
        <div className="field">
          <label>Departure</label>
          <input className="input" type="date" value={search.date} onChange={e => setSearch(s => ({ ...s, date: e.target.value }))} />
        </div>
        <div className="field">
          <label>Passengers</label>
          <input className="input" type="number" min="1" max="14" value={search.passengers} onChange={e => setSearch(s => ({ ...s, passengers: e.target.value }))} />
        </div>
        <button className="btn primary" disabled={!canSearch || loading}>{loading ? 'Searching…' : 'Search Jets'}</button>
      </motion.form>
    </div>
  )
}
