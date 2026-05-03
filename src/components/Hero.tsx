import { motion } from 'motion/react';
import { ArrowRight, BarChart3, ShieldCheck, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden min-h-[90vh] flex items-center">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-blue/5 -skew-x-12 transform translate-x-20 z-0" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-teal/10 text-brand-teal rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              <Zap className="w-3 h-3" />
              Revolutionizing Quality Management
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold leading-[0.9] tracking-tighter mb-8">
              Precision <br />
              <span className="text-brand-blue italic font-serif font-normal">Analytics</span> <br />
              Performance.
            </h1>
            
            <p className="text-lg text-gray-600 max-w-xl mb-10 leading-relaxed">
              We provide world-class quality management services powered by <span className="font-bold text-brand-black">CLIV</span>—our proprietary data analytics engine designed to outpace the status quo.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button className="bg-brand-black text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:bg-gray-900 transition-all group">
                Get Started
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="border-2 border-brand-black/10 px-8 py-4 rounded-xl font-bold hover:bg-gray-50 transition-all">
                Explore CLIV
              </button>
            </div>
            
            <div className="mt-12 flex items-center gap-8 border-t border-gray-100 pt-8">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full bg-gray-200 border-2 border-white" />
                ))}
              </div>
              <p className="text-sm text-gray-500 font-medium">
                Trusted by 500+ global supply chains
              </p>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square bg-white rounded-3xl shadow-2xl p-8 border border-gray-100 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-brand-teal to-brand-blue" />
              
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="font-bold text-xl">Platform Overview</h3>
                  <p className="text-xs text-gray-400 font-mono uppercase">Version 4.2.0 • Live</p>
                </div>
                <BarChart3 className="text-brand-blue w-6 h-6" />
              </div>
              
              <div className="space-y-6">
                {[
                  { label: 'Quality Accuracy', value: '99.8%', color: 'bg-brand-teal' },
                  { label: 'Supply Chain Efficiency', value: '+34%', color: 'bg-brand-blue' },
                  { label: 'Audit Speed', value: '2.4x Faster', color: 'bg-brand-black' }
                ].map((stat, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between text-sm font-bold">
                      <span>{stat.label}</span>
                      <span>{stat.value}</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: '100.5%' }} // Just a placeholder trick
                        className={`h-full ${stat.color} rounded-full`}
                        style={{ width: stat.label === 'Quality Accuracy' ? '90%' : stat.label === 'Supply Chain Efficiency' ? '75%' : '60%' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-12 p-6 bg-gray-50 rounded-2xl border border-gray-100">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-white rounded-xl shadow-sm">
                    <ShieldCheck className="text-brand-teal w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-bold uppercase">Security Protocol</p>
                    <p className="text-sm font-bold tracking-tight">Active & Protected</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating Badge */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 bg-brand-teal text-white p-6 rounded-2xl shadow-xl z-20"
            >
              <p className="text-sm font-bold opacity-80 uppercase tracking-tighter">CLIV Engine</p>
              <p className="text-2xl font-black">ACTIVE</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
