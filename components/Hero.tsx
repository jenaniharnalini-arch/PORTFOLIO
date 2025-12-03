import React from 'react';
import { RevealOnScroll } from './RevealOnScroll';

export const Hero: React.FC = () => {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-600/20 rounded-full blur-[120px] -z-10" />
      
      <div className="container mx-auto px-6 text-center">
        <RevealOnScroll>
          <h2 className="text-brand-400 tracking-widest uppercase text-sm font-semibold mb-4">
            Innovating the Future of UGC
          </h2>
        </RevealOnScroll>

        <RevealOnScroll delay={100}>
          <h1 className="text-5xl md:text-7xl lg:text-9xl font-display font-bold mb-6 leading-tight">
            Founder of <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-brand-200 to-brand-500">
              WTFrame
            </span>
          </h1>
        </RevealOnScroll>

        <RevealOnScroll delay={200}>
          <p className="text-lg md:text-2xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Building the next generation of digital expression. Where creators define the narrative and communities own the value.
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={300}>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <a
              href="#wtframe"
              className="px-8 py-4 bg-brand-600 hover:bg-brand-500 text-white font-semibold rounded-full transition-all duration-300 hover:scale-105 shadow-[0_0_20px_rgba(13,148,136,0.3)]"
            >
              Explore the Platform
            </a>
            <a
              href="#contact"
              className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold rounded-full backdrop-blur-sm transition-all duration-300 hover:scale-105"
            >
              Get in Touch
            </a>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};