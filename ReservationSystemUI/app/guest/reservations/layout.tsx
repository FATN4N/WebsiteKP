'use client'

import { motion } from 'framer-motion'
import { mainContentVariants } from '@/app/components/ContentVariant'
import Link from 'next/link'

export default function Layout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <motion.div
      className="grid grid-cols-1 gap-10"
      variants={mainContentVariants}
      initial="initial"
      animate="animate"
    >
      <div className="md:px-10">

        {/* === HEADER === */}
        <header className="hidden md:block mb-8">
          <h1 className="text-xl md:text-3xl text-neutral-100">
            Your <strong className="text-amber-400">Reservation History</strong>
          </h1>
          <p className="mt-2 text-neutral-400">
            Lihat detail pemesanan Anda yang akan datang dan yang telah selesai.
          </p>
        </header>

        <header className="md:hidden mb-4">
          <h1 className="text-xl text-neutral-100 leading-snug">
            Your <br />
            <strong className="text-amber-400">Reservation History</strong>
          </h1>
        </header>

        {/* === TAB NAV === */}
        <div className="border-b border-neutral-800 mb-8">
          <nav className="flex space-x-6">

            <Link
              href="/guest/reservations/willCome"
              className="
                py-3 px-1
                border-b-2 border-transparent
                text-neutral-400
                hover:text-amber-400
                hover:border-amber-400
                transition-all duration-300
              "
            >
              Akan Datang
            </Link>

            <Link
              href="/guest/reservations/Past"
              className="
                py-3 px-1
                border-b-2 border-transparent
                text-neutral-400
                hover:text-amber-400
                hover:border-amber-400
                transition-all duration-300
              "
            >
              Riwayat
            </Link>

          </nav>
        </div>

        {/* === CONTENT === */}
        <main>
          {children}
        </main>

      </div>
    </motion.div>
  )
}
