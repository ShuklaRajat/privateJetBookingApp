import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../state/AuthContext.jsx'

export default function Header() {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const onLogout = () => { logout(); navigate('/login') }
  return (
    <header className="header">
      <div className="brand">
        <span className="brand-mark">✦</span>
        <span className="brand-name">LuxJet</span>
      </div>
      <button className="btn ghost" onClick={onLogout}>Logout</button>
    </header>
  )
}
