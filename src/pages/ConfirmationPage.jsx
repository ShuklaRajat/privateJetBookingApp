import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useBooking } from '../state/BookingContext.jsx'

export default function ConfirmationPage() {
  const navigate = useNavigate()
  const { search, selectedJet, clear } = useBooking()

  useEffect(() => {
    const t = setTimeout(() => { clear(); navigate('/') }, 2500)
    return () => clearTimeout(t)
  }, [navigate, clear])

  return (
    <div className="confirmation">
      <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="confirm-card">
        <div className="confirm-icon">✓</div>
        <div className="confirm-title">Payment Confirmed</div>
        <div className="confirm-text">Your flight from {search.from} to {search.to} on {search.date} is booked on {selectedJet?.name}.</div>
        <button className="btn ghost" onClick={() => { clear(); navigate('/') }}>Back to Home</button>
      </motion.div>
    </div>
  )
}
