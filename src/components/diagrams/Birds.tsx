import { motion } from 'motion/react'

/** A simple geometric sparrow. `flying` lifts it and flaps the wing. */
export function Sparrow({ flying }: { flying?: boolean }) {
  return (
    <motion.svg
      viewBox="0 0 64 52"
      width={58}
      height={47}
      aria-hidden
      animate={flying ? { y: [0, -16, -12, -16], x: [0, 4, 6, 4] } : { y: 0, x: 0 }}
      transition={flying ? { duration: 1.6, delay: 0.5, ease: 'easeInOut' } : { duration: 0.5 }}
    >
      {/* tail */}
      <path d="M8 30 L0 24 L2 34 Z" fill="#8a6a4f" />
      {/* body */}
      <ellipse cx="28" cy="31" rx="20" ry="14" fill="#b88a63" />
      <ellipse cx="31" cy="36" rx="13" ry="8" fill="#e9d6bf" />
      {/* head */}
      <circle cx="46" cy="20" r="10" fill="#9a7252" />
      <circle cx="49" cy="18" r="1.8" fill="#0a0f1d" />
      <path d="M55 20 L63 22 L55 24 Z" fill="#f4b250" />
      {/* wing */}
      <motion.path
        d="M18 26 Q28 14 40 24 Q30 32 18 26 Z"
        fill="#7a5a40"
        style={{ originX: '40px', originY: '24px' }}
        animate={flying ? { rotate: [0, -28, 10, -28, 10, -20] } : { rotate: 0 }}
        transition={{ duration: 1.6, delay: 0.5 }}
      />
      {/* legs */}
      {!flying && <path d="M24 44 v6 M32 44 v6" stroke="#f4b250" strokeWidth="2" strokeLinecap="round" />}
    </motion.svg>
  )
}

/** A simple geometric penguin. */
export function Penguin({ mood }: { mood?: 'error' | 'swim' }) {
  return (
    <motion.svg
      viewBox="0 0 52 60"
      width={44}
      height={51}
      aria-hidden
      animate={mood === 'error' ? { rotate: [0, -8, 8, -6, 0] } : { rotate: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
    >
      <ellipse cx="26" cy="33" rx="18" ry="24" fill="#1c2436" stroke="#3a4560" strokeWidth="1.5" />
      <ellipse cx="26" cy="38" rx="11" ry="17" fill="#eef1f7" />
      <circle cx="20" cy="20" r="2" fill="#0a0f1d" />
      <circle cx="32" cy="20" r="2" fill="#0a0f1d" />
      <path d="M22 25 L26 30 L30 25 Z" fill="#f4b250" />
      <path d="M8 30 Q2 40 8 46" stroke="#1c2436" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M44 30 Q50 40 44 46" stroke="#1c2436" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M18 57 h6 M28 57 h6" stroke="#f4b250" strokeWidth="3" strokeLinecap="round" />
      {mood === 'swim' && (
        <motion.path
          d="M2 58 Q9 53 16 58 T30 58 T44 58 T52 58"
          stroke="#5cc8ff"
          strokeWidth="2"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        />
      )}
    </motion.svg>
  )
}
