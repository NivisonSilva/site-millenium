import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-millennium-black text-white selection:bg-millennium-red selection:text-white font-sans overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;