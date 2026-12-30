import { useEffect, useState } from 'react'

const target = new Date('2027-01-01T00:00:00')

export default function Countdown() {
  const [left, setLeft] = useState(target - new Date())
  useEffect(() => {
    const t = setInterval(() => setLeft(target - new Date()), 1000)
    return () => clearInterval(t)
  }, [])
  if (left <= 0) return <h2 className="display-4">Yangi yil muborak! 🎉</h2>
  const s = Math.floor(left / 1000)
  const box = (v, l) => (
    <div className="col-3"><div className="time-box"><div className="fs-1 fw-bold">{String(v).padStart(2, '0')}</div><small>{l}</small></div></div>
  )
  return (
    <div className="row justify-content-center text-center g-2" style={{ maxWidth: 520, margin: '0 auto' }}>
      {box(Math.floor(s / 86400), 'kun')}
      {box(Math.floor((s % 86400) / 3600), 'soat')}
      {box(Math.floor((s % 3600) / 60), 'daqiqa')}
      {box(s % 60, 'soniya')}
    </div>
  )
}