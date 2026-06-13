import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const YoutubeIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.5 12 3.5 12 3.5s-7.505 0-9.377.55a3.016 3.016 0 0 0-2.122 2.136C0 8.07 0 12 0 12s0 3.93.501 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.55 9.377.55 9.377.55s7.505 0 9.377-.55a3.016 3.016 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);
const GoogleIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81z"/>
  </svg>
);

const Footer = () => {
  return (
    <footer className="bg-navy-dark pt-20 pb-10 border-t border-white/5 relative overflow-hidden z-20">
      {/* Subtle bottom glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[800px] h-32 bg-primary/20 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-heading font-bold text-lg shadow-[0_0_10px_rgba(37,99,235,0.5)]">
                K
              </div>
              <span className="font-heading font-bold text-xl text-white group-hover:text-primary-light transition-colors">
                Kiaan <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-light to-secondary">HRM</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm mb-6 leading-relaxed">
              Automating attendance, payroll, and HR management for modern businesses worldwide with intelligent cloud software.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-[#FF0000] hover:text-white transition-colors border border-white/5 hover:border-[#FF0000]">
                <YoutubeIcon size={18} />
              </a>
              <a href="https://kiaantechnology.com/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-colors border border-white/5 hover:border-primary" title="Visit our Website">
                <GoogleIcon size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase text-sm tracking-wider">Product</h4>
            <ul className="space-y-4">
              <li><a href="#features" className="text-slate-400 hover:text-primary-light transition-colors text-sm flex items-center gap-2 hover:translate-x-1 duration-300">Features</a></li>
              <li><a href="#pricing" className="text-slate-400 hover:text-primary-light transition-colors text-sm flex items-center gap-2 hover:translate-x-1 duration-300">Pricing</a></li>
              <li><a href="#" className="text-slate-400 hover:text-primary-light transition-colors text-sm flex items-center gap-2 hover:translate-x-1 duration-300">Case Studies</a></li>
              <li><a href="#" className="text-slate-400 hover:text-primary-light transition-colors text-sm flex items-center gap-2 hover:translate-x-1 duration-300">Integrations</a></li>
              <li><a href="#" className="text-slate-400 hover:text-primary-light transition-colors text-sm flex items-center gap-2 hover:translate-x-1 duration-300">Updates</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase text-sm tracking-wider">Company</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-400 hover:text-primary-light transition-colors text-sm flex items-center gap-2 hover:translate-x-1 duration-300">About Us</a></li>
              <li><a href="#" className="text-slate-400 hover:text-primary-light transition-colors text-sm flex items-center gap-2 hover:translate-x-1 duration-300">Careers</a></li>
              <li><a href="#" className="text-slate-400 hover:text-primary-light transition-colors text-sm flex items-center gap-2 hover:translate-x-1 duration-300">Contact Support</a></li>
              <li><a href="#" className="text-slate-400 hover:text-primary-light transition-colors text-sm flex items-center gap-2 hover:translate-x-1 duration-300">Privacy Policy</a></li>
              <li><a href="#" className="text-slate-400 hover:text-primary-light transition-colors text-sm flex items-center gap-2 hover:translate-x-1 duration-300">Terms & Conditions</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase text-sm tracking-wider">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 group">
                <MapPin size={18} className="text-primary-light shrink-0 mt-0.5 group-hover:text-primary transition-colors" />
                <span className="text-slate-400 text-sm">Indore, India</span>
              </li>
              <li className="flex items-center gap-3 group">
                <Phone size={18} className="text-primary-light shrink-0 group-hover:text-primary transition-colors" />
                <span className="text-slate-400 text-sm">+91 97521 00980</span>
              </li>
              <li className="flex items-center gap-3 group">
                <Mail size={18} className="text-primary-light shrink-0 group-hover:text-primary transition-colors" />
                <span className="text-slate-400 text-sm">info@kiaantechnology.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} Kiaan HRM. All rights reserved. <span className="hidden md:inline mx-2">|</span> <br className="md:hidden" />
            <a href="https://kiaantechnology.com/" target="_blank" rel="noopener noreferrer" className="text-primary-light font-medium hover:text-white transition-colors">Powered by Kiaan Technology 2026</a>
          </p>
          <div className="flex gap-6">
            <span className="text-slate-400 text-sm flex items-center gap-2 bg-white/5 px-3 py-1 rounded-full border border-white/5">
              <span className="w-2 h-2 rounded-full bg-success drop-shadow-[0_0_5px_rgba(16,185,129,0.8)]"></span> System Status: 100% Operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
