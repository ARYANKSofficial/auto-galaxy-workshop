import React from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Services from './sections/Services';
import WhyUs from './sections/WhyUs';
import Gallery from './sections/Gallery';
import Contact from './sections/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-brand-orange/30">
      <Navbar />

      <main className="relative">
        <Hero />
        <About />
        <Services />
        <WhyUs />
        <Gallery />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
