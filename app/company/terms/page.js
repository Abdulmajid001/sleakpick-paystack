import Heading from "@/app/_components/Heading";

export const metadata = {
  title: "Terms and Condition",
};

export default function TermsAndConditions() {
  return (
    <div className="max-w-[130rem] mx-auto py-[9.6rem] px-[2rem] md:px-[4.6rem] min-h-[60vh]">
      <div className="max-w-[90rem] m-auto">
        {/* Page Heading */}
        <Heading
          h="Terms & Conditions"
          // p="Please read these terms carefully before using our platform"
          hClass="text-brand-dark "
          pClass="text-gray-700"
        />

        {/* Content Card */}
        <div className="px-2 md:px-8 text-xl space-y-8 text-left">
          <div>
            <h2 className="font-semibold text-gray-800 mb-2">
              1. Introduction
            </h2>
            <p className="text-gray-700 leading-relaxed">
              These Terms and Conditions govern your use of our sneaker store,
              website, and services. By accessing or purchasing from our
              platform, you agree to be bound by these terms.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-gray-800 mb-2">2. Eligibility</h2>
            <p className="text-gray-700 leading-relaxed">
              You must be at least 18 years old or have parental consent to use
              this platform. You agree to provide accurate and complete
              information during account registration and checkout.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-gray-800 mb-2">
              3. Orders & Payments
            </h2>
            <p className="text-gray-700 leading-relaxed">
              All orders are subject to availability and confirmation. Prices
              are displayed clearly and may change without prior notice.
              Payments must be completed before orders are processed.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-gray-800 mb-2">
              4. Shipping & Returns
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Delivery timelines may vary based on location. Returns are
              accepted only within the specified return window and must meet our
              return policy conditions.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-gray-800 mb-2">
              5. Intellectual Property
            </h2>
            <p className="text-gray-700 leading-relaxed">
              All content, logos, product images, and branding belong to their
              respective owners and may not be reused without permission.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-gray-800 mb-2">
              6. Limitation of Liability
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We are not liable for any indirect, incidental, or consequential
              damages arising from the use of our platform or products.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-gray-800 mb-2">
              7. Changes to Terms
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We reserve the right to update these Terms and Conditions at any
              time. Continued use of the platform implies acceptance of any
              changes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
