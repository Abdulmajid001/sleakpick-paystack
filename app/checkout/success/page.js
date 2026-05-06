import PaymentVerification from "./PaymentVerification";

export const metadata = {
  title: "Payment Status",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PaymentSuccessPage() {
  return <PaymentVerification />;
}
