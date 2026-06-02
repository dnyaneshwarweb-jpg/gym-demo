import Image from "next/image";

export default function TransformationGallery() {
  const transformations = [
    "/transformations/transform-1.jpg",
    "/transformations/transform-2.jpg",
    "/transformations/transform-3.jpg",
    "/transformations/transform-4.jpg",
  ];

  return (
    <section className="bg-black py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">
          <p className="mb-4 uppercase tracking-[0.3em] text-yellow-400">
            Success Stories
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Real Transformations
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-gray-400">
            Dedicated effort, expert coaching and consistent results.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {transformations.map((image, index) => (
            <div
              key={index}
              className="group overflow-hidden rounded-3xl border border-white/10"
            >
              <div className="relative h-[500px]">
                <Image
                  src={image}
                  alt={`Transformation ${index + 1}`}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-110"
                />
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}