export default function Stats() {
  const stats = [
    { number: "500+", label: "Active Members" },
    { number: "15+", label: "Expert Trainers" },
    { number: "10+", label: "Years Experience" },
    { number: "95%", label: "Client Satisfaction" },
  ];

  return (
    <section className="py-20">
      <div className="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-white/10 bg-zinc-900 p-8 text-center"
          >
            <h3 className="text-4xl font-bold text-yellow-400">
              {stat.number}
            </h3>
            <p className="mt-3 text-gray-400">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}