export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-zinc-950">
      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-12 md:grid-cols-4">

          {/* Brand */}
          <div>
            <h3 className="mb-4 text-2xl font-bold text-white">
              ELITEFORGE
            </h3>

            <p className="text-gray-400">
              Premium fitness coaching, modern equipment, and real
              transformation programs for men and women.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-lg font-semibold text-yellow-400">
              Quick Links
            </h4>

            <ul className="space-y-2 text-gray-400">
              <li>About</li>
              <li>Programs</li>
              <li>Pricing</li>
              <li>Contact</li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="mb-4 text-lg font-semibold text-yellow-400">
              Programs
            </h4>

            <ul className="space-y-2 text-gray-400">
              <li>Strength Training</li>
              <li>Weight Loss</li>
              <li>Women's Fitness</li>
              <li>Personal Training</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-lg font-semibold text-yellow-400">
              Contact
            </h4>

            <ul className="space-y-2 text-gray-400">
              <li>+91 98765 43210</li>
              <li>info@eliteforgefitness.com</li>
              <li>Open 5 AM - 11 PM</li>
            </ul>
          </div>

        </div>

       <div className="mt-8 border-t border-white/10 pt-6 text-center text-sm text-gray-500">
            © 2026 EliteForge Fitness. All Rights Reserved.
       <br />
            Designed & Developed by{" "}
       <span className="font-semibold tracking-wide text-yellow-400">
        DnyanuX
      </span>
    </div>

      </div>
    </footer>
  );
}
