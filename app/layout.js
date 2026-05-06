import { Aboreto } from "next/font/google";
import "./globals.css";
import Header from "./_components/Header";
import MobileNav from "./_components/MobileNav";
import Footer from "./_sections/Footer";
import StoreProvider from "./store/storeProvider";

const aboreto = Aboreto({
  subsets: ["latin"],
  display: "swap",
  weight: ["400"],
});

export const metadata = {
  title: {
    default: "Sleakpick",
    template: "%s – Sleakpick",
  },
  description: "Your perfect sneaker store",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${aboreto.className}`}>
        <StoreProvider>
          <main>
            <Header />
            {children}
          </main>
          <Footer />
          <MobileNav />
        </StoreProvider>
      </body>
    </html>
  );
}
