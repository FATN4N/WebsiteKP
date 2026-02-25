'use client';

import Navbar from './components/Navbar';
import BookingCard from './components/bookingCard';
import AttentionComponent from '../components/attentioncomponent';
import { ToastHandler } from '../components/toastHandler';
import AuthStateProvider from '../components/AuthContex';
import AppFooter from '../components/appfooter';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  mainContentVariants,
  thirdOpenUpVariants,
} from '../components/ContentVariant';
 
import { useEffect } from 'react';

export default function GuestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://app.sandbox.midtrans.com/snap/snap.js';
    script.setAttribute('data-client-key', 'Mid-client-cvErswi1HTuHors0');
    script.async = true;

    document.body.appendChild(script);
    return () => document.body.removeChild(script);
  }, []);

  return (
    <AuthStateProvider>
      <ToastHandler />

      <div className="relative bg-neutral-950 text-neutral-100 overflow-x-hidden">

        {/* === NAVBAR === */}
        <div className="fixed top-0 w-full z-50 p-6">
          <Navbar />
        </div>

        {/* === FLOATING BOOKING === */}
        <div className="fixed bottom-10 right-7 z-50">
          <AttentionComponent>
            <BookingCard content={"Book Now"} className="bg-gray-900 text-rose-600 px-8 py-6 rounded-xl hover:bg-rose-600 transition-colors shadow-lg shadow-gray-200"></BookingCard>
            
          </AttentionComponent>
        </div>

        {/* === HERO SECTION === */}
        <motion.section
          className="relative min-h-screen bg-fixed bg-cover bg-top pt-24"
          style={{ backgroundImage: "url('/rumah1.jpeg')" }}
          variants={mainContentVariants}
          initial="initial"
          animate="animate"
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/70" />
          <div className="absolute inset-0 bg-gradient-to-b from-amber-900/30 to-black/80" />

          {/* Hero Content */}
          <motion.div
            className="fixed inset-x-0 top-[12%] lg:top-[15%] z-10 max-w-7xl mx-auto px-6 md:px-12"
            variants={mainContentVariants}
            initial="initial"
            animate="animate"
          >
            <div className="flex flex-col gap-4 lg:gap-6">
              <span className="text-amber-400 text-sm tracking-widest uppercase">
                Dwarawati Homestay
              </span>

              <h1 className="font-heading text-4xl md:text-6xl lg:text-8xl leading-tight text-neutral-100">
                Relax with Us <br />
                <span className="text-neutral-400">
                  in Modern Serenity
                </span>
              </h1>

              <Link 
                className="
                  hidden max-w-xs lg:flex items-center justify-between gap-4 mt-4 pl-8 pr-2 py-2 rounded-full
                  bg-amber-400 text-neutral-950 font-medium
                  hover:bg-amber-300 hover:scale-105
                  transition shadow-lg 
                "  
                href="/guest/home#viewRooms"
              >
                View Rooms
                <span className="
                  flex items-center justify-center w-12 h-12 rounded-full
                  bg-neutral-950 text-amber-400
                  transition-transform
                ">
                  →
                </span>
              </Link>
            </div>
          </motion.div>

          {/* === CONTENT SECTION === */}
          <motion.div
            variants={thirdOpenUpVariants}
            initial="initial"
            animate="animate"
          >
            <div className="h-[20vh] lg:h-[70vh]" />

            <section className="
              relative z-10
              bg-neutral-900
              rounded-t-3xl lg:rounded-b-3xl
              lg:mx-16 px-6 py-10
            ">
              <hr className="mx-auto mb-10 max-w-16 border border-amber-400" />

              <div>{children}</div>

              <div className="mt-12 max-w-6xl mx-auto">
                <AppFooter />
              </div>
            </section>
          </motion.div>
        </motion.section>
      </div>
    </AuthStateProvider>
  );
}
