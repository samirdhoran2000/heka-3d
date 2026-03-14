import React from 'react';
import { Package, Mail, Phone, Instagram, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 justify-items-center md:justify-items-start">
          
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="text-2xl font-bold tracking-tighter text-white flex items-center gap-2 mb-4">
              <span className="bg-blue-600 text-white p-1 rounded-md">
                <Package size={20} strokeWidth={2.5} />
              </span>
              HEKA 3D
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              Professional on-demand 3D printing services. From rapid prototyping to small-batch production.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-start text-sm space-y-4">
            <h3 className="text-white font-bold text-base tracking-wide uppercase mb-2">Contact Us</h3>
            <a href="mailto:ashwanikumar.tiku@gmail.com" className="flex items-center gap-3 hover:text-blue-400 transition-colors">
              <Mail size={18} />
              ashwanikumar.tiku@gmail.com
            </a>
            <a href="tel:+918308837348" className="flex items-center gap-3 hover:text-blue-400 transition-colors">
              <Phone size={18} />
              +91 83088 37348
            </a>
            <a href="https://wa.me/918308837348" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-green-500 transition-colors">
              <MessageCircle size={18} />
              WhatsApp Support
            </a>
            <a href="https://www.instagram.com/heka.3d.3" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-pink-500 transition-colors">
              <Instagram size={18} />
              @heka.3d.3
            </a>
          </div>

          <div className="flex flex-col items-center md:items-start text-sm space-y-4">
            <h3 className="text-white font-bold text-base tracking-wide uppercase mb-2">Quick Links</h3>
            <nav className="flex flex-col items-center md:items-start gap-y-3">
              <a href="#about" className="hover:text-white transition-colors">About</a>
              <a href="#services" className="hover:text-white transition-colors">Services</a>
              <a href="#materials" className="hover:text-white transition-colors">Materials</a>
              <a href="#work" className="hover:text-white transition-colors">Work</a>
              <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            </nav>
          </div>

        </div>
        
        <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>© 2026 HEKA 3D. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="https://www.instagram.com/heka.3d.3" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-pink-500 transition-colors">
              <Instagram size={20} />
            </a>
            <a href="mailto:ashwanikumar.tiku@gmail.com" className="text-slate-400 hover:text-blue-400 transition-colors">
              <Mail size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
