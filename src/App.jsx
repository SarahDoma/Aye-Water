import "./styles/globals.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Products from "./components/Products";
import Pricing from "./components/Pricing";
import WhyChooseUs from "./components/WhyChooseUs";
import Coverage from "./components/Coverage";
import DistributorCTA from "./components/DistributorCTA";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

export default function App() {
  return (
    <div className="page-bg">
      <Navbar />
      <main>
        <Hero />

        <div className="flow-wrap">
        <Products />
        <Pricing />
        <WhyChooseUs />
        <Coverage />
        <DistributorCTA />
        </div>
        </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
