"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">

      {/* Background Image */}
      <Image
        src="/hero/hero-bg.jpg"
        alt="EliteForge Fitness"
        fill
        priority
        className="object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Premium Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black" />

      {/* Gold Glow */}
      <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-500/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 text-center">

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 uppercase tracking-[0.35em] text-yellow-400"
        >
          Premium Fitness Experience
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6 text-5xl font-extrabold leading-tight md:text-7xl"
        >
          Train Hard.
          <br />
          Transform Completely.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mx-auto mb-10 max-w-2xl text-lg text-gray-300"
        >
          Elite fitness coaching for men and women with world-class equipment,
          certified trainers and transformation-focused programs.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <button className="rounded-full bg-yellow-500 px-8 py-4 font-semibold text-black transition duration-300 hover:scale-105">
            Start Free Trial
          </button>

          <button className="rounded-full border border-white/20 px-8 py-4 font-semibold text-white transition duration-300 hover:bg-white hover:text-black">
            Explore Programs
          </button>
        </motion.div>

        {/* Stats Cards */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
            <h3 className="text-3xl font-bold text-yellow-400">
              500+
            </h3>
            <p className="mt-2 text-gray-300">
              Active Members
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
            <h3 className="text-3xl font-bold text-yellow-400">
              15+
            </h3>
            <p className="mt-2 text-gray-300">
              Expert Trainers
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
            <h3 className="text-3xl font-bold text-yellow-400">
              10+
            </h3>
            <p className="mt-2 text-gray-300">
              Years Experience
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}