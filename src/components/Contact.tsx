export default function Contact() {
  return (
    <section id="contact" className="bg-black py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">
          <p className="mb-4 uppercase tracking-[0.3em] text-yellow-400">
            Contact Us
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Start Your Fitness Journey Today
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">

          {/* Contact Info */}
          <div>
            <h3 className="mb-8 text-3xl font-bold">
              Get In Touch
            </h3>

            <div className="space-y-6">

              <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
                <h4 className="mb-2 font-semibold text-yellow-400">
                  Phone
                </h4>
                <p className="text-gray-400">
                  +91 98765 43210
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
                <h4 className="mb-2 font-semibold text-yellow-400">
                  Email
                </h4>
                <p className="text-gray-400">
                  info@eliteforgefitness.com
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
                <h4 className="mb-2 font-semibold text-yellow-400">
                  Working Hours
                </h4>
                <p className="text-gray-400">
                  5:00 AM – 11:00 PM
                </p>
              </div>

            </div>
          </div>

          {/* Form */}
          <div className="rounded-3xl border border-white/10 bg-zinc-900 p-8">

            <div className="grid gap-6">

              <input
                type="text"
                placeholder="Full Name"
                className="rounded-xl border border-white/10 bg-black p-4 outline-none"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="rounded-xl border border-white/10 bg-black p-4 outline-none"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="rounded-xl border border-white/10 bg-black p-4 outline-none"
              />

              <textarea
                rows={5}
                placeholder="Your Fitness Goal"
                className="rounded-xl border border-white/10 bg-black p-4 outline-none"
              />

              <button className="rounded-full bg-yellow-500 py-4 font-semibold text-black transition hover:scale-105">
                Send Inquiry
              </button>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}