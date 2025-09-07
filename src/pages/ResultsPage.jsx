import React from 'react'
import { useNavigate } from 'react-router-dom'
import JetCard from '../components/JetCard.jsx'
import { useBooking } from '../state/BookingContext.jsx'

export default function ResultsPage() {
  const { results, selectJet } = useBooking()
  const navigate = useNavigate()

  const onBook = (jet) => {
    selectJet(jet)
    navigate('/payment')
  }

  if (!results || results.length === 0) {
    return <div className="empty">No jets available for your selection. Try adjusting passengers.</div>
  }

  return (
    <div className="grid">
      {results.map(j => (
        <JetCard key={j.id} jet={j} onBook={onBook} />
      ))}
    </div>
  )
}
