import Image from "next/image";

export default function MenSection() {
  const features = [
    "Muscle Growth Programs",
    "Strength Development",
    "Powerlifting Training",
    "Athletic Performance",
  ];

  return (
    <section className="bg-black py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* Image Side */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10">
            <div className="relative h-[500px]">

              <Image
                src="/men/men-performance.jpg"
                alt="Men Performance Training"
                fill
                className="object-cover transition duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

            </div>
          </div>

          {/* Content Side */}
          <div>
            <p className="mb-4 uppercase tracking-[0.3em] text-yellow-400">
              Men's Performance Zone
            </p>

            <h2 className="mb-6 text-4xl font-bold md:text-5xl">
              Built For Strength, Power & Performance
            </h2>

            <p className="mb-8 text-lg text-gray-400">
              Our men's training programs focus on building muscle,
              increasing strength, enhancing athletic ability, and
              delivering measurable results.
            </p>

            <div className="grid gap-4">
              {features.map((feature) => (
                <div
                  key={feature}
                  className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
                >
                  {feature}
                </div>
              ))}
            </div>

            <button className="mt-8 rounded-full bg-yellow-500 px-8 py-4 font-semibold text-black transition duration-300 hover:scale-105">
              Explore Men's Programs
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}