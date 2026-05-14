import { useState, useRef, useCallback, useEffect } from 'react'

function randomPoint() {
  const pad = 120
  return {
    x: pad + Math.random() * (window.innerWidth - pad * 2),
    y: pad + Math.random() * (window.innerHeight - pad * 2),
  }
}

export function useCarPosition() {
  const cx = window.innerWidth / 2
  const cy = window.innerHeight / 2

  const [target, setTarget] = useState({ x: cx, y: cy })
  const [rotation, setRotation] = useState(0)
  const [duration, setDuration] = useState(0)

  const currentRef = useRef({ x: cx, y: cy })
  const rotRef = useRef(0)
  const timerRef = useRef(null)
  const moveRef = useRef(null)

  const moveTo = useCallback((x, y) => {
    const { x: fx, y: fy } = currentRef.current
    const dx = x - fx
    const dy = y - fy

    if (Math.abs(dx) < 2 && Math.abs(dy) < 2) {
      clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => {
        const p = randomPoint()
        moveRef.current?.(p.x, p.y)
      }, 800)
      return
    }

    const raw = Math.atan2(dy, dx) * (180 / Math.PI) + 90
    const prev = rotRef.current
    const diff = ((raw - (prev % 360) + 540) % 360) - 180
    const newRot = prev + diff
    const dist = Math.sqrt(dx * dx + dy * dy)
    const dur = Math.min(Math.max(dist / 320, 0.6), 4)

    currentRef.current = { x, y }
    rotRef.current = newRot
    setTarget({ x, y })
    setRotation(newRot)
    setDuration(dur)

    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      const p = randomPoint()
      moveRef.current?.(p.x, p.y)
    }, dur * 1000 + 400 + Math.random() * 900)
  }, [])

  moveRef.current = moveTo

  useEffect(() => {
    const t = setTimeout(() => {
      const p = randomPoint()
      moveRef.current?.(p.x, p.y)
    }, 700)
    return () => {
      clearTimeout(t)
      clearTimeout(timerRef.current)
    }
  }, [])

  const onCarClick = useCallback((e) => {
    const tag = e.target.tagName.toLowerCase()
    if (['button', 'input', 'textarea', 'select', 'a', 'label'].includes(tag)) return
    clearTimeout(timerRef.current)
    moveTo(e.clientX, e.clientY)
  }, [moveTo])

  return { target, rotation, duration, onCarClick }
}
