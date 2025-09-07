const JETS = [
  { id: 'lj45', name: 'Learjet 45', capacity: 8, base: 8000, perPax: 1200, image: 'https://images.unsplash.com/photo-1556388158-158ea5ccacbd?q=80&w=1600&auto=format&fit=crop' },
  { id: 'g650', name: 'Gulfstream G650', capacity: 14, base: 18000, perPax: 2000, image: 'https://plus.unsplash.com/premium_photo-1678727128629-72543d1c2268?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { id: 'cj3', name: 'Citation CJ3', capacity: 6, base: 6000, perPax: 900, image: 'https://images.unsplash.com/photo-1606768666960-3b8e3d1a4bd7?q=80&w=1600&auto=format&fit=crop' },
  { id: 'fal7x', name: 'Dassault Falcon 7X', capacity: 12, base: 15000, perPax: 1700, image: 'https://images.unsplash.com/photo-1606768667039-6c1f7e0f3b3f?q=80&w=1600&auto=format&fit=crop' }
]

export async function getAvailableJets({ passengers }) {
  await new Promise(r => setTimeout(r, 500))
  return JETS.filter(j => j.capacity >= passengers).map(j => ({
    ...j,
    price: Math.round(j.base + j.perPax * passengers)
  }))
}
