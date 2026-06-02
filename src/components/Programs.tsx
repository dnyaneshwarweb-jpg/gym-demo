import Image from "next/image";

export default function Programs() {
  const programs = [
    {
      title: "Strength Training",
      desc: "Build muscle, increase strength, and improve performance.",
      image: "/programs/strength.jpg",
    },
    {
      title: "Weight Loss",
      desc: "Structured programs focused on fat reduction and fitness.",
      image: "/programs/weight-loss.jpg",
    },
    {
      title: "Women's Fitness",
      desc: "Specialized fitness plans designed for women.",
      image: "/programs/women-fitness.jpg",
    },
    {
      title: "Personal Training",
      desc: "One-on-one coaching tailored to your goals.",
      image: "/programs/personal-training.jpg",
    },
    {
      title: "Functional Fitness",
      desc: "Improve mobility, endurance, and athletic ability.",
      image: "/programs/functional-training.jpg",
    },
    {
      title: "Nutrition Coaching",
      desc: "Customized nutrition plans for maximum results.",
      image: "/programs/nutrition.jpg",
    },
  ];

  return (
    <section
      id="programs"
      className="bg-black py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">
          <p className="mb-4 uppercase tracking-[0.3em] text-yellow-400">
            Our Programs
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Training Programs For Every Goal
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-gray-400">
            Professional coaching programs designed to help you achieve
            strength, fat loss, performance, and long-term fitness success.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {programs.map((program) => (
            <div
              key={program.title}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 transition duration-300 hover:-translate-y-2 hover:border-yellow-500/40"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={program.image}
                  alt={program.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
              </div>

              <div className="p-8">
                <h3 className="mb-4 text-2xl font-bold">
                  {program.title}
                </h3>

                <p className="mb-6 text-gray-400">
                  {program.desc}
                </p>

                <button className="font-medium text-yellow-400 transition group-hover:translate-x-1">
                  Learn More →
                </button>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}