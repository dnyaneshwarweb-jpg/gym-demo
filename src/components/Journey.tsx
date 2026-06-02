export default function Journey() {
  const steps = [
    {
      number: "01",
      title: "Fitness Assessment",
      description:
        "We evaluate your current fitness level, goals, body composition, and lifestyle habits to create the perfect starting point.",
    },
    {
      number: "02",
      title: "Custom Plan",
      description:
        "Receive a personalized workout and nutrition strategy designed specifically around your goals and schedule.",
    },
    {
      number: "03",
      title: "Guided Training",
      description:
        "Train with expert coaches, track your progress, and stay motivated through structured accountability.",
    },
    {
      number: "04",
      title: "Transformation",
      description:
        "Achieve sustainable fat loss, muscle growth, improved health, and long-term fitness success.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-zinc-950 py-24">
      <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-yellow-500/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-20 text-center">
          <p className="mb-4 uppercase tracking-[0.35em] text-yellow-400">
            Transformation Journey
          </p>

          <h2 className="text-4xl font-bold md:text-6xl">
            Your Roadmap To Success
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-400">
            Every successful transformation follows a proven system.
            Our process is designed to deliver measurable results and
            long-term fitness success.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {steps.map((step) => (
            <div
              key={step.number}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-black p-8 transition duration-500 hover:-translate-y-2 hover:border-yellow-500/40"
            >
              <div className="absolute right-4 top-4 text-7xl font-black text-yellow-500/10">
                {step.number}
              </div>

              <div className="relative z-10">

                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-500 text-xl font-bold text-black">
                  {step.number}
                </div>

                <h3 className="mb-4 text-2xl font-bold">
                  {step.title}
                </h3>

                <p className="text-gray-400">
                  {step.description}
                </p>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}