import React, { createContext, useContext, useMemo, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const login = async (username, password) => {
    // Mock auth: root/root
    await new Promise(r => setTimeout(r, 300))
    if (username === 'root' && password === 'root') {
      setIsAuthenticated(true)
      return { ok: true }
    }
    return { ok: false, error: 'Invalid credentials' }
  }

  const logout = () => setIsAuthenticated(false)

  const value = useMemo(() => ({ isAuthenticated, login, logout }), [isAuthenticated])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
