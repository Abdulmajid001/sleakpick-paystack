export const metadata = {
  title: "About Us",
};

export default function AboutPage() {
  return (
    <div className="max-w-[130rem] mx-auto py-[9.6rem] px-[2rem] md:px-[4.6rem] min-h-[60vh]">
      {/* Story Section */}
      <section className="px-6 sm:px-12">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6 text-gray-900">Our Story</h2>
            <p className="text-xl text-gray-700 leading-relaxed mb-4">
              SneakHub started with a simple mission — to give students access
              to high-quality, stylish sneakers at prices that actually make
              sense.
            </p>
            <p className="text-xl text-gray-700 leading-relaxed">
              What began as a small sneaker project quickly became a trusted
              store for graduation-day footwear, serving hundreds of students
              with comfort, confidence, and style.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-10 px-6 sm:px-12">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-gray-900">Our Mission</h2>
          <p className="text-xl text-gray-700 leading-relaxed max-w-3xl">
            We believe every student deserves to step into their graduation day
            with confidence. That’s why we focus on comfort, durability, and
            premium design — without the unfair price tags. Our mission is to
            elevate student style, one sneaker at a time.
          </p>

          <div className="grid sm:grid-cols-3 gap-2 mt-6">
            <div className="p-6">
              <h3 className="text-2xl font-semibold">👟 Quality First</h3>
              <p className="text-lg text-gray-700">
                We source sneakers that combine durability with modern styling.
              </p>
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-semibold">🎓 Student Focused</h3>
              <p className="text-lg text-gray-700">
                Designed for students preparing for big moments like graduation.
              </p>
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-semibold">💰 Fair Pricing</h3>
              <p className="text-lg text-gray-700">
                Premium looks without premium pricing — always accessible.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-10 px-6 sm:px-12">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-10 text-gray-900">
            What We Value
          </h2>

          <ul className="space-y-8">
            <li className="flex gap-4">
              <span className="text-3xl">⭐</span>
              <p className="text-xl text-gray-700 leading-relaxed">
                <strong className="text-gray-900">Authenticity:</strong> You
                deserve real quality, not fakes — every pair is verified and
                sourced responsibly.
              </p>
            </li>

            <li className="flex gap-4">
              <span className="text-3xl">📦</span>
              <p className="text-xl text-gray-700 leading-relaxed">
                <strong className="text-gray-900">Fast Delivery:</strong> We
                understand deadlines — especially graduation — so we deliver
                quickly and reliably.
              </p>
            </li>

            <li className="flex gap-4">
              <span className="text-3xl">❤️</span>
              <p className="text-xl text-gray-700 leading-relaxed">
                <strong className="text-gray-900">Customer Care:</strong> We
                support you from selection to unboxing, ensuring your experience
                is smooth and stress-free.
              </p>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
