import { motion } from 'motion/react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-black flex items-center justify-center">
            <span className="text-white text-[8px] font-bold leading-tight text-center px-1">
              TWO<br/>EIGHT<br/>ONE
            </span>
          </div>
          <span className="font-bold tracking-tighter text-xl uppercase">Two Eight One</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <a href="#services" className="text-sm font-medium hover:text-brand-blue transition-colors">Services</a>
          <a href="#cliv" className="text-sm font-medium hover:text-brand-blue transition-colors">CLIV Software</a>
          <a href="#about" className="text-sm font-medium hover:text-brand-blue transition-colors">About</a>
          <button className="bg-brand-blue text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-brand-blue/90 transition-all transform hover:scale-105 active:scale-95">
            Book a Demo
          </button>
        </div>
      </div>
    </nav>
  );
}
