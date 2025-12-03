import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { WTFrameInfo } from './components/WTFrameInfo';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { AnimatedBackground } from './components/AnimatedBackground';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen text-white font-sans selection:bg-brand-500 selection:text-white">
      {/* Background stays fixed behind content */}
      <AnimatedBackground />
      
      {/* Main Content */}
      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <About />
          <WTFrameInfo />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;