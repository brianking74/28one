import { motion } from 'motion/react';
import { Search, Database, LineChart, Globe, ClipboardCheck, Layers } from 'lucide-react';

const services = [
  {
    title: "Supplier Audits",
    description: "In-depth evaluations of manufacturing facilities to ensure compliance with global standards.",
    icon: Search
  },
  {
    title: "Product Inspection",
    description: "Rigorous quality checks at every stage of production to minimize defects.",
    icon: ClipboardCheck
  },
  {
    title: "Compliance Management",
    description: "Navigating complex regulatory landscapes with ease and precision.",
    icon: Layers
  }
];

export default function Services() {
  return (
    <section id="services" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-bold text-brand-teal uppercase tracking-[0.3em] mb-4">Core Expertise</h2>
          <h3 className="text-4xl md:text-6xl font-bold tracking-tight">Our Quality Management Ecosystem</h3>
          <p className="mt-6 text-gray-500 text-lg">
            We don't just inspect; we optimize. Our services integrated with CLIV provide actionable insights that traditional inspectors miss.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -10 }}
              className="p-10 rounded-[2rem] border border-gray-100 bg-white hover:shadow-2xl hover:shadow-brand-blue/5 transition-all group"
            >
              <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-brand-blue group-hover:text-white transition-colors">
                <service.icon className="w-8 h-8" />
              </div>
              <h4 className="text-2xl font-bold mb-4">{service.title}</h4>
              <p className="text-gray-500 leading-relaxed">
                {service.description}
              </p>
              <div className="mt-8 flex items-center gap-2 text-sm font-bold text-brand-black group-hover:text-brand-blue transition-colors cursor-pointer">
                Learn more <Globe className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SoftwareSection() {
  return (
    <section id="cliv" className="py-32 bg-brand-black text-white rounded-[4rem] mx-4 md:mx-10 overflow-hidden relative">
      {/* Background patterns */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_20%,#04C1A2_0%,transparent_50%)]" />
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_80%,#103EE3_0%,transparent_50%)]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 text-white rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              Exclusive Platform
            </div>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 italic font-serif leading-none">
              Meet CLIV.
            </h2>
            <p className="text-xl text-gray-400 mb-12 leading-relaxed max-w-lg">
              Cloud-integrated Logistics & Inspection Vision. The only data analytics software designed specifically for high-velocity quality control.
            </p>
            
            <div className="space-y-8">
              {[
                { title: "Predictive Analytics", text: "Identify failures before they happen using machine learning models.", icon: Database },
                { title: "Real-time Dashboard", text: "Global visibility into every audit and inspection in the palm of your hand.", icon: LineChart }
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="shrink-0 w-12 h-12 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-brand-teal" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                    <p className="text-gray-400 text-sm">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <button className="mt-12 bg-white text-black px-8 py-4 rounded-xl font-bold hover:bg-brand-teal hover:text-white transition-all transform hover:scale-105 active:scale-95">
              Request Demo
            </button>
          </div>
          
          <div className="relative">
            <div className="bg-gradient-to-br from-gray-800 to-black p-8 rounded-3xl border border-white/10 shadow-2xl skew-y-3 transform lg:rotate-3">
              <div className="flex gap-2 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                  <div className="text-2xl font-black text-brand-teal mb-1">94%</div>
                  <div className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Predictive Match</div>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                  <div className="text-2xl font-black text-brand-blue mb-1">0.4s</div>
                  <div className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Latency</div>
                </div>
                <div className="col-span-2 bg-white/5 p-6 rounded-xl border border-white/5">
                  <div className="flex justify-between items-end mb-4">
                    <div className="text-xs font-bold uppercase tracking-widest text-gray-400">Yield Forecast</div>
                    <div className="text-brand-teal font-mono text-sm">Growing</div>
                  </div>
                  <div className="flex items-end gap-1 h-20">
                    {[3, 5, 4, 7, 8, 5, 9, 12, 10, 14, 18, 16].map((h, i) => (
                      <div 
                        key={i} 
                        className="flex-1 bg-gradient-to-t from-brand-blue to-brand-teal rounded-t-sm" 
                        style={{ height: `${h * 5}%` }} 
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            {/* Absolute element */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-teal/20 blur-[100px] rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
