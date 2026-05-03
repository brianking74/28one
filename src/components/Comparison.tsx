import { Check, X } from 'lucide-react';

const competitors = ["QIMA", "Inspectorio", "Qarma", "TradeBeyond"];

export default function Comparison() {
  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-20 items-center">
          <div className="md:w-1/2">
            <h2 className="text-sm font-bold text-brand-blue uppercase tracking-[0.3em] mb-4">Market Position</h2>
            <h3 className="text-4xl md:text-6xl font-bold tracking-tight mb-8">Outperforming Industry Giants.</h3>
            <p className="text-lg text-gray-500 leading-relaxed mb-8">
              Legacy providers offer standard inspections. We offer data-driven quality ecosystems. While others focus on the report, we focus on the result.
            </p>
            
            <div className="flex flex-wrap gap-4">
              {competitors.map((comp) => (
                <div key={comp} className="px-4 py-2 border border-gray-100 rounded-lg text-sm font-bold text-gray-300 grayscale select-none">
                  {comp}
                </div>
              ))}
            </div>
          </div>
          
          <div className="md:w-1/2 w-full">
            <div className="bg-white border-2 border-brand-black shadow-[20px_20px_0px_0px_#103EE3] p-8 md:p-12 rounded-2xl relative">
              <h4 className="text-2xl font-black mb-8 border-b-2 border-gray-50 pb-6">Two Eight One Edge</h4>
              
              <div className="space-y-6">
                {[
                  { feature: "Proprietary CLIV Analytics", our: true, guest: false },
                  { feature: "Real-time Machine Learning Predictions", our: true, guest: false },
                  { feature: "Full Supply Chain Transparency", our: true, guest: "partial" },
                  { feature: "Specialized Local Expertise", our: true, guest: true },
                  { feature: "Audit Latency < 1 Hour", our: true, guest: false },
                ].map((row, i) => (
                  <div key={i} className="flex items-center justify-between gap-4 py-2">
                    <span className="text-sm font-bold text-gray-700">{row.feature}</span>
                    <div className="flex gap-8">
                      <div className="flex flex-col items-center">
                        <span className="text-[10px] uppercase font-black mb-1 opacity-20">281</span>
                        {row.our === true ? <Check className="w-5 h-5 text-brand-teal" /> : <X className="w-5 h-5 text-gray-200" />}
                      </div>
                      <div className="flex flex-col items-center">
                        <span className="text-[10px] uppercase font-black mb-1 opacity-20">Legacy</span>
                        {row.guest === true ? <Check className="w-5 h-5 text-gray-400" /> : row.guest === "partial" ? <div className="w-5 h-1 bg-gray-300 mt-2" /> : <X className="w-5 h-5 text-gray-200" />}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
