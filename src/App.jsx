import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import BookingPreview from "./components/BookingPreview";
import Carousel from "./components/Carousel";
import Benefits from "./components/Benefits";
import Integrations from "./components/Integrations";
import Support from "./components/Support";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <BookingPreview />
        <Carousel />
        <Benefits />
        <Integrations />
        <Support />
      </main>
      <Footer />
    </>
  );
}
