'use client'

import { useEffect, useRef, useState } from 'react'

type StatProps = {
  label: string
  end: number
  suffix?: string
  durationMs?: number
}

function useCountUp(end: number, durationMs = 1200, startOnView = true) {
  const [value, setValue] = useState(0)
  const [started, setStarted] = useState(!startOnView)
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!startOnView) return
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStarted(true)
            observer.disconnect()
          }
        })
      },
      { threshold: 0.3 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [startOnView])

  useEffect(() => {
    if (!started) return
    const start = performance.now()
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs)
      const eased = 1 - Math.pow(1 - t, 3)
      setValue(Math.round(eased * end))
      if (t < 1) requestAnimationFrame(step)
    }
    const r = requestAnimationFrame(step)
    return () => cancelAnimationFrame(r)
  }, [started, end, durationMs])

  return { ref, value }
}

function Stat({ label, end, suffix = '+', durationMs = 1200 }: StatProps) {
  const { ref, value } = useCountUp(end, durationMs)
  return (
    <div ref={ref} className="text-center bg-gray-900/50 border border-gray-800 rounded-2xl p-8">
      <div className="text-5xl md:text-6xl font-extrabold text-white mb-2">
        {value}
        <span className="text-pink-500">{suffix}</span>
      </div>
      <div className="text-gray-300 text-lg">{label}</div>
    </div>
  )
}

export default function Stats() {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <p className="text-pink-500 font-semibold mb-3 uppercase tracking-wider text-sm">By The Numbers</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">Our Impact</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          <Stat label="Projects Delivered" end={20} />
          <Stat label="Happy Customers" end={15} />
          <Stat label="Industries Served" end={6} />
        </div>
      </div>
    </section>
  )
}
