export const metadata = {
  title: "Shipping & Returns - SneakHub",
  description:
    "Learn about SneakHub’s shipping times, delivery options, and return policies.",
};

export default function ShippingAndReturnsPage() {
  return (
    <div className="max-w-[130rem] mx-auto py-[9.6rem] px-[2rem] md:px-[4.6rem]">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Shipping & Returns
          </h1>
          <p className="text-xl text-gray-600">
            We want you to love your sneakers. Here’s how we deliver and handle
            returns with care.
          </p>
        </div>

        {/* Section: Shipping Information */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Shipping Information
          </h2>
          <p className="text-xl text-gray-700 leading-relaxed mb-6">
            We currently ship across all regions in Ghana and select West African countries. 
            Orders are processed within <strong>24 hours</strong> and delivered within 
            <strong> 2–5 business days</strong> depending on your location.
          </p>

          <ul className="list-disc pl-6 text-gray-700 text-xl space-y-3">
            <li>🚚 <strong>Standard Delivery:</strong> 2–5 working days.</li>
            <li>⚡ <strong>Express Delivery:</strong> Same-day delivery available in Accra and Kumasi for orders before 12 PM.</li>
            <li>💰 <strong>Free Shipping:</strong> Orders above ₵300 enjoy free delivery nationwide.</li>
            <li>📦 <strong>Tracking:</strong> You can track your order anytime via our Track Order page.</li>
          </ul>
        </section>

        {/* Section: Order Processing */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Order Processing
          </h2>
          <p className="text-xl text-gray-700 leading-relaxed">
            Once your order is confirmed, we’ll send you a confirmation email
            with your order details and expected delivery date. You’ll receive
            another update once your package is on its way. Please ensure your
            shipping address and phone number are correct to avoid delays.
          </p>
        </section>

        {/* Section: Returns & Exchanges */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Returns & Exchanges
          </h2>
          <p className="text-xl text-gray-700 leading-relaxed mb-6">
            We accept returns within <strong>7 days</strong> of delivery if the
            sneakers are unworn, in their original packaging, and include all
            tags. Exchanges are subject to product availability.
          </p>

          <ul className="list-disc pl-6 text-gray-700 text-xl space-y-3">
            <li>✅ Items must be in new, unused condition.</li>
            <li>📦 Include the original box and all packaging materials.</li>
            <li>💳 Refunds are processed within 3–5 business days after inspection.</li>
            <li>🔁 Exchanges can be made for a different size or color.</li>
          </ul>
        </section>

        {/* Section: How to Initiate a Return */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            How to Initiate a Return
          </h2>
          <ol className="list-decimal pl-6 text-gray-700 text-xl space-y-3">
            <li>Contact our support team at <strong>support@sneakhub.com</strong> within 7 days of delivery.</li>
            <li>Provide your order ID and reason for return.</li>
            <li>We’ll guide you through pickup or drop-off options.</li>
          </ol>
        </section>

        {/* Section: Non-Returnable Items */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Non-Returnable Items
          </h2>
          <p className="text-xl text-gray-700 leading-relaxed">
            For hygiene and quality assurance reasons, socks, insoles, and
            limited-edition sneakers cannot be returned unless defective or
            damaged upon arrival.
          </p>
        </section>

        {/* Section: Footer Note */}
        <div className="mt-16 text-center border-t pt-8">
          <p className="text-gray-600 text-xl">
            Need help with your order? Reach out to us at{" "}
            <a
              href="mailto:support@sneakhub.com"
              className="text-black font-medium hover:underline"
            >
              support@sneakhub.com
            </a>{" "}
            or visit our{" "}
            <a
              href="/contact"
              className="text-black font-medium hover:underline"
            >
              Contact Page
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
