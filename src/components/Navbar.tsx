import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, ArrowRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PageType } from '../types';
import { SERVICES_DATA, INDUSTRIES_DATA } from '../data';

interface NavbarProps {
  currentPage: PageType;
  currentSubId?: string;
  onNavigate: (page: PageType, subId?: string) => void;
}

export default function Navbar({ currentPage, currentSubId, onNavigate }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [industriesOpen, setIndustriesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = (page: PageType, subId?: string) => {
    setIsOpen(false);
    setServicesOpen(false);
    setIndustriesOpen(false);
    onNavigate(page, subId);
  };

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? 'py-4 bg-[#0B0F14]/90 backdrop-blur-md border-b border-[#fafaf8]/5'
          : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo Custom Branding */}
        <button
          id="nav-logo"
          onClick={() => navigateTo('home')}
          className="flex items-center gap-2.5 text-left focus:outline-none cursor-pointer group"
        >
          <div className="relative w-8 h-8 flex items-center justify-center bg-[#FF5F29] rounded-sm transform group-hover:rotate-12 transition-transform duration-300">
            <span className="font-sans font-extrabold text-[#1A1A1A] text-xs tracking-tighter">ML</span>
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-[#FAFAF8] rounded-full animate-pulse" />
          </div>
          <div>
            <span className="font-sans font-bold tracking-tighter text-lg text-[#FAFAF8] block uppercase">
              THE MARK <span className="text-[#FF5F29]">LABS</span>
            </span>
            <span className="font-mono text-[9px] tracking-[0.2em] text-[#6B6B6B] block -mt-1 uppercase font-semibold">
              Growth Systems
            </span>
          </div>
        </button>

        {/* Desktop Navigation Link Cluster */}
        <div className="hidden lg:flex items-center gap-8">
          <button
            id="nav-link-home"
            onClick={() => navigateTo('home')}
            className={`font-sans text-sm font-medium tracking-wide transition-colors cursor-pointer hover:text-[#FF5F29] ${
              currentPage === 'home' ? 'text-[#FF5F29]' : 'text-[#FAFAF8]/80'
            }`}
          >
            Home
          </button>

          {/* Services Dropdown Trigger */}
          <div className="relative">
            <button
              id="nav-link-services"
              onMouseEnter={() => { setServicesOpen(true); setIndustriesOpen(false); }}
              onClick={() => navigateTo('services')}
              className={`flex items-center gap-1 font-sans text-sm font-medium tracking-wide transition-colors cursor-pointer hover:text-[#FF5F29] ${
                currentPage === 'services' || currentPage === 'service-detail'
                  ? 'text-[#FF5F29]'
                  : 'text-[#FAFAF8]/80'
              }`}
            >
              Services
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Mega Dropdown Panel for Services */}
            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  id="services-mega-dropdown"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  onMouseLeave={() => setServicesOpen(false)}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[640px] bg-[#1a1a1a] border border-[#fafaf8]/10 rounded-sm shadow-2xl p-6 grid grid-cols-2 gap-4 z-50 backdrop-blur-xl"
                >
                  <div className="col-span-2 border-b border-[#fafaf8]/5 pb-3 flex justify-between items-center mb-1">
                    <span className="font-mono text-xxs tracking-widest text-[#FF5F29] uppercase font-bold">Growth Channels & Systems</span>
                    <button
                      onClick={() => navigateTo('services')}
                      className="text-xs text-[#FAFAF8]/50 hover:text-[#FF5F29] transition-colors cursor-pointer"
                    >
                      All Services overview &rarr;
                    </button>
                  </div>
                  {SERVICES_DATA.map((service) => (
                    <button
                      key={service.id}
                      onClick={() => navigateTo('service-detail', service.id)}
                      className={`text-left p-3 rounded-sm hover:bg-[#fafaf8]/5 transition-all text-sm group cursor-pointer ${
                        currentSubId === service.id && currentPage === 'service-detail' ? 'bg-[#fafaf8]/5' : ''
                      }`}
                    >
                      <span className="font-serif font-medium text-[#FAFAF8] group-hover:text-[#FF5F29] block transition-colors">
                        {service.title}
                      </span>
                      <span className="font-sans text-xs text-[#6B6B6B] block line-clamp-1 mt-0.5">
                        {service.shortDesc}
                      </span>
                    </button>
                  ))}
                  <div className="col-span-2 bg-[#FF5F29]/5 p-3 rounded-sm border border-[#FF5F29]/10 flex items-center justify-between">
                    <span className="font-sans text-xs text-[#FFF0EB] flex items-center gap-1.5 font-medium">
                      <Sparkles className="w-3.5 h-3.5 text-[#FF5F29]" />
                      Looking for custom growth integrations?
                    </span>
                    <button
                      onClick={() => navigateTo('contact')}
                      className="font-sans text-xs font-semibold text-[#FF5F29] hover:underline cursor-pointer"
                    >
                      Run free systems audit
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Industries Dropdown Trigger */}
          <div className="relative">
            <button
              id="nav-link-industries"
              onMouseEnter={() => { setIndustriesOpen(true); setServicesOpen(false); }}
              onClick={() => navigateTo('industries')}
              className={`flex items-center gap-1 font-sans text-sm font-medium tracking-wide transition-colors cursor-pointer hover:text-[#FF5F29] ${
                currentPage === 'industries' || currentPage === 'industry-detail'
                  ? 'text-[#FF5F29]'
                  : 'text-[#FAFAF8]/80'
              }`}
            >
              Industries
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${industriesOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* List Dropdown for Industries */}
            <AnimatePresence>
              {industriesOpen && (
                <motion.div
                  id="industries-mega-dropdown"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  onMouseLeave={() => setIndustriesOpen(false)}
                  className="absolute top-full left-0 mt-3 w-72 bg-[#1a1a1a] border border-[#fafaf8]/10 rounded-sm shadow-2xl p-4 flex flex-col gap-1.5 z-50 backdrop-blur-xl"
                >
                  <span className="font-mono text-[10px] tracking-widest text-[#FF5F29] uppercase font-bold px-3 pb-2 border-b border-[#fafaf8]/5 mb-1 block">Key Verticals We Scale</span>
                  {INDUSTRIES_DATA.map((ind) => (
                    <button
                      key={ind.id}
                      onClick={() => navigateTo('industry-detail', ind.id)}
                      className={`text-left px-3 py-2 rounded-sm hover:bg-[#fafaf8]/5 transition-all text-xs text-[#FAFAF8]/80 hover:text-[#FAFAF8] flex items-center justify-between group cursor-pointer ${
                        currentSubId === ind.id && currentPage === 'industry-detail' ? 'bg-[#fafaf8]/5 text-white' : ''
                      }`}
                    >
                      <span className="font-sans font-medium group-hover:translate-x-1 transition-transform duration-200">
                        {ind.title}
                      </span>
                      {ind.id === 'restaurants' && (
                        <span className="font-mono text-[8px] bg-[#FF5F29]/10 text-[#FF5F29] px-1 rounded">Karachi Highlight</span>
                      )}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            id="nav-link-cases"
            onClick={() => navigateTo('case-studies')}
            className={`font-sans text-sm font-medium tracking-wide transition-colors cursor-pointer hover:text-[#FF5F29] ${
              currentPage === 'case-studies' || currentPage === 'case-study-detail'
                ? 'text-[#FF5F29]'
                : 'text-[#FAFAF8]/80'
            }`}
          >
            Case Studies
          </button>

          <button
            id="nav-link-insights"
            onClick={() => navigateTo('insights')}
            className={`font-sans text-sm font-medium tracking-wide transition-colors cursor-pointer hover:text-[#FF5F29] ${
              currentPage === 'insights' || currentPage === 'insight-detail'
                ? 'text-[#FF5F29]'
                : 'text-[#FAFAF8]/80'
            }`}
          >
            Insights
          </button>

          <button
            id="nav-link-about"
            onClick={() => navigateTo('about')}
            className={`font-sans text-sm font-medium tracking-wide transition-colors cursor-pointer hover:text-[#FF5F29] ${
              currentPage === 'about' ? 'text-[#FF5F29]' : 'text-[#FAFAF8]/80'
            }`}
          >
            About
          </button>
        </div>

        {/* Global Strategy Call CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <button
            onClick={() => navigateTo('portal')}
            className="px-4 py-3 border border-[#fafaf8]/10 text-[#FAFAF8]/90 hover:text-[#FF5F29] hover:border-[#FF5F29]/40 text-[11px] uppercase tracking-widest font-bold transition-all rounded-sm cursor-pointer"
          >
            Client Hub
          </button>
          <button
            id="nav-cta-contact"
            onClick={() => navigateTo('contact')}
            className="px-6 py-3 bg-white text-black text-[11px] uppercase tracking-widest font-bold hover:bg-[#FF5F29] hover:text-white transition-all duration-300 rounded-sm hover:-translate-y-0.5 cursor-pointer shadow-lg active:translate-y-0"
          >
            Book Strategy Call
          </button>
        </div>

        {/* Mobile Hamburger Trigger */}
        <div className="flex lg:hidden items-center gap-4">
          <button
            id="mobile-nav-toggle"
            onClick={() => setIsOpen(!isOpen)}
            className="p-1.5 text-[#FAFAF8] hover:text-[#FF5F29] focus:outline-none focus:ring-1 focus:ring-[#FF5F29]/50 rounded cursor-pointer"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Slide-out Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden bg-[#1a1a1a] border-b border-[#fafaf8]/10 overflow-hidden"
          >
            <div className="px-6 pt-2 pb-8 flex flex-col gap-4">
              <button
                onClick={() => navigateTo('home')}
                className="text-left font-sans text-base font-semibold text-[#FAFAF8] py-2 border-b border-[#fafaf8]/5 cursor-pointer"
              >
                Home
              </button>

              {/* Services Sub-list inside mobile drawer */}
              <div className="flex flex-col">
                <button
                  onClick={() => navigateTo('services')}
                  className="text-left font-sans text-base font-semibold text-[#FAFAF8] py-2 flex items-center justify-between cursor-pointer"
                >
                  <span>Services Overview</span>
                  <ArrowRight className="w-4 h-4 text-[#FF5F29]" />
                </button>
                <div className="pl-4 border-l border-[#FF5F29]/20 flex flex-col gap-2 mt-1 py-1">
                  {SERVICES_DATA.slice(0, 5).map((srv) => (
                    <button
                      key={srv.id}
                      onClick={() => navigateTo('service-detail', srv.id)}
                      className="text-left text-[#FAFAF8]/70 hover:text-[#FF5F29] text-xs py-1 transition-all"
                    >
                      {srv.title}
                    </button>
                  ))}
                  <button
                    onClick={() => navigateTo('services')}
                    className="text-left text-[#FF5F29] text-xs font-medium py-1"
                  >
                    View all 10 services &rarr;
                  </button>
                </div>
              </div>

              {/* Industries Sub-list inside mobile drawer */}
              <div className="flex flex-col">
                <button
                  onClick={() => navigateTo('industries')}
                  className="text-left font-sans text-base font-semibold text-[#FAFAF8] py-2 flex items-center justify-between cursor-pointer"
                >
                  <span>Industries We Serve</span>
                  <ArrowRight className="w-4 h-4 text-[#FF5F29]" />
                </button>
                <div className="pl-4 border-l border-[#FF5F29]/20 flex flex-col gap-2 mt-1 py-1">
                  {INDUSTRIES_DATA.map((ind) => (
                    <button
                      key={ind.id}
                      onClick={() => navigateTo('industry-detail', ind.id)}
                      className="text-left text-[#FAFAF8]/70 hover:text-[#FF5F29] text-xs py-1 transition-all flex items-center gap-1"
                    >
                      {ind.title}
                      {ind.id === 'restaurants' && (
                        <span className="font-mono text-[7px] bg-[#FF5F29]/10 text-[#FF5F29] px-1 rounded">Karachi</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => navigateTo('case-studies')}
                className="text-left font-sans text-base font-semibold text-[#FAFAF8] py-2 border-b border-[#fafaf8]/5 cursor-pointer"
              >
                Case Studies
              </button>

              <button
                onClick={() => navigateTo('insights')}
                className="text-left font-sans text-base font-semibold text-[#FAFAF8] py-2 border-b border-[#fafaf8]/5 cursor-pointer"
              >
                Insights Blog
              </button>

              <button
                onClick={() => navigateTo('about')}
                className="text-left font-sans text-base font-semibold text-[#FAFAF8] py-2 border-b border-[#fafaf8]/5 cursor-pointer"
              >
                About
              </button>

              <button
                onClick={() => navigateTo('portal')}
                className="w-full text-center border border-[#fafaf8]/15 hover:border-[#FF5F29]/40 text-[#FAFAF8]/90 py-3 text-xs font-semibold uppercase tracking-wider rounded-sm transition-all duration-300 cursor-pointer"
              >
                Client Hub Login
              </button>

              <button
                onClick={() => navigateTo('contact')}
                className="w-full text-center bg-[#FF5F29] hover:bg-[#CC3D0A] text-white py-3 text-xs font-semibold uppercase tracking-wider rounded-sm transition-all duration-300 mt-2 cursor-pointer"
              >
                Book a Strategy Call
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
