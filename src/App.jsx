import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MobileActionBar from './components/MobileActionBar';

import Hero from './sections/Hero';
import Machinery from './sections/Machinery';
import Services from './sections/Services';
import WhyUs from './sections/WhyUs';
import Gallery from './sections/Gallery';
import About from './sections/About';
import FAQ from './sections/FAQ';

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden w-full">
      <Navbar />

      <main>
        {/* 1. Hero */}
        <Hero />

        {/* 2. Machinery */}
        <Machinery />

        {/* Divider */}
        <div className="h-1 bg-gradient-to-r from-green-200 via-amber-300 to-green-200" />

        {/* 3. Services */}
        <Services />

        {/* 4. Why Us & How It Works */}
        <WhyUs />

        {/* 6. Gallery */}
        {/* 6. Gallery & Videos */}
        <Gallery />

        {/* 8. About, Location & Contact */}
        <About />

        {/* 12. FAQ */}
        <FAQ />
      </main>

      <Footer />

      {/* Mobile sticky action bar */}
      {/* Add bottom padding on mobile so content isn't hidden behind bar */}
      <div className="h-16 lg:hidden" aria-hidden="true" />
      <MobileActionBar />
    </div>
  );
}
