export const metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-[130rem] mx-auto py-[9.6rem] px-[2rem] md:px-[4.6rem] min-h-[60vh]">
      {/* Page Header */}
      <div className="mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4">Privacy Policy</h1>
        <p className="text-gray-600 text-lg leading-relaxed">
          Last updated: November 1, 2025
        </p>
      </div>

      <div className="space-y-12 text-gray-700 leading-relaxed text-lg">
        {/* Section 1 */}
        <section>
          <h2 className="text-2xl font-semibold mb-3">1. Introduction</h2>
          <p>
            At <span className="font-semibold">SneakHub</span>, your privacy is
            important to us. This Privacy Policy explains how we collect, use,
            store, and protect your personal information whenever you visit our
            website or make a purchase from us.
          </p>
          <p className="mt-3">
            By using our services, you agree to the terms outlined in this
            policy.
          </p>
        </section>

        {/* Section 2 */}
        <section>
          <h2 className="text-2xl font-semibold mb-3">
            2. Information We Collect
          </h2>
          <p className="mb-3">We collect the following types of information:</p>

          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Personal Information:</strong> Name, email, phone number,
              shipping address, WhatsApp contact, and account details.
            </li>
            <li>
              <strong>Order Information:</strong> Items purchased, payment
              status, transaction details.
            </li>
            <li>
              <strong>Device Information:</strong> IP address, browser type,
              device type, and cookies.
            </li>
            <li>
              <strong>Usage Data:</strong> Pages visited, actions taken, search
              history, timestamps.
            </li>
          </ul>
        </section>

        {/* Section 3 */}
        <section>
          <h2 className="text-2xl font-semibold mb-3">
            3. How We Use Your Information
          </h2>
          <p className="mb-3">We use your information to:</p>

          <ul className="list-disc pl-6 space-y-2">
            <li>Process and deliver your orders</li>
            <li>Create and manage your account</li>
            <li>Provide customer support and respond to messages</li>
            <li>Improve our website and user experience</li>
            <li>Send order confirmation, tracking details, and updates</li>
            <li>Prevent fraud, unauthorized access, or misuse</li>
            <li>Comply with legal obligations</li>
          </ul>
        </section>

        {/* Section 4 */}
        <section>
          <h2 className="text-2xl font-semibold mb-3">
            4. How We Protect Your Data
          </h2>
          <p>
            We use industry-standard security practices including encryption,
            secure servers, and strict access controls to ensure your data
            remains safe. Sensitive information (such as login credentials) is
            securely stored and never shared with third parties.
          </p>
        </section>

        {/* Section 5 */}
        <section>
          <h2 className="text-2xl font-semibold mb-3">
            5. Sharing Your Information
          </h2>
          <p className="mb-3">We do not sell or rent your personal data.</p>
          <p>However, we may share information with:</p>

          <ul className="list-disc pl-6 space-y-2 mt-2">
            <li>
              Trusted service providers (payment processors, delivery partners)
            </li>
            <li>Analytics tools to improve performance</li>
            <li>Legal authorities when required</li>
          </ul>
        </section>

        {/* Section 6 */}
        <section>
          <h2 className="text-2xl font-semibold mb-3">
            6. Cookies & Tracking Technologies
          </h2>
          <p>
            We use cookies to enhance your shopping experience, remember your
            preferences, and analyze site performance. You may adjust cookie
            settings in your browser at any time.
          </p>
        </section>

        {/* Section 7 */}
        <section>
          <h2 className="text-2xl font-semibold mb-3">7. Your Rights</h2>
          <p>You have the right to:</p>

          <ul className="list-disc pl-6 space-y-2 mt-2">
            <li>Access the personal data we hold about you</li>
            <li>Request correction or updates to your information</li>
            <li>Request deletion of your account and stored data</li>
            <li>Opt out of marketing communications</li>
            <li>Withdraw consent at any time</li>
          </ul>
        </section>

        {/* Section 8 */}
        <section>
          <h2 className="text-2xl font-semibold mb-3">
            8. Changes to This Policy
          </h2>
          <p>
            We may update this Privacy Policy from time to time. Any changes
            will be posted on this page with an updated date. Please review it
            periodically to stay informed.
          </p>
        </section>

        {/* Section 9 */}
        <section>
          <h2 className="text-2xl font-semibold mb-3">9. Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy or how we handle
            your information, you can reach us at:
          </p>

          <div className="mt-4 shadow-lg p-6 rounded-2xl">
            <p className="font-semibold text-gray-800">SneakHub Support</p>
            <p>Email: support@sneakhub.com</p>
            <p>WhatsApp: +233 50 000 0000</p>
            <p>Address: University Campus, Accra, Ghana</p>
          </div>
        </section>
      </div>
    </div>
  );
}
