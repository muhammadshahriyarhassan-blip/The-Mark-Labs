import { useState, FormEvent } from 'react';
import { ArrowRight, Globe, Mail, Phone, MapPin, Sparkles, Send } from 'lucide-react';
import { PageType } from '../types';
import { SERVICES_DATA, INDUSTRIES_DATA } from '../data';

interface FooterProps {
  onNavigate: (page: PageType, subId?: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim().includes('@')) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer id="footer" className="bg-footer-premium border-t border-[#fafaf8]/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
        
        {/* Brand Column */}
        <div className="lg:col-span-2">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 text-left mb-6 group focus:outline-none cursor-pointer"
          >
            <div className="w-9 h-9 flex items-center justify-center bg-[#FF5F29] rounded-sm transform group-hover:rotate-12 transition-transform duration-300">
              <span className="font-sans font-extrabold text-[#1A1A1A] text-xs tracking-tighter">ML</span>
            </div>
            <div>
              <span className="font-sans font-bold tracking-tighter text-xl text-[#FAFAF8] block uppercase">
                THE MARK <span className="text-[#FF5F29]">LABS</span>
              </span>
              <span className="font-mono text-[9px] tracking-[0.2em] text-[#6B6B6B] block -mt-1 uppercase font-semibold">
                Growth Systems Agency
              </span>
            </div>
          </button>
          
          <p className="font-sans text-sm text-[#FAFAF8]/60 max-w-sm mb-8 leading-relaxed">
            We architect end-to-end user acquisition, diagnostic, conversion, and optimization structures for established companies in North America, Europe, and Asia.
          </p>

          {/* Quick Newsletter Sign up */}
          <div className="max-w-sm bg-[#1a1a1a] border border-[#fafaf8]/10 p-4 rounded-sm sm:max-w-md">
            <h4 className="font-serif text-sm font-semibold text-[#FAFAF8] flex items-center gap-1.5 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#FF5F29]" />
              Join <span className="font-mono text-xs text-[#FF5F29]">The Growth System</span> Weekly
            </h4>
            <p className="font-sans text-xs text-[#6B6B6B] mb-3 leading-relaxed">
              Highly tactical growth frameworks, conversion design secrets, and marketing attribution teardowns. No spam.
            </p>
            {subscribed ? (
              <div className="p-2.5 bg-[#FF5F29]/10 border border-[#FF5F29]/25 text-[#FF5F29] rounded-sm text-xs font-medium animate-fadeIn">
                ✓ Fully Subscribed. Welcome to our elite strategy circle.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  placeholder="name@company.com"
                  className="bg-[#141414] text-xs px-3 py-2 border border-[#fafaf8]/15 rounded-sm flex-grow focus:outline-none focus:border-[#FF5F29] text-[#FAFAF8]"
                  value={email}
                  onChange={(e) => setEmail(e.value || e.target.value)}
                  required
                />
                <button
                  type="submit"
                  className="bg-[#FF5F29] hover:bg-[#CC3D0A] text-white px-3 py-2 rounded-sm transition-all focus:outline-none hover:cursor-pointer flex items-center justify-center"
                  aria-label="Subscribe"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* 10 Services Column */}
        <div>
          <h4 className="font-mono text-[10px] tracking-widest text-[#FF5F29] uppercase font-bold mb-6">
            Growth Channels & Services
          </h4>
          <ul className="flex flex-col gap-3 font-sans text-xs text-[#FAFAF8]/60">
            {SERVICES_DATA.map((srv) => (
              <li key={srv.id}>
                <button
                  onClick={() => onNavigate('service-detail', srv.id)}
                  className="hover:text-[#FF5F29] transition-colors cursor-pointer text-left line-clamp-1"
                >
                  {srv.title}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* 7 Industries Column */}
        <div>
          <h4 className="font-mono text-[10px] tracking-widest text-[#FF5F29] uppercase font-bold mb-6">
            Industry Expertise
          </h4>
          <ul className="flex flex-col gap-3 font-sans text-xs text-[#FAFAF8]/60">
            {INDUSTRIES_DATA.map((ind) => (
              <li key={ind.id} className="flex items-center gap-1.5">
                <button
                  onClick={() => onNavigate('industry-detail', ind.id)}
                  className="hover:text-[#FF5F29] transition-colors cursor-pointer text-left"
                >
                  {ind.title}
                </button>
                {ind.id === 'restaurants' && (
                  <span className="font-mono text-[7px] bg-[#FF5F29]/10 text-[#FF5F29] px-1 rounded scale-90">PK</span>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Global Operations Info */}
        <div>
          <h4 className="font-mono text-[10px] tracking-widest text-[#FF5F29] uppercase font-bold mb-6">
            Global Operations
          </h4>
          
          <div className="flex flex-col gap-4 font-sans text-xs text-[#FAFAF8]/60">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#FF5F29] shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-[#FAFAF8]">North America Offices</p>
                <p className="text-[#6B6B6B] mt-0.5">85 Broad Street, New York, NY 10004</p>
                <p className="text-[#6B6B6B]">King St West, Toronto, ON M5H</p>
              </div>
            </div>
            
            <div className="flex items-start gap-2 border-t border-[#fafaf8]/5 pt-3">
              <MapPin className="w-4 h-4 text-[#FF5F29] shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-[#FAFAF8]">Pakistan Hub (Karachi)</p>
                <p className="text-[#6B6B6B] mt-0.5">Commercial Area, Phase 6, DHA, Karachi</p>
                <p className="text-[#6B6B6B] text-[10px] italic">Expert engineering, restaurant operations optimization & tech research hub</p>
              </div>
            </div>

            <div className="flex flex-col gap-1.5 pt-2 font-mono text-[11px] text-[#FAFAF8]/80">
              <span className="flex items-center gap-1.5 hover:text-[#FF5F29] transition-colors">
                <Mail className="w-3 h-3 text-[#FF5F29]" />
                growth@themarklabs.com
              </span>
              <span className="flex items-center gap-1.5">
                <Phone className="w-3 h-3 text-[#FF5F29]" />
                +1 (800) MARK-LAB
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* Sub Footer Legal Links */}
      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-[#fafaf8]/5 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] text-[#6B6B6B]">
        <div>
          &copy; {new Date().getFullYear()} The Mark Labs. All rights reserved.
        </div>
        <div className="flex gap-6 flex-wrap justify-center sm:justify-end">
          <button
            onClick={() => onNavigate('privacy')}
            className="hover:text-[#FAFAF8] transition-colors cursor-pointer"
          >
            Privacy Policy
          </button>
          <button
            onClick={() => onNavigate('terms')}
            className="hover:text-[#FAFAF8] transition-colors cursor-pointer"
          >
            Terms of Use
          </button>
          <span className="text-[#333333]">|</span>
          <button
            onClick={() => onNavigate('portal')}
            className="text-[#FF5F29] hover:text-white transition-colors cursor-pointer font-bold"
          >
            Client Portal
          </button>
          <span className="text-[#333333]">|</span>
          <button
            onClick={() => onNavigate('admin')}
            className="hover:text-[#FAFAF8] transition-colors cursor-pointer"
          >
            Admin Control
          </button>
          <span className="text-[#333333]">|</span>
          <span className="flex items-center gap-1 select-none">
            <Globe className="w-3 h-3 text-[#FF5F29]" />
            UTC: 2026
          </span>
        </div>
      </div>
    </footer>
  );
}
