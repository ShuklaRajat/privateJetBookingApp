const LOCATIONS = [
  'Los Angeles (LAX)', 'New York (JFK)', 'London (LHR)', 'Paris (CDG)', 'Dubai (DXB)',
  'Singapore (SIN)', 'Tokyo (HND)', 'Sydney (SYD)', 'Hong Kong (HKG)', 'Frankfurt (FRA)',
  'Zurich (ZRH)', 'Mumbai (BOM)', 'Delhi (DEL)', 'Doha (DOH)', 'Toronto (YYZ)',
  'San Francisco (SFO)', 'Miami (MIA)', 'Chicago (ORD)', 'Amsterdam (AMS)', 'Rome (FCO)'
]

export function searchLocations(query) {
  if (!query) return []
  const q = query.toLowerCase()
  return LOCATIONS.filter(l => l.toLowerCase().includes(q)).slice(0, 8)
}

export function getAllLocations() {
  return LOCATIONS
}
