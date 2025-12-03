import React from 'react';
import { RevealOnScroll } from './RevealOnScroll';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          
          <div className="w-full md:w-1/2">
            <RevealOnScroll>
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-brand-600 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative bg-dark-800 border border-white/10 rounded-2xl p-1 overflow-hidden">
                    <div className="aspect-[4/5] md:aspect-square bg-dark-700 w-full rounded-xl overflow-hidden relative">
                         <img 
                            src="https://picsum.photos/800/800?grayscale" 
                            alt="Founder Portrait" 
                            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500 group-hover:scale-105 transform"
                         />
                         <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                         <div className="absolute bottom-6 left-6">
                            <h3 className="text-2xl font-display font-bold">Alex Sterling</h3>
                            <p className="text-brand-400">Founder & CEO</p>
                         </div>
                    </div>
                </div>
              </div>
            </RevealOnScroll>
          </div>

          <div className="w-full md:w-1/2">
            <RevealOnScroll delay={200}>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">
                Redefining <span className="text-brand-400">Digital Ownership</span>
              </h2>
            </RevealOnScroll>
            
            <RevealOnScroll delay={300}>
              <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                <p>
                  I've always believed that the internet's greatest asset is its people. Yet, for too long, platforms have extracted value from creators without giving enough back.
                </p>
                <p>
                  With a background in full-stack engineering and product strategy, I launched <strong className="text-white">WTFrame</strong> to solve this imbalance. We aren't just another social app; we are an infrastructure for creative freedom.
                </p>
                <p>
                  My mission is simple: build tools that turn passive consumption into active participation, ensuring every frame of content holds value for its creator.
                </p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={400}>
              <div className="mt-10 grid grid-cols-2 gap-6">
                <div>
                  <h4 className="text-3xl font-bold text-white mb-1">5+</h4>
                  <p className="text-sm text-gray-400 uppercase tracking-wider">Years Experience</p>
                </div>
                <div>
                  <h4 className="text-3xl font-bold text-white mb-1">10k+</h4>
                  <p className="text-sm text-gray-400 uppercase tracking-wider">Early Adopters</p>
                </div>
              </div>
            </RevealOnScroll>
          </div>

        </div>
      </div>
    </section>
  );
};