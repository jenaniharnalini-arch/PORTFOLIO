import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-8 border-t border-white/10 bg-black/50 backdrop-blur-md">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-2xl font-display font-bold tracking-tighter text-white">
          WTF<span className="text-brand-400">rame</span>
        </div>
        
        <div className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} WTFrame Inc. All rights reserved.
        </div>

        <div className="flex space-x-6">
            <SocialLink href="#" label="Twitter" />
            <SocialLink href="#" label="LinkedIn" />
            <SocialLink href="#" label="GitHub" />
        </div>
      </div>
    </footer>
  );
};

const SocialLink: React.FC<{ href: string; label: string }> = ({ href, label }) => (
    <a href={href} className="text-gray-400 hover:text-brand-400 transition-colors text-sm font-medium uppercase tracking-wide">
        {label}
    </a>
);