// app/faqs/page.jsx
import FAQAccordion from "./FAQAccordion";

export const metadata = {
  title: "FAQs - Sneakpick",
  description: "Find answers to common questions about orders, shipping, and returns at Sneakpick.",
};

export default function FAQPage() {
  // (Optional) could fetch FAQs here via Supabase or local JSON later
    const faqs = [
        {
        category: "Orders & Payments",
        questions: [
            {
            q: "How do I place an order?",
            a: "Browse your favorite sneakers, add them to your cart, and proceed to checkout. You can pay using Mobile Money, debit card, or credit card.",
            },
            {
            q: "Can I cancel or change my order?",
            a: "Orders can be modified or canceled within 1 hour after purchase. Contact our support team for help.",
            },
            {
            q: "Do I need an account to order?",
            a: "You can checkout as a guest, but creating an account helps you track your order and view your purchase history easily.",
            },
        ],
        },
        {
        category: "Shipping & Delivery",
        questions: [
            {
            q: "How long does delivery take?",
            a: "Orders are typically delivered within 2–5 working days depending on your location. Same-day delivery is available in select cities.",
            },
            {
            q: "How much is the delivery fee?",
            a: "Delivery is free for all orders above ₵300. Otherwise, a small flat fee is applied at checkout.",
            },
            {
            q: "Can I track my order?",
            a: "Yes! Use the Track Order page and enter your order ID or phone number to see your delivery status in real time.",
            },
        ],
        },
        {
        category: "Returns & Refunds",
        questions: [
            {
            q: "Can I return a product?",
            a: "Yes. Returns are accepted within 7 days if the sneakers are unworn and in their original packaging.",
            },
            {
            q: "How do I request a refund?",
            a: "Once your return is approved, refunds are processed within 3–5 business days to your original payment method.",
            },
        ],
        },
        {
        category: "Account & Support",
        questions: [
            {
            q: "How do I contact support?",
            a: "You can reach our support team via email at support@sneakhub.com or WhatsApp us directly from the contact page.",
            }
        ],
        },
    ];

  return (
    <div className="max-w-[130rem] mx-auto py-[9.6rem] px-[2rem] md:px-[4.6rem]">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">FAQs</h1>
          <p className="text-xl text-gray-600">
            Find quick answers to the most common questions about your orders, delivery, and returns.
          </p>
        </div>

        {/* ✅ Client-side animated accordion */}
        <FAQAccordion faqs={faqs} />
      </div>
    </div>
  );
}
