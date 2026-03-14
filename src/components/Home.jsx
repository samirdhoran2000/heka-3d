import React from 'react';
import Navbar from './layout/Navbar';
import Hero from './home/Hero';
import About from './home/About';
import Services from './home/Services';
import ProcessAndMaterials from './home/ProcessAndMaterials';
import Portfolio from './home/Portfolio';
import Pricing from './home/Pricing';
import Contact from './home/Contact';
import Footer from './layout/Footer';

export default function Home() {
  return (
    <div className="min-h-screen font-sans text-slate-900 bg-white selection:bg-blue-200 selection:text-blue-900">
      <style dangerouslySetInnerHTML={{__html: `html { scroll-behavior: smooth; }`}} />
      
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <ProcessAndMaterials />
        <Portfolio />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}