import Image from "next/image";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Rahul Sharma",
      result: "Lost 12kg in 4 Months",
      image: "/testimonials/member-1.jpg",
      review:
        "The trainers and personalized workout plans completely transformed my fitness journey.",
    },
    {
      name: "Priya Patel",
      result: "Body Toning & Strength",
      image: "/testimonials/member-2.jpg",
      review:
        "The women's fitness program helped me gain confidence and achieve amazing results.",
    },
    {
      name: "Amit Verma",
      result: "Muscle Gain Transformation",
      image: "/testimonials/member-3.jpg",
      review:
        "Professional coaching, great atmosphere, and excellent equipment. Highly recommended.",
    },
  ];

  return (
    <section className="bg-black py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">
          <p className="mb-4 uppercase tracking-[0.3em] text-yellow-400">
            Success Stories
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            What Our Members Say
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-gray-400">
            Real people. Real transformations. Real results.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">

          {testimonials.map((item) => (
            <div
              key={item.name}
              className="rounded-3xl border border-white/10 bg-zinc-900 p-8 transition duration-300 hover:-translate-y-2 hover:border-yellow-500/40"
            >
              <div className="mb-6 flex items-center gap-4">

                <div className="relative h-16 w-16 overflow-hidden rounded-full">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-bold">
                    {item.name}
                  </h3>

                  <p className="text-yellow-400">
                    {item.result}
                  </p>
                </div>

              </div>

              <div className="mb-4 text-3xl text-yellow-400">
                ★★★★★
              </div>

              <p className="text-gray-400">
                {item.review}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}