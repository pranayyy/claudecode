import { motion } from 'framer-motion'

const W = 42
const H = 76

function VintageCar({ darkMode }) {
  const headlightColor = darkMode ? '#fef08a' : '#fef9c3'
  const wheels = [[4, 23], [38, 23], [4, 52], [38, 52]]

  return (
    <svg width={W} height={H} viewBox="0 0 42 76" fill="none">
      {/* Ground shadow */}
      <ellipse cx="21" cy="74" rx="15" ry="3.5" fill="rgba(0,0,0,0.25)" />

      {/* Rear wide section (for fins) */}
      <rect x="5" y="44" width="32" height="16" rx="6" fill="#0f766e" />

      {/* Main body */}
      <rect x="7" y="9" width="28" height="50" rx="10" fill="#0f766e" />

      {/* Tail fins */}
      <path d="M5,46 L1,64 L7,57 L6,46 Z" fill="#0d6b63" />
      <path d="M37,46 L41,64 L35,57 L36,46 Z" fill="#0d6b63" />
      {/* Fin highlight */}
      <path d="M2,62 L5,54 L6,56 Z" fill="#14b8a6" opacity="0.4" />
      <path d="M40,62 L37,54 L36,56 Z" fill="#14b8a6" opacity="0.4" />

      {/* Roof/cabin */}
      <rect x="11" y="17" width="20" height="24" rx="5" fill="#0d6b63" />

      {/* Windshield */}
      <rect x="12" y="15" width="18" height="12" rx="3" fill="#bae6fd" opacity="0.88" />
      {/* Windshield glare */}
      <rect x="13" y="16" width="6" height="4" rx="1.5" fill="white" opacity="0.25" />

      {/* Rear window */}
      <rect x="13" y="37" width="16" height="8" rx="3" fill="#bae6fd" opacity="0.65" />

      {/* Chrome front bumper */}
      <rect x="11" y="6" width="20" height="4" rx="2" fill="#cbd5e1" />
      <rect x="13" y="7" width="16" height="2" rx="1" fill="#f1f5f9" opacity="0.9" />

      {/* Chrome rear bumper */}
      <rect x="9" y="59" width="24" height="4" rx="2" fill="#cbd5e1" />
      <rect x="11" y="60" width="20" height="2" rx="1" fill="#f1f5f9" opacity="0.9" />

      {/* Round headlights (classic) */}
      <circle cx="14.5" cy="10" r="3.5" fill="#1e293b" />
      <circle cx="14.5" cy="10" r="2.5" fill={headlightColor} />
      <circle cx="14.5" cy="10" r="1" fill="white" opacity="0.6" />

      <circle cx="27.5" cy="10" r="3.5" fill="#1e293b" />
      <circle cx="27.5" cy="10" r="2.5" fill={headlightColor} />
      <circle cx="27.5" cy="10" r="1" fill="white" opacity="0.6" />

      {/* Taillights */}
      <rect x="9" y="54" width="8" height="5" rx="2.5" fill="#f87171" />
      <rect x="25" y="54" width="8" height="5" rx="2.5" fill="#f87171" />
      {/* Taillight shine */}
      <rect x="10" y="55" width="3" height="2" rx="1" fill="#fca5a5" opacity="0.7" />
      <rect x="26" y="55" width="3" height="2" rx="1" fill="#fca5a5" opacity="0.7" />

      {/* Whitewall tires */}
      {wheels.map(([cx, cy], i) => (
        <g key={i}>
          <ellipse cx={cx} cy={cy} rx="4.2" ry="6" fill="#1e293b" />
          <ellipse cx={cx} cy={cy} rx="2.8" ry="4.5" fill="#f1f5f9" />
          <ellipse cx={cx} cy={cy} rx="1.8" ry="3.2" fill="#475569" />
          <circle cx={cx} cy={cy} r="0.9" fill="#94a3b8" />
        </g>
      ))}

      {/* Hood ornament (chrome) */}
      <rect x="19.5" y="7" width="3" height="5.5" rx="1.5" fill="#cbd5e1" />
      <circle cx="21" cy="7" r="1.2" fill="#e2e8f0" />

      {/* Chrome side trim */}
      <line x1="7" y1="33" x2="35" y2="33" stroke="#cbd5e1" strokeWidth="1.5" opacity="0.45" />

      {/* Body crease highlight */}
      <path d="M8,20 Q21,18 34,20" stroke="#14b8a6" strokeWidth="0.8" opacity="0.4" fill="none" />
    </svg>
  )
}

export default function CarScene({ target, rotation, duration, darkMode }) {
  return (
    <motion.div
      className="fixed pointer-events-none"
      style={{ left: 0, top: 0, zIndex: 15 }}
      initial={{ x: target.x - W / 2, y: target.y - H / 2, rotate: 0 }}
      animate={{ x: target.x - W / 2, y: target.y - H / 2, rotate: rotation }}
      transition={{ duration, ease: [0.4, 0, 0.2, 1] }}
    >
      {/* Headlight beams – inside container so they rotate with the car */}
      {darkMode && (
        <div
          style={{
            position: 'absolute',
            left: W / 2,
            top: 0,
            width: 70,
            height: 100,
            transform: 'translate(-50%, -95%)',
            background:
              'radial-gradient(ellipse at 50% 100%, rgba(254,240,138,0.45) 0%, rgba(254,240,138,0.1) 45%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
      )}

      {/* Exhaust puff */}
      <motion.div
        style={{
          position: 'absolute',
          left: W / 2,
          top: H + 4,
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: darkMode ? 'rgba(148,163,184,0.35)' : 'rgba(100,116,139,0.25)',
          transform: 'translateX(-50%)',
          pointerEvents: 'none',
        }}
        animate={{ y: [0, -18, -28], opacity: [0.5, 0.25, 0], scale: [0.5, 1.2, 1.8] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: 'easeOut' }}
      />

      <VintageCar darkMode={darkMode} />
    </motion.div>
  )
}
