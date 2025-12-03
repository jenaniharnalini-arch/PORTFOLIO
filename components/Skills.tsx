import React from 'react';
import { RevealOnScroll } from './RevealOnScroll';
import { Skill } from '../types';

const skills: Skill[] = [
  { name: 'React & TypeScript', category: 'Tech', level: 95 },
  { name: 'Node.js / GraphQL', category: 'Tech', level: 85 },
  { name: 'WebGL / Three.js', category: 'Tech', level: 75 },
  { name: 'Product Strategy', category: 'Product', level: 90 },
  { name: 'UI/UX Design', category: 'Product', level: 85 },
  { name: 'Community Growth', category: 'Business', level: 80 },
];

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24">
      <div className="container mx-auto px-6">
        <RevealOnScroll>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-16 text-center">
                Technical <span className="text-brand-400">Arsenal</span>
            </h2>
        </RevealOnScroll>

        <div className="grid md:grid-cols-2 gap-x-16 gap-y-12 max-w-4xl mx-auto">
            {skills.map((skill, index) => (
                <RevealOnScroll key={skill.name} delay={index * 100}>
                    <div className="group">
                        <div className="flex justify-between items-end mb-2">
                            <span className="text-xl font-medium text-gray-200">{skill.name}</span>
                            <span className="text-sm text-brand-400 font-mono">0{Math.floor(skill.level / 10)}</span>
                        </div>
                        <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                            <div 
                                className="h-full bg-gradient-to-r from-brand-600 to-brand-400 rounded-full origin-left transform scale-x-0 transition-transform duration-1000 ease-out group-hover:brightness-125"
                                style={{ 
                                    transform: 'scaleX(1)',
                                    width: `${skill.level}%` 
                                }}
                            />
                        </div>
                        <p className="text-xs text-gray-500 mt-2 uppercase tracking-widest">{skill.category}</p>
                    </div>
                </RevealOnScroll>
            ))}
        </div>
      </div>
    </section>
  );
};