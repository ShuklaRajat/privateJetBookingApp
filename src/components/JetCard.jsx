import React from 'react'
import { motion } from 'framer-motion'

export default function JetCard({ jet, onBook }) {
  return (
    <motion.div className="card" whileHover={{ y: -4 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
      <div className="card-image" style={{ backgroundImage: `url(${jet.image})` }} />
      <div className="card-body">
        <div className="card-title">{jet.name}</div>
        <div className="card-meta">Capacity {jet.capacity} • Estimated ${jet.price.toLocaleString()}</div>
        <button className="btn primary" onClick={() => onBook(jet)}>Book</button>
      </div>
    </motion.div>
  )
}
