import CartContainer from "./CartContainer";

export const metadata = {
  title: "Cart",
};

export default function CartPage() {
  return (
    <div className="max-w-[130rem] items-center mx-auto text-center py-[9.6rem] px-[2rem] md:px-[4.6rem]">
      {/* <h1 className="text-4xl font-bold mb-10 text-gray-800 text-center">
        Your Cart
      </h1> */}
      <CartContainer />
    </div>
  );
}
