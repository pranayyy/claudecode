import { useMemo } from 'react'
import { motion } from 'framer-motion'

const COLORS = [
  '#f59e0b', '#10b981', '#3b82f6', '#ef4444',
  '#8b5cf6', '#ec4899', '#f97316', '#06b6d4', '#84cc16',
]

export default function Celebration() {
  const pieces = useMemo(() =>
    Array.from({ length: 65 }, (_, i) => {
      const angle = Math.random() * Math.PI * 2
      const dist = 180 + Math.random() * 280
      const isRect = Math.random() > 0.42
      const sz = 5 + Math.random() * 8
      return {
        id: i,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist,
        rotate: Math.random() * 900 - 450,
        w: isRect ? sz * 0.55 : sz,
        h: isRect ? sz * 1.8 : sz,
        isRect,
        delay: Math.random() * 0.18,
      }
    }), [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 100 }}>

      {/* Quick radial flash at burst point */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at 50% 45%, rgba(245,158,11,0.18) 0%, transparent 45%)',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 0.35, times: [0, 0.3, 1] }}
      />

      {/* Confetti pieces */}
      {pieces.map(p => (
        <motion.div
          key={p.id}
          style={{
            position: 'absolute',
            left: '50%',
            top: '45%',
            width: p.w,
            height: p.h,
            background: p.color,
            borderRadius: p.isRect ? 2 : '50%',
            marginLeft: -p.w / 2,
            marginTop: -p.h / 2,
          }}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 1 }}
          animate={{
            x: p.x,
            y: p.y + 160,
            opacity: [1, 1, 0],
            rotate: p.rotate,
            scale: [1, 0.55],
          }}
          transition={{
            duration: 4.5,
            delay: p.delay,
            ease: [0.05, 0.5, 0.3, 1],
            opacity: { times: [0, 0.65, 1], ease: 'linear' },
          }}
        />
      ))}

      {/* "Task complete" badge */}
      <motion.div
        className="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: [0, 1.25, 1, 1, 0.85], opacity: [0, 1, 1, 1, 0] }}
        transition={{ duration: 4.5, times: [0, 0.08, 0.18, 0.72, 1], ease: 'easeOut' }}
      >
        <div className="bg-emerald-500 text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-xl shadow-emerald-500/40 whitespace-nowrap">
          🎉 Task Complete!
        </div>
      </motion.div>
    </div>
  )
}
