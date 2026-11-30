import '../styles/globals.css'
import type { AppProps } from "next/app";
import { useRouter } from "next/router";
import { useEffect } from "react";
import { Toaster } from "react-hot-toast";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CartSidebar from "../components/CartSidebar";
import { CartProvider } from "../context/CartContext";
import { BookingModalProvider } from "../context/BookingModalContext";

export default function App({ Component, pageProps }: AppProps) {
  const { asPath } = useRouter();

  // scroll to the "#section" again once the page has settled, because
  // scroll animations (GSAP) can cancel the first scroll
  useEffect(() => {
    const id = asPath.split("#")[1];
    if (!id) return;
    const timer = setTimeout(() => document.getElementById(id)?.scrollIntoView(), 500);
    return () => clearTimeout(timer);
  }, [asPath]);

  return (
    <CartProvider>
      <BookingModalProvider>
        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 3000,
            style: {
              borderRadius: "10px",
              padding: "16px",
            },
          }}
        />
        <Navbar />
        <Component {...pageProps} />
        <Footer />
        <CartSidebar />
      </BookingModalProvider>
    </CartProvider>
  );
}
