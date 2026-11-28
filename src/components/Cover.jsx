import { useState, useEffect } from 'react'
import { Music } from 'lucide-react'
export default function Cover({ src, className = '' }) {
  const [bad, setBad] = useState(!src)
  useEffect(() => setBad(!src), [src])
  return bad
    ? <div className={`${className} bg-raised grid place-items-center text-neutral-500`}><Music size={20} /></div>
    : <img src={src} alt="" className={className} loading="lazy" onError={() => setBad(true)} />
}
