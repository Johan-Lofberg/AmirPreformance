'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const brands = ['NIKE', 'MYPROTEIN', 'LULULEMON', 'EQUINOX']

// Duplicate brands enough times to fill the marquee seamlessly
const track = [...brands, ...brands, ...brands, ...brands, ...brands, ...brands, ...brands, ...brands]

const rows = [
  { direction: -1, duration: 20, yOffset: '0%',   parallaxRange: [0, -60] },
  { direction:  1, duration: 25, yOffset: '0%',   parallaxRange: [0,  40] },
  { direction: -1, duration: 18, yOffset: '0%',   parallaxRange: [0, -80] },
]

function MarqueeRow({ direction, duration, parallaxRange, scrollYProgress }) {
  // Base infinite scroll: moves one full "half" of the track width
  const baseAnimate = direction === -1
    ? { x: ['0%', '-50%'] }
    : { x: ['-50%', '0%'] }

  // Scroll-driven parallax nudge layered on top
  const parallaxX = useTransform(scrollYProgress, [0, 1], parallaxRange)

  return (
    <motion.div style={{ x: parallaxX }} className="relative w-full overflow-hidden">
      <motion.div
        className="flex gap-16 w-max"
        animate={baseAnimate}
        transition={{
          duration,
          ease: 'linear',
          repeat: Infinity,
          repeatType: 'loop',
        }}
      >
        {track.map((brand, i) => (
          <span
            key={i}
            className="font-headline text-2xl md:text-3xl font-bold tracking-tighter text-white opacity-50 whitespace-nowrap select-none"
          >
            {brand}
          </span>
        ))}
      </motion.div>
    </motion.div>
  )
}

export default function Sponsors() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  return (
    <section
      ref={sectionRef}
      id="sponsors"
      className="relative bg-[#030712] py-20 border-y border-white/5 overflow-hidden"
    >
      {/* Heading */}
      <p className="text-center text-xs uppercase tracking-[0.4em] text-white/20 mb-12 font-label">
        Trusted by
      </p>

      {/* Diagonal rows container — rotated as a group */}
      <div
        className="relative flex flex-col gap-8"
        style={{ transform: 'rotate(-12deg) scaleX(1.3)', transformOrigin: 'center center' }}
      >
        {rows.map((row, i) => (
          <MarqueeRow
            key={i}
            direction={row.direction}
            duration={row.duration}
            parallaxRange={row.parallaxRange}
            scrollYProgress={scrollYProgress}
          />
        ))}
      </div>

      {/* Top fade */}
      <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-[#030712] to-transparent pointer-events-none z-10" />
      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#030712] to-transparent pointer-events-none z-10" />
      {/* Left fade */}
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#030712] to-transparent pointer-events-none z-10" />
      {/* Right fade */}
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#030712] to-transparent pointer-events-none z-10" />
    </section>
  )
}
