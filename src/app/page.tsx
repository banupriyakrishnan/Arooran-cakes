import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MenuGrid from "@/components/MenuGrid";
import CustomCakes from "@/components/CustomCakes";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <MenuGrid />
        <CustomCakes />
        <Contact />
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
