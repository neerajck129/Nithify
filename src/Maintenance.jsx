import { useEffect } from 'react'
// Temporary maintenance screen. Toggle with VITE_MAINTENANCE_MODE in .env.
export default function Maintenance() {
  useEffect(() => {
    const els = [document.documentElement, document.body]
    els.forEach((e) => { e.style.overflow = 'hidden'; e.style.overscrollBehavior = 'none' })
    return () => els.forEach((e) => { e.style.overflow = ''; e.style.overscrollBehavior = '' })
  }, [])
  return (
    <div style={{ position: 'fixed', inset: 0, height: '100dvh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#060e07', overflow: 'hidden' }}>
      <img src="/maintenance.webp" alt="Nithify is under maintenance. We're fixing a few things behind the scenes."
        style={{ maxWidth: '100%', maxHeight: '100%', width: 'auto', height: 'auto', objectFit: 'contain', display: 'block', userSelect: 'none' }} draggable={false} />
    </div>)
}
