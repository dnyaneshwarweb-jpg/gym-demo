export default function CTA() {
  return (
    <section className="relative overflow-hidden py-24">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/10 via-transparent to-yellow-500/10" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="rounded-3xl border border-yellow-500/20 bg-zinc-900 p-12 text-center">

          <p className="mb-4 uppercase tracking-[0.3em] text-yellow-400">
            Start Today
          </p>

          <h2 className="mb-6 text-4xl font-bold md:text-6xl">
            Ready To Transform
            <br />
            Your Life?
          </h2>

          <p className="mx-auto mb-10 max-w-2xl text-lg text-gray-400">
            Join EliteForge Fitness and begin your journey toward strength,
            confidence, and lasting results.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button className="rounded-full bg-yellow-500 px-8 py-4 font-semibold text-black transition hover:scale-105">
              Start Free Trial
            </button>

            <button className="rounded-full border border-white/20 px-8 py-4 font-semibold transition hover:bg-white hover:text-black">
              Contact Us
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}