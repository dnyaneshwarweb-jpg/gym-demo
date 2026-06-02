export default function Pricing() {
  const plans = [
    {
      name: "Essential",
      price: "₹999",
      features: [
        "Gym Access",
        "Locker Facility",
        "Basic Support",
        "Workout Guidance",
      ],
      featured: false,
    },
    {
      name: "Pro",
      price: "₹1999",
      features: [
        "Gym Access",
        "Locker Facility",
        "Nutrition Guidance",
        "Trainer Support",
      ],
      featured: true,
    },
    {
      name: "Elite",
      price: "₹2999",
      features: [
        "Gym Access",
        "Personal Trainer",
        "Nutrition Plan",
        "Priority Support",
      ],
      featured: false,
    },
  ];

  return (
    <section className="bg-zinc-950 py-24" id="pricing">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">
          <p className="mb-4 uppercase tracking-[0.3em] text-yellow-400">
            Membership Plans
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Choose Your Fitness Journey
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-gray-400">
            Flexible membership plans designed for every fitness goal.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-3xl border p-8 transition hover:-translate-y-2 ${
                plan.featured
                  ? "border-yellow-500 bg-black"
                  : "border-white/10 bg-black"
              }`}
            >
              {plan.featured && (
                <div className="mb-6 inline-block rounded-full bg-yellow-500 px-4 py-2 text-sm font-semibold text-black">
                  Most Popular
                </div>
              )}

              <h3 className="text-3xl font-bold">{plan.name}</h3>

              <p className="mt-4 text-5xl font-extrabold text-yellow-400">
                {plan.price}
              </p>

              <p className="mt-2 text-gray-500">per month</p>

              <div className="mt-8 space-y-4">
                {plan.features.map((feature) => (
                  <div key={feature} className="text-gray-300">
                    ✓ {feature}
                  </div>
                ))}
              </div>

              <button className="mt-10 w-full rounded-full bg-yellow-500 py-4 font-semibold text-black transition hover:scale-105">
                Join Now
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}