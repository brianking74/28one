import { Instagram, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-black flex items-center justify-center">
                <span className="text-white text-[10px] font-bold leading-tight text-center px-1">
                  TWO<br/>EIGHT<br/>ONE
                </span>
              </div>
              <span className="font-bold tracking-tighter text-2xl uppercase">Two Eight One</span>
            </div>
            <p className="text-gray-500 max-w-sm mb-8 leading-relaxed">
              Global leaders in quality management and supply chain analytics. Building the future of transparency with CLIV.
            </p>
            <div className="flex gap-4">
              {[Twitter, Linkedin, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 border border-gray-100 rounded-full flex items-center justify-center hover:bg-brand-black hover:text-white transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 pt-2 uppercase text-xs tracking-widest text-gray-400">Platform</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#" className="hover:text-brand-blue transition-colors">CLIV Engine</a></li>
              <li><a href="#" className="hover:text-brand-blue transition-colors">Inspection Models</a></li>
              <li><a href="#" className="hover:text-brand-blue transition-colors">Compliance Cloud</a></li>
              <li><a href="#" className="hover:text-brand-blue transition-colors">Direct API Access</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 pt-2 uppercase text-xs tracking-widest text-gray-400">Company</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#" className="hover:text-brand-blue transition-colors">Global Network</a></li>
              <li><a href="#" className="hover:text-brand-blue transition-colors">Ethical Standards</a></li>
              <li><a href="#" className="hover:text-brand-blue transition-colors">Case Studies</a></li>
              <li><a href="#" className="hover:text-brand-blue transition-colors">Media Kit</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">
            © 2026 TWO EIGHT ONE QUALITY MANAGEMENT SOLUTIONS. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8 text-[10px] uppercase font-black tracking-tighter opacity-40">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
