import { auth } from "../_lib/auth";
import CheckoutForm from "./CheckoutForm";

async function CheckoutLayer() {
  const session = await auth();

  return <CheckoutForm session={session} />;
}

export default CheckoutLayer;
