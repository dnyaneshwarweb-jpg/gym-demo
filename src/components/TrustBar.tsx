export default function TrustBar() {
  const items = [
    "Certified Trainers",
    "Modern Equipment",
    "Women's Programs",
    "Personal Coaching",
    "Nutrition Plans",
    "Transformation Support",
  ];

  return (
    <section className="border-y border-white/10 bg-zinc-950 py-4">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-6 px-6 text-sm text-gray-400">
        {items.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </section>
  );
}