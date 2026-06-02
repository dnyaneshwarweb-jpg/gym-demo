import Image from "next/image";

export default function WomenSection() {
  const features = [
    "Weight Loss Programs",
    "Body Toning & Sculpting",
    "Strength & Conditioning",
    "Women's Wellness Training",
  ];

  return (
    <section className="bg-zinc-950 py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* Content Side */}
          <div>
            <p className="mb-4 uppercase tracking-[0.3em] text-yellow-400">
              Women's Fitness Zone
            </p>

            <h2 className="mb-6 text-4xl font-bold md:text-5xl">
              Empowering Women Through Fitness
            </h2>

            <p className="mb-8 text-lg text-gray-400">
              Our women's fitness programs are designed to improve strength,
              confidence, endurance, and overall wellness with expert guidance
              and personalized support.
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
              Explore Women's Programs
            </button>
          </div>

          {/* Image Side */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10">
            <div className="relative h-[500px]">

              <Image
                src="/women/women-fitness.jpg"
                alt="Women's Fitness Training"
                fill
                className="object-cover transition duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}