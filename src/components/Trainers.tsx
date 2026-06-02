import Image from "next/image";

export default function Trainers() {
  const trainers = [
    {
      name: "Michael Anderson",
      role: "Head Fitness Coach",
      experience: "10+ Years Experience",
      image: "/trainers/trainer-1.jpg",
    },
    {
      name: "David Carter",
      role: "Strength Specialist",
      experience: "8+ Years Experience",
      image: "/trainers/trainer-2.jpg",
    },
    {
      name: "Sophia Wilson",
      role: "Women's Fitness Expert",
      experience: "7+ Years Experience",
      image: "/trainers/trainer-3.jpg",
    },
  ];

  return (
    <section
      id="trainers"
      className="bg-zinc-950 py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">
          <p className="mb-4 uppercase tracking-[0.3em] text-yellow-400">
            Expert Trainers
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Meet Our Professional Coaches
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-gray-400">
            Our certified trainers are committed to helping you achieve
            your fitness goals with expert guidance and personalized support.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {trainers.map((trainer) => (
            <div
              key={trainer.name}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-black transition duration-300 hover:-translate-y-2 hover:border-yellow-500/40"
            >
              <div className="relative h-80 overflow-hidden">
                <Image
                  src={trainer.image}
                  alt={trainer.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-bold">
                  {trainer.name}
                </h3>

                <p className="mt-2 text-yellow-400">
                  {trainer.role}
                </p>

                <p className="mt-4 text-gray-400">
                  {trainer.experience}
                </p>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}