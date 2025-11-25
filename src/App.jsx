import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Pillars from './components/Pillars';
import Value from './components/Value';
import Cases from './components/Cases';
import Partners from './components/Partners';
import WhyLugh from './components/WhyLugh';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div className="app">
      <Header />
      <WhatsAppButton />
      <main>
        <Hero />
        <Pillars />
        <Value />
        <Cases />
        <Partners />
        <WhyLugh />
        <Testimonials />
        <CTA />
        <Footer />
      </main>
    </div>
  );
}

export default App;
