import React, { useState } from 'react';
import { RevealOnScroll } from './RevealOnScroll';

export const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submit
    alert('Message sent! (Simulation)');
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Decorative gradient orb */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-900/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto">
            <RevealOnScroll>
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Let's <span className="text-brand-400">Collaborate</span></h2>
                    <p className="text-gray-400">
                        Interested in early access, partnership, or just want to talk about the future of UGC?
                    </p>
                </div>
            </RevealOnScroll>

            <RevealOnScroll delay={200}>
                <form onSubmit={handleSubmit} className="space-y-6 bg-white/5 p-8 md:p-12 rounded-3xl border border-white/5 backdrop-blur-sm">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label htmlFor="name" className="text-sm font-medium text-gray-400 ml-1">Name</label>
                            <input 
                                type="text" 
                                id="name"
                                value={formState.name}
                                onChange={e => setFormState({...formState, name: e.target.value})}
                                className="w-full bg-dark-900/50 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
                                placeholder="Your Name"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium text-gray-400 ml-1">Email</label>
                            <input 
                                type="email" 
                                id="email"
                                value={formState.email}
                                onChange={e => setFormState({...formState, email: e.target.value})}
                                className="w-full bg-dark-900/50 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
                                placeholder="name@example.com"
                                required
                            />
                        </div>
                    </div>
                    
                    <div className="space-y-2">
                        <label htmlFor="message" className="text-sm font-medium text-gray-400 ml-1">Message</label>
                        <textarea 
                            id="message"
                            rows={5}
                            value={formState.message}
                            onChange={e => setFormState({...formState, message: e.target.value})}
                            className="w-full bg-dark-900/50 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all resize-none"
                            placeholder="Tell me about your project..."
                            required
                        />
                    </div>

                    <button 
                        type="submit" 
                        className="w-full py-4 bg-gradient-to-r from-brand-600 to-brand-500 text-white font-bold rounded-xl hover:shadow-[0_0_25px_rgba(20,184,166,0.4)] transition-all duration-300 transform hover:-translate-y-1"
                    >
                        Send Message
                    </button>
                </form>
            </RevealOnScroll>
        </div>
      </div>
    </section>
  );
};