import { useState, useEffect, useRef, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const COLORS = [
  '#f59e0b', '#f97316', '#ef4444', '#ec4899',
  '#8b5cf6', '#3b82f6', '#10b981', '#06b6d4',
  '#84cc16', '#fbbf24', '#e879f9', '#34d399',
]

function genBurst(cx, cy, count) {
  return Array.from({ length: count }, (_, i) => {
    const angle = (Math.random() * Math.PI * 2)
    const dist = 120 + Math.random() * 380
    const isRect = Math.random() > 0.38
    const sz = 6 + Math.random() * 10
    return {
      id: Math.random(),
      type: 'burst',
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      startX: cx,
      startY: cy,
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist,
      rotate: Math.random() * 1080 - 540,
      w: isRect ? sz * 0.5 : sz,
      h: isRect ? sz * 2 : sz,
      isRect,
      delay: Math.random() * 0.3,
      duration: 4 + Math.random() * 3.5,
    }
  })
}

function genRain(count) {
  return Array.from({ length: count }, () => {
    const isRect = Math.random() > 0.35
    const sz = 5 + Math.random() * 9
    return {
      id: Math.random(),
      type: 'rain',
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      startX: Math.random() * window.innerWidth,
      startY: -20,
      x: (Math.random() - 0.5) * 200,
      y: window.innerHeight + 60,
      rotate: Math.random() * 720 - 360,
      w: isRect ? sz * 0.5 : sz,
      h: isRect ? sz * 2.2 : sz,
      isRect,
      delay: Math.random() * 0.8,
      duration: 4.5 + Math.random() * 4,
    }
  })
}

function Wave({ particles, onDone }) {
  const maxDur = Math.max(...particles.map(p => p.delay + p.duration)) * 1000

  useEffect(() => {
    const t = setTimeout(onDone, maxDur + 200)
    return () => clearTimeout(t)
  }, [maxDur, onDone])

  return (
    <>
      {particles.map(p => (
        <motion.div
          key={p.id}
          style={{
            position: 'fixed',
            left: p.startX,
            top: p.startY,
            width: p.w,
            height: p.h,
            background: p.color,
            borderRadius: p.isRect ? 2 : '50%',
            marginLeft: -p.w / 2,
            marginTop: -p.h / 2,
            pointerEvents: 'none',
          }}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 1 }}
          animate={{
            x: p.x,
            y: p.y,
            opacity: [1, 1, 1, 0],
            rotate: p.rotate,
            scale: [1, 0.8, 0.5],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: [0.02, 0.5, 0.25, 1],
            opacity: { times: [0, 0.5, 0.75, 1], ease: 'linear' },
          }}
        />
      ))}
    </>
  )
}

export default function BigCelebration({ onDismiss }) {
  const [waves, setWaves] = useState([])
  const waveId = useRef(0)
  const intervalRef = useRef(null)
  const startedRef = useRef(false)

  const addWave = (particles) => {
    const id = ++waveId.current
    setWaves(ws => [...ws, { id, particles }])
    return id
  }

  const removeWave = (id) => {
    setWaves(ws => ws.filter(w => w.id !== id))
  }

  useEffect(() => {
    if (startedRef.current) return
    startedRef.current = true

    const cx = window.innerWidth / 2
    const cy = window.innerHeight / 2

    // Initial big burst from center
    addWave(genBurst(cx, cy, 90))
    // Second burst shortly after
    setTimeout(() => addWave(genBurst(cx, cy, 70)), 900)
    // Corner bursts
    setTimeout(() => addWave([
      ...genBurst(window.innerWidth * 0.15, window.innerHeight * 0.2, 35),
      ...genBurst(window.innerWidth * 0.85, window.innerHeight * 0.2, 35),
    ]), 1800)
    // Rain starts
    setTimeout(() => addWave(genRain(22)), 2400)

    // Periodic waves for ~60s
    let elapsed = 3500
    intervalRef.current = setInterval(() => {
      elapsed += 1800
      if (elapsed > 62000) {
        clearInterval(intervalRef.current)
        return
      }
      const r = Math.random()
      if (r < 0.4) {
        const bx = window.innerWidth * (0.1 + Math.random() * 0.8)
        const by = window.innerHeight * (0.15 + Math.random() * 0.5)
        addWave(genBurst(bx, by, 40 + Math.floor(Math.random() * 30)))
      } else if (r < 0.75) {
        addWave(genRain(18 + Math.floor(Math.random() * 12)))
      } else {
        addWave([
          ...genBurst(window.innerWidth * 0.2, window.innerHeight * 0.3, 30),
          ...genBurst(window.innerWidth * 0.8, window.innerHeight * 0.3, 30),
          ...genRain(15),
        ])
      }
    }, 1800)

    return () => clearInterval(intervalRef.current)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 200 }}>
      {/* Radial glow */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at 50% 40%, rgba(251,191,36,0.15) 0%, transparent 55%)',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0.6, 0.8, 0.4] }}
        transition={{ duration: 6, times: [0, 0.1, 0.3, 0.6, 1] }}
      />

      {/* Waves */}
      {waves.map(w => (
        <Wave
          key={w.id}
          particles={w.particles}
          onDone={() => removeWave(w.id)}
        />
      ))}

      {/* Badge */}
      <motion.div
        className="absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: [0, 1.3, 1], opacity: [0, 1, 1] }}
        transition={{ duration: 0.6, times: [0, 0.5, 1], ease: 'easeOut' }}
      >
        <div
          className="text-white text-lg font-bold px-8 py-4 rounded-2xl shadow-2xl whitespace-nowrap text-center"
          style={{
            background: 'linear-gradient(135deg, #f59e0b, #f97316, #ec4899)',
            boxShadow: '0 8px 40px rgba(249,115,22,0.5)',
          }}
        >
          <div className="text-2xl mb-1">🎊 100% Complete! 🎉</div>
          <div className="text-sm font-normal opacity-90">All tasks done — amazing work!</div>
        </div>
      </motion.div>

      {/* Dismiss button — needs pointer events */}
      <div className="absolute top-5 right-5" style={{ pointerEvents: 'auto' }}>
        <button
          onClick={onDismiss}
          className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/35 backdrop-blur-sm text-white font-bold text-lg transition-colors flex items-center justify-center"
          aria-label="Dismiss celebration"
        >
          ✕
        </button>
      </div>
    </div>
  )
}
