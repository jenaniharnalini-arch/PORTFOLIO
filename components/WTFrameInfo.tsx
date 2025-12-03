import React from 'react';
import { RevealOnScroll } from './RevealOnScroll';

export const WTFrameInfo: React.FC = () => {
  return (
    <section id="wtframe" className="py-24 bg-dark-900/50 backdrop-blur-sm border-y border-white/5">
      <div className="container mx-auto px-6">
        <RevealOnScroll>
            <div className="text-center mb-16">
                <span className="text-brand-400 font-semibold tracking-wider uppercase text-sm">The Platform</span>
                <h2 className="text-4xl md:text-5xl font-display font-bold mt-2">What is <span className="italic">WTFrame</span>?</h2>
            </div>
        </RevealOnScroll>

        <div className="grid md:grid-cols-3 gap-8">
          <Card 
            title="Decentralized Identity" 
            desc="Your content, your keys. WTFrame leverages cutting-edge protocols to ensure your digital footprint belongs to you, not the server."
            icon={(
                <svg className="w-8 h-8 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
            )}
            delay={0}
          />
          <Card 
            title="Community Monetization" 
            desc="Moving beyond likes. Our tokenized engagement model rewards meaningful interactions, creating a sustainable economy for creators."
            icon={(
                <svg className="w-8 h-8 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            )}
            delay={200}
          />
          <Card 
            title="Immersive UX" 
            desc="Built for speed. A React-native core delivers 120fps scrolling, instant load times, and a visual language that respects the art."
            icon={(
                <svg className="w-8 h-8 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
            )}
            delay={400}
          />
        </div>

        <RevealOnScroll delay={600}>
            <div className="mt-20 p-8 md:p-12 rounded-3xl bg-gradient-to-br from-dark-800 to-black border border-white/10 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-600/20 rounded-full blur-[80px] -z-10 group-hover:bg-brand-600/30 transition-colors duration-500" />
                
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="text-left">
                        <h3 className="text-2xl md:text-3xl font-bold mb-4">Ready to join the revolution?</h3>
                        <p className="text-gray-400 max-w-lg">WTFrame is currently in private beta. Request access to see the future of social UGC.</p>
                    </div>
                    <button className="px-8 py-3 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.2)] whitespace-nowrap">
                        Request Invite
                    </button>
                </div>
            </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

const Card: React.FC<{ title: string; desc: string; icon: React.ReactNode; delay: number }> = ({ title, desc, icon, delay }) => (
    <RevealOnScroll delay={delay}>
        <div className="bg-white/5 border border-white/5 p-8 rounded-2xl hover:bg-white/10 transition-all duration-300 hover:-translate-y-2 h-full flex flex-col">
            <div className="bg-brand-900/30 w-14 h-14 rounded-xl flex items-center justify-center mb-6 border border-brand-500/20">
                {icon}
            </div>
            <h3 className="text-xl font-bold mb-3 font-display">{title}</h3>
            <p className="text-gray-400 leading-relaxed text-sm flex-grow">{desc}</p>
        </div>
    </RevealOnScroll>
);