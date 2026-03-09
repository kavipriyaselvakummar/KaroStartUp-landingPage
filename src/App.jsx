import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import WhoCanApply from './components/WhoCanApply';
import Investors from './components/Investors';
import FeaturedStartups from './components/FeaturedStartups';
import AboutKaroStartup from './components/AboutKaroStartup';
import FAQ from './components/FAQ';
import Newsletter from './components/Newsletter';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <HowItWorks />
      <Testimonials />
      <WhoCanApply />
      <Investors />
      <FeaturedStartups />
      <AboutKaroStartup />
      <FAQ />
      <Newsletter />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;
