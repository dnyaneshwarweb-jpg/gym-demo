import Image from "next/image";

export default function About() {
  const features = [
    "World-Class Equipment",
    "Certified Trainers",
    "Personalized Programs",
    "Nutrition Guidance",
    "Women's Fitness Support",
    "Transformation Tracking",
  ];

  return (
    <section
      id="about"
      className="py-24 bg-gradient-to-b from-black to-zinc-950"
    >
      <div className="mx-auto max-w-7xl px-6">

        <div className="grid gap-12 lg:grid-cols-2 items-center">

          {/* Left Side */}
          <div className="relative">

            <div className="relative h-[500px] overflow-hidden rounded-3xl border border-white/10">

              <Image
                src="/about/about-gym.jpg"
                alt="EliteForge Gym"
                fill
                className="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

            </div>

            <div className="absolute -bottom-6 -right-6 rounded-2xl border border-yellow-500/20 bg-black p-6">
              <h3 className="text-3xl font-bold text-yellow-400">10+</h3>
              <p className="text-gray-400">Years of Excellence</p>
            </div>

          </div>

          {/* Right Side */}
          <div>
            <p className="mb-4 uppercase tracking-[0.3em] text-yellow-400">
              About EliteForge
            </p>

            <h2 className="mb-6 text-4xl font-bold md:text-5xl">
              Built For People Who Want Real Results
            </h2>

            <p className="mb-8 text-lg text-gray-400">
              EliteForge Fitness combines modern equipment, expert coaching,
              and proven transformation programs to help members achieve
              sustainable fitness goals in a motivating environment.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              {features.map((feature) => (
                <div
                  key={feature}
                  className="rounded-xl border border-white/10 bg-white/5 p-4"
                >
                  {feature}
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}