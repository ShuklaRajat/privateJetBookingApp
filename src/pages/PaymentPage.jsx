import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useBooking } from '../state/BookingContext.jsx'

export default function PaymentPage() {
  const { selectedJet, search } = useBooking()
  const [processing, setProcessing] = useState(false)
  const navigate = useNavigate()

  if (!selectedJet) return <div className="empty">No jet selected.</div>

  const pay = async () => {
    setProcessing(true)
    await new Promise(r => setTimeout(r, 1000))
    navigate('/confirmation')
  }

  return (
    <div className="payment">
      <div className="payment-card">
        <div className="payment-title">Mock Payment Gateway</div>
        <div className="summary">
          <div><strong>Jet:</strong> {selectedJet.name}</div>
          <div><strong>Route:</strong> {search.from} → {search.to}</div>
          <div><strong>Departure:</strong> {search.date}</div>
          <div><strong>Passengers:</strong> {search.passengers}</div>
          <div className="total"><strong>Total:</strong> ${selectedJet.price.toLocaleString()}</div>
        </div>
        <div className="field">
          <label>Card Number</label>
          <input className="input" placeholder="4242 4242 4242 4242" />
        </div>
        <div className="row">
          <div className="field">
            <label>Expiry</label>
            <input className="input" placeholder="12/27" />
          </div>
          <div className="field">
            <label>CVC</label>
            <input className="input" placeholder="123" />
          </div>
        </div>
        <button className="btn primary block" onClick={pay} disabled={processing}>{processing ? 'Processing…' : 'Pay'}</button>
      </div>
    </div>
  )
}
