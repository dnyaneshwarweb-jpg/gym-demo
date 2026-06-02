import Image from "next/image";

export default function Equipment() {
  const equipment = [
    {
      title: "Cardio Zone",
      image: "/equipment/cardio-zone.jpg",
    },
    {
      title: "Free Weight Area",
      image: "/equipment/free-weight-area.jpg",
    },
    {
      title: "Strength Machines",
      image: "/equipment/strength-machines.jpg",
    },
    {
      title: "Functional Training",
      image: "/equipment/functional-training.jpg",
    },
    {
      title: "Recovery Area",
      image: "/equipment/recovery-area.jpg",
    },
    {
      title: "Stretch & Mobility Zone",
      image: "/equipment/stretch-zone.jpg",
    },
  ];

  return (
    <section className="bg-black py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">
          <p className="mb-4 uppercase tracking-[0.3em] text-yellow-400">
            Premium Equipment
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Train With World-Class Equipment
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-gray-400">
            Experience modern fitness equipment designed to maximize
            performance, safety, and results.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {equipment.map((item) => (
            <div
              key={item.title}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 transition duration-300 hover:-translate-y-2 hover:border-yellow-500/40"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-3 text-gray-400">
                  Premium-grade equipment maintained for optimal training
                  experience.
                </p>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}