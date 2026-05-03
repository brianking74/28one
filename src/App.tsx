/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services, { SoftwareSection } from './components/Services';
import Comparison from './components/Comparison';
import Footer from './components/Footer';
import { motion, useScroll, useSpring } from 'motion/react';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative">
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-brand-blue origin-left z-[60]"
        style={{ scaleX }}
      />
      
      <Navbar />
      
      <main>
        <Hero />
        
        <Services />
        
        <SoftwareSection />
        
        <div className="py-20 bg-gray-50 flex items-center justify-center">
            <div className="text-center">
                <p className="text-[10px] uppercase font-black tracking-[0.5em] text-gray-300 mb-8">Trusted Partners in Global Quality</p>
                <div className="flex flex-wrap justify-center gap-12 opacity-30 grayscale contrast-125">
                   <div className="font-black text-2xl tracking-tighter">SUPPLY.CO</div>
                   <div className="font-black text-2xl tracking-tighter">QMGR GRAPHICS</div>
                   <div className="font-black text-2xl tracking-tighter">LOGIC.NET</div>
                   <div className="font-black text-2xl tracking-tighter">VERIFIED.SYS</div>
                   <div className="font-black text-2xl tracking-tighter">FLOW INTEGRATE</div>
                </div>
            </div>
        </div>

        <Comparison />

        {/* CTA section */}
        <section className="py-32 px-6">
           <div className="max-w-5xl mx-auto bg-brand-blue rounded-[3rem] p-12 md:p-24 text-center text-white relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-brand-teal rounded-full blur-[120px] -mr-32 -mt-32 opacity-50" />
               <div className="absolute bottom-0 left-0 w-64 h-64 bg-black rounded-full blur-[120px] -ml-32 -mb-32 opacity-50" />
               
               <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8 relative z-10">
                 Ready to optimize your <br className="hidden md:block"/> supply chain?
               </h2>
               <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto relative z-10">
                 Deploy CLIV across your global network in 48 hours. No hardware required. Pure intelligence.
               </p>
               <div className="flex flex-wrap justify-center gap-4 relative z-10">
                 <button className="bg-white text-brand-blue px-10 py-5 rounded-2xl font-black text-lg hover:bg-brand-teal hover:text-white transition-all transform hover:scale-105">
                   Start Free Pilot
                 </button>
                 <button className="bg-brand-black text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-gray-900 transition-all">
                   Contact Sales
                 </button>
               </div>
           </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
