'use client'

import { motion } from 'framer-motion'
import clsx from 'clsx'

type LocCardProps = {
  className?: string
  backgroundImage?: string
  title?: string
  description?: string
  footer?: string
}

export default function LocCard({
  className,
  backgroundImage = "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=2070",
  title = "Title",
  description = "Description",
  footer = "Footer",
}: LocCardProps) {

  const mainContentVariants = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  }

  return (
    <motion.div
      variants={mainContentVariants}
      initial="initial"
      animate="animate"
      className={clsx(
        `
        group relative h-full flex-1 flex-grow
        rounded-xl overflow-hidden
        bg-center bg-cover
        transition-all duration-500
        hover:flex-grow-[5]
        `,
        className
      )}
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

      {/* Content */}
      <div className="
        relative z-10 h-full
        flex flex-col justify-end
        p-4
        opacity-0 translate-y-4
        group-hover:opacity-100 group-hover:translate-y-0
        transition-all duration-500
      ">
        <h3 className="text-lg font-semibold text-amber-400">
          {title}
        </h3>

        <p className="mt-1 text-sm text-neutral-200">
          {description}
        </p>

        <span className="mt-2 text-xs uppercase tracking-widest text-neutral-400">
          {footer}
        </span>
      </div>
    </motion.div>
  )
}
