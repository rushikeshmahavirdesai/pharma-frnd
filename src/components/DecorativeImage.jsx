import { motion } from 'framer-motion'

export default function DecorativeImage({ src, alt = '', className = '', animate = true }) {
  const Img = animate ? motion.img : 'img'
  const motionProps = animate
    ? {
        initial: { opacity: 0, scale: 0.95 },
        whileInView: { opacity: 1, scale: 1 },
        viewport: { once: true },
        transition: { duration: 0.6 },
      }
    : {}

  return (
    <Img
      src={src}
      alt={alt}
      className={`w-full h-auto ${className}`}
      loading="lazy"
      {...motionProps}
    />
  )
}
