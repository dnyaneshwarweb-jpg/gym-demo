"use client";

import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <Image
            src="/logo/logo.png"
            alt="EliteForge Logo"
            width={50}
            height={50}
            className="h-12 w-12 object-contain"
            priority
          />

          <span className="text-2xl font-bold tracking-wider text-white">
            ELITEFORGE
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden items-center gap-8 text-sm text-gray-300 md:flex">
          <a
            href="#about"
            className="transition hover:text-yellow-400"
          >
            About
          </a>

          <a
            href="#programs"
            className="transition hover:text-yellow-400"
          >
            Programs
          </a>

          <a
            href="#trainers"
            className="transition hover:text-yellow-400"
          >
            Trainers
          </a>

          <a
            href="#pricing"
            className="transition hover:text-yellow-400"
          >
            Pricing
          </a>

          <a
            href="#contact"
            className="transition hover:text-yellow-400"
          >
            Contact
          </a>
        </div>

        {/* CTA Button */}
        <button className="rounded-full border border-yellow-500 px-5 py-2 text-sm font-semibold text-yellow-400 transition duration-300 hover:bg-yellow-500 hover:text-black">
          Join Now
        </button>

      </div>
    </nav>
  );
}