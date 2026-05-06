"use server";
import { supabase } from "./supabase";
import { auth, signIn, signOut } from "./auth";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function signInAction() {
  await signIn("google", { redirectTo: "/account" });
  // await signIn("google", { redirectTo: pathName });
}
export async function signInActionCheckout() {
  await signIn("google", { redirectTo: "/checkout" });
}

export async function signOutAction() {
  await signOut({ redirectTo: "/" });
}

export async function createOrder(formData) {
  // const session = await auth();
  // console.log("Order Detail Received:", formData);
  const {
    customerName,
    gmail,
    mobile,
    address,
    cart,
    orderPrice,
    whatsApp,
    deliveryFee,
  } = formData;

  const orderData = {
    customerName,
    gmail,
    mobile,
    whatsApp,
    address,
    cart,
    orderPrice: Number(orderPrice),
    deliveryFee: Number(deliveryFee),
    status: "pending",
  };

  const { data, error } = await supabase
    .from("orders")
    .insert([orderData])
    .select()
    .single();

  if (error) {
    // console.log("Error creating order:", error.message);
    throw new Error("could not place order, something went wrong !");
  }
  revalidatePath("/account");
  return data;
  // if (session?.user) redirect("/account");
  // if (!session?.user) redirect(`/support/track-order/${data.order_id}`);
}

export async function submitContactForm(prevState, formData) {
  // console.log(formData);

  const name = formData.get("name");
  const email = formData.get("email");
  const phone = formData.get("number");
  const subject = formData.get("subject").slice(0, 100);
  const message = formData.get("message").slice(0, 1000);

  const data = {
    name,
    email,
    phone,
    subject,
    message,
  };

  const { error } = await supabase.from("contactMessages").insert([data]);

  if (error) {
    // console.error(error.message);
    // throw new Error(error.message);
    return {
      success: false,
      message: "There was an error sending your message",
    };
  }

  return {
    success: true,
    message: "Your message has been sent successfully!",
  };
}

export async function cancelOrder(id) {
  const { error } = await supabase
    .from("orders")
    .update({
      status: "cancelled",
    })
    .eq("id", id);

  if (error) {
    // console.error("Cancel order error:", error);
    throw new Error("Unable to cancel order");
  }

  // return data;
  revalidatePath("/account");
}
