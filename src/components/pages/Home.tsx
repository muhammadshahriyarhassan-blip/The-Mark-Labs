import React, { useState, CSSProperties, useRef, useEffect } from 'react';
import { ArrowRight, Sparkles, Shield, TrendingUp, CheckCircle, Clock, Zap, ArrowUpRight } from 'lucide-react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { PageType } from '../../types';
import { SERVICES_DATA, CASE_STUDIES_DATA, INDUSTRIES_DATA } from '../../data';

// ============================================================================
// PREMIUM FUTURISTIC HERO ASSETS CONFIGURATION
// Easily modify these values or swap image and video modes right here!
// ============================================================================
const HERO_CONFIG = {
  // Custom-generated cinematic workspace Mars asset
  marsPlanetUrl: '/src/assets/images/mars_planet_cinematic_1779680919643.png',

  // Custom-uploaded premium cinematic Mars video background
  // If the file is placed at this path on disk, the system plays it once on load,
  // falling back seamlessly to the high-contrast static poster if unavailable.
  marsVideoUrl: '/public/uploads/mars_video.mp4',

  // Smooth, premium slow circular rotation speeds (80s to 120s)
  marsRotationSpeed: 100, // Duration in seconds for a full 360° turn of Mars
};

interface HomeProps {
  onNavigate: (page: PageType, subId?: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const [activeSystemTab, setActiveSystemTab] = useState<'diagnose' | 'build' | 'optimize' | 'scale'>('diagnose');
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // React to scroll velocity & position for premium parallax effects
  const { scrollY } = useScroll();
  const shouldReduceMotion = useReducedMotion();

  // Precise scroll transformations to shrink & translate the Mars background on scroll
  const marsScaleRaw = useTransform(scrollY, [0, 800], [1, 0.78]);
  const marsYRaw = useTransform(scrollY, [0, 800], [0, -80]);

  // Handle accessibility and reduced-motion settings elegantly
  const marsScale = shouldReduceMotion ? 1 : marsScaleRaw;
  const marsScrollY = shouldReduceMotion ? 0 : marsYRaw;

  // Volumetric glows move subtly in tandem (ratio 0.08)
  const glowY = useTransform(scrollY, [0, 1000], [0, 80]);
  const glowParallaxY = shouldReduceMotion ? 0 : glowY;

  // Reactively autoplay from the beginning once on load / render
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {
        // Safe catch for browsers that prevent autoplay before user interaction
      });
    }
  }, []);

  const handleVideoEnd = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const video = e.currentTarget;
    video.pause();
    if (video.duration) {
      video.currentTime = video.duration; // Hold exactly on the last frame
    }
  };

  const showVideo = !shouldReduceMotion && !videoError;

  const systemTabs = [
    {
      id: 'diagnose' as const,
      num: '01',
      title: 'Diagnose & Audit',
      tagline: 'Locate conversion leaks & budget bleeding',
      details: 'Most brands waste 30-40% of their ad spend before we even start. We trace broad-match leaks, negative keyword neglect, slow speed bottlenecks, and user drop-off points directly inside your current funnel.',
      deliverable: 'A raw, data-backed Systems Friction Report showing precise metric gaps.',
      metric: '32% Avg Budget Realigned'
    },
    {
      id: 'build' as const,
      num: '02',
      title: 'Bespoke Funnel Build',
      tagline: 'Replace static forms with high-intent qualification',
      details: 'We construct beautiful standalone landers in React and multi-step conversational questionnaires that filter out low-value inquiries. Your sales reps only get notified of premium, ready-to-close accounts.',
      deliverable: 'High-speed desktop/mobile-optimized conversion portals.',
      metric: 'x3.2 Lead Interest Qualified'
    },
    {
      id: 'optimize' as const,
      num: '03',
      title: 'Feedback Optimizations',
      tagline: 'Train platform algorithms to hunt actual profit',
      details: 'We integrate your CRM directly back to ad channels using value-based offline tags. Instead of clicking metrics, Meta & Google search engines optimize bids based on closed contract volumes.',
      deliverable: 'Real-time multi-touch attribution dashboard matching true sales outcomes.',
      metric: '+62% Average ROAS Lift'
    },
    {
      id: 'scale' as const,
      num: '04',
      title: 'Dynamic Growth Scale',
      tagline: 'Unleash channel momentum sustainably',
      details: 'With creative velocity tests running weekly and attribution loops finalized, we scale across Meta, Search, display, and SEO, keeping your marketing efficiency ratio (MER) exceptionally stable.',
      deliverable: 'Omnipresent local or international organic and paid domination.',
      metric: '4.2x Average Channel LTV:CAC'
    }
  ];

  const currentSystem = systemTabs.find(t => t.id === activeSystemTab)!;

  return (
    <motion.div
      id="home-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="relative pt-24"
    >
      
      {/* Cinematic Hero Section */}
      <section 
        id="hero" 
        className="relative min-h-screen flex items-center justify-start overflow-hidden py-32 lg:py-40 px-6 sm:px-12 md:px-16 lg:px-20 bg-[#040609]"
      >
        {/* Cinematic Deep Star-Free Velvet Navy/Black Background Layout (Focus stays purely on Mars) */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F14] via-[#040608] to-neutral-950 z-0 pointer-events-none" />

        {/* Dense centered dynamic radial glow anchor to embed Mars into the core depth */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center">
          <div className="w-[100vw] h-[100vw] max-w-[1200px] max-h-[1200px] bg-brand-primary/5 rounded-full blur-[165px] opacity-45" />
        </div>
        {/* Full-width Cinematic Mars Video/Background Layer with Scroll Parallax & Shrink */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden w-full h-full">
          <motion.div
            style={{ 
              scale: marsScale,
              y: marsScrollY,
              transformOrigin: 'center center'
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="w-full h-full relative"
          >
            {showVideo ? (
              <video
                ref={videoRef}
                src={HERO_CONFIG.marsVideoUrl}
                poster={HERO_CONFIG.marsPlanetUrl}
                autoPlay
                muted
                playsInline
                preload="auto"
                onEnded={handleVideoEnd}
                onError={() => setVideoError(true)}
                className="w-full h-full object-cover select-none"
                style={{ 
                  objectPosition: 'center right',
                  filter: 'saturate(0.9) brightness(0.8)',
                  willChange: 'transform'
                }}
              />
            ) : (
              <img
                src={HERO_CONFIG.marsPlanetUrl}
                alt="Mars Planet Background Fallback"
                className="w-full h-full object-cover select-none filter saturate-[0.85] brightness-[0.75]"
                style={{ 
                  objectPosition: 'center right',
                  willChange: 'transform'
                }}
                referrerPolicy="no-referrer"
              />
            )}
            
            {/* Soft edge ambient mask to blend the cinematic background layers seamlessly */}
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_30%,rgba(4,6,9,0.2)_70%,#040609_100%)] mix-blend-multiply" />
          </motion.div>
        </div>

        {/* Global Cinematic Vignette & Gradient Overlays above Mars to preserve text contrast with maximum transparency */}
        <div className="absolute inset-0 pointer-events-none z-[1] bg-gradient-to-t from-neutral-950 via-transparent to-[#0b0f14]/60" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 pointer-events-none z-[1] bg-gradient-to-t from-neutral-950 to-transparent" />
        <div className="absolute inset-y-0 left-0 w-full lg:w-[45%] pointer-events-none z-[1] bg-gradient-to-r from-[#040609]/70 to-transparent" />

        {/* Floating subtle signal neon glows moving gracefully */}
        <motion.div 
          className="absolute inset-0 pointer-events-none overflow-hidden z-[1]"
          style={{ y: glowParallaxY }}
        >
          {/* Soft signal line pulses moving cleanly across the background space */}
          <motion.div 
            className="absolute top-[35%] left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-primary/10 to-transparent shadow-[0_0_8px_rgba(255,95,41,0.08)]"
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 11, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div 
            className="absolute top-[75%] left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-primary/5 to-transparent"
            animate={{ x: ['100%', '-100%'] }}
            transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
          />
        </motion.div>
        
        {/* Foreground Content Panel */}
        <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col items-start justify-center min-h-[calc(100vh-160px)]">
          
          <div className="max-w-3xl text-left flex flex-col items-start justify-center">
            {/* Tagline Indicator */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-brand-primary/10 border border-brand-primary/20 text-brand-primary font-mono text-[10px] tracking-widest uppercase rounded-full mb-8"
            >
              <Sparkles className="w-3 h-3" />
              <span>Selective Growth Partner for Mid-Sized Businesses</span>
            </motion.div>

            {/* Core bold statement */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-brand-offwhite leading-[1.08] mb-8 select-none"
            >
              Scale with a <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-dark">growth system</span> built to convert.
            </motion.h1>

            {/* Supporting copy focus on qualified leads */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="font-sans text-base sm:text-lg text-brand-offwhite/85 max-w-2xl mb-10 leading-relaxed font-light break-normal"
            >
              We build scalable, custom-engineered lead acquisition systems and interactive checkout funnels for companies in Karachi, the US, UK, and Canada. No marketing fluff. Just data-proven margin expansion.
            </motion.p>

            {/* Two CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-4 w-full"
            >
              <button
                onClick={() => onNavigate('contact')}
                className="w-full sm:w-auto h-12 inline-flex items-center justify-center gap-2 bg-brand-primary hover:bg-brand-dark text-brand-offwhite text-xs font-bold uppercase tracking-widest px-8 rounded-sm transition-all duration-300 shadow-xl shadow-brand-primary/10 cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
              >
                Book a Strategy Call
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('case-studies')}
                className="w-full sm:w-auto h-12 inline-flex items-center justify-center gap-2 bg-transparent hover:bg-white/5 text-brand-offwhite border border-white/15 text-xs font-bold uppercase tracking-widest px-8 rounded-sm transition-all cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
              >
                Explore Case Studies
              </button>
            </motion.div>
          </div>

          {/* Dynamic numeric overview bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="w-full grid grid-cols-2 lg:grid-cols-4 gap-6 pt-16 mt-16 border-t border-brand-offwhite/5 text-left"
          >
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-bold text-brand-primary">$85M+</p>
              <p className="font-mono text-[10px] uppercase text-[#6B6B6B] mt-1 tracking-wider">Client Revenue Scale</p>
            </div>
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-bold text-brand-primary">-38%</p>
              <p className="font-mono text-[10px] uppercase text-[#6B6B6B] mt-1 tracking-wider">Average Cost-Per-Acquisition CPL</p>
            </div>
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-bold text-brand-primary">6.4x</p>
              <p className="font-mono text-[10px] uppercase text-[#6B6B6B] mt-1 tracking-wider">Record E-commerce ROAS</p>
            </div>
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-bold text-brand-primary">100%</p>
              <p className="font-mono text-[10px] uppercase text-[#6B6B6B] mt-1 tracking-wider">Sovereign Data Protection</p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Cinematic Logo Marquee */}
      <section id="trust-bar" className="py-12 bg-dark-content border-y border-[#fafaf8]/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="font-mono text-[9px] uppercase tracking-widest text-[#6B6B6B] mb-8">Trusted by Established Operators Globally</p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 opacity-70 grayscale hover:opacity-100 transition-opacity">
            <span className="font-serif font-bold text-xl tracking-wider text-[#FAFAF8]/80">SOVEREIGN HEALTH</span>
            <span className="font-sans font-black text-2xl tracking-tighter text-[#FAFAF8]/80">AURA_ATHLETE</span>
            <span className="font-serif italic text-lg text-[#FAFAF8]/80">Verdant Solar Inc.</span>
            <span className="font-sans font-bold text-xl uppercase tracking-widest text-[#FAFAF8]/80">Apex Academy</span>
            <span className="font-mono text-base text-[#FAFAF8]/80">HomeOps Solutions</span>
          </div>
        </div>
      </section>

      {/* Animated Growth System Section */}
      <section id="growth-systems" className="py-24 bg-dark-content px-6 relative border-b border-[#fafaf8]/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-[10px] tracking-widest text-[#FF5F29] uppercase font-bold">The Core Framework</span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#FAFAF8] mt-2 mb-4">
            How we double marketing efficiency.
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#FAFAF8]/60 leading-relaxed font-light">
            We don’t just throw ads at a wall. We engineer aligned end-to-end user pipelines that intercept, filter, qualify, score, and book your incoming contracts automatically.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {systemTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveSystemTab(tab.id)}
              className={`p-4 text-left border rounded-sm transition-all text-sm relative hover:cursor-pointer ${
                activeSystemTab === tab.id
                  ? 'bg-cinematic-hero border-[#FF5F29] shadow-lg shadow-[#FF5F29]/10'
                  : 'bg-[#111723]/40 border-[#fafaf8]/10 hover:border-[#fafaf8]/20'
              }`}
            >
              <span className="font-mono text-xs text-[#FF5F29] block mb-2">{tab.num}</span>
              <span className="font-serif text-base font-semibold text-[#FAFAF8] block">{tab.title}</span>
              <span className="font-sans text-[10px] text-[#6B6B6B] block mt-1 line-clamp-1">{tab.tagline}</span>
              {activeSystemTab === tab.id && (
                <div className="absolute bottom-0 left-0 w-full h-[3px] bg-[#FF5F29]" />
              )}
            </button>
          ))}
        </div>

        {/* Interactive Highlight Panel */}
        <div className="card-glass-premium p-8 sm:p-12 rounded-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[340px]">
          <div className="lg:col-span-7">
            <span className="font-mono text-xxs tracking-widest text-[#FF5F29] uppercase font-bold block mb-2">Phase Overview</span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#FAFAF8] mb-4">
              {currentSystem.title}
            </h3>
            <p className="font-mono text-xs text-[#FF5F29] italic mb-4">
              &quot;{currentSystem.tagline}&quot;
            </p>
            <p className="font-sans text-sm sm:text-base text-[#FAFAF8]/70 leading-relaxed mb-6 font-light">
              {currentSystem.details}
            </p>
            <div className="border-t border-[#fafaf8]/5 pt-4">
              <span className="font-mono text-xxs uppercase text-[#6B6B6B] block">Primary System Outcome:</span>
              <p className="font-sans text-xs text-[#FAFAF8]/90 font-medium mt-1 inline-flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-[#FF5F29] shrink-0" />
                {currentSystem.deliverable}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#1a1a1a]/80 backdrop-blur border border-[#fafaf8]/10 p-6 rounded-sm text-center relative overflow-hidden group min-h-[280px] flex flex-col justify-center">
            {/* Services Funnel (Funnel Motion Video 6-10s Loop overlay) */}
            <motion.div 
              className="absolute inset-0 z-0 pointer-events-none opacity-[0.22] filter saturate-50"
              animate={{
                scale: [1.0, 1.05, 1.0],
                rotate: [0, 0.5, 0]
              }}
              transition={{
                duration: 9,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <img 
                src="/src/assets/images/services_funnel_1779402667051.png" 
                alt="Layered Funnel System Pipeline" 
                className="w-full h-full object-cover mix-blend-screen"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            
            {/* Flow dots converging onto the center */}
            <div className="absolute inset-0 z-0 pointer-events-none">
              <motion.div 
                className="absolute w-1.5 h-1.5 rounded-full bg-[#FF5F29]/60 filter blur-[1px]"
                animate={{
                  x: ['20%', '50%'],
                  y: ['10%', '60%'],
                  opacity: [0, 1, 0]
                }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeIn" }}
              />
              <motion.div 
                className="absolute w-1.5 h-1.5 rounded-full bg-[#FF5F29]/80 filter blur-[1px]"
                animate={{
                  x: ['80%', '50%'],
                  y: ['15%', '60%'],
                  opacity: [0, 1, 0]
                }}
                transition={{ duration: 4.1, repeat: Infinity, ease: "easeIn", delay: 1.2 }}
              />
              <motion.div 
                className="absolute w-2 h-2 rounded-full bg-[#FF5F29]/90 shadow-[0_0_8px_#FF5F29]"
                animate={{
                  scale: [1, 1.4, 1],
                  opacity: [0.6, 1, 0.6]
                }}
                transition={{ duration: 2.5, repeat: Infinity }}
                style={{ left: '50%', top: '60%', translateX: '-50%', translateY: '-50%' }}
              />
            </div>

            <div className="relative z-10">
              <TrendingUp className="w-10 h-10 text-[#FF5F29] mx-auto mb-4" />
              <span className="font-mono text-[9px] uppercase tracking-widest text-[#6B6B6B] block">Historical Performance</span>
              <p className="font-serif text-4xl sm:text-5xl font-black text-[#FAFAF8] mt-2 mb-1 tracking-tight">
                {currentSystem.metric}
              </p>
              <span className="font-sans text-xs text-[#6B6B6B] block">Consolidated portfolio average metric scale</span>
              <button
                 onClick={() => onNavigate('contact')}
                 className="mt-6 w-full py-2.5 bg-transparent hover:bg-[#FF5F29] border border-[#FF5F29]/30 hover:border-[#FF5F29] text-[#FAFAF8] text-xs uppercase tracking-wider font-semibold rounded-sm transition-all duration-300 cursor-pointer relative z-20"
              >
                Auditing Process details
              </button>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* Premium Services Grid Overview Section */}
      <section id="services-preview" className="py-24 bg-dark-content px-6 border-b border-[#fafaf8]/5">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="font-mono text-[10px] tracking-widest text-[#FF5F29] uppercase font-bold">Unmatched Capabilities</span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#FAFAF8] mt-2">
                Engineered growth channels.
              </h2>
            </div>
            <button
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-[#FF5F29] hover:underline cursor-pointer"
            >
              View all 10 modular capabilities
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Cards Bento-style grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_DATA.slice(0, 6).map((service) => (
              <div
                key={service.id}
                onClick={() => onNavigate('service-detail', service.id)}
                className="card-glass-premium card-glass-premium-hover p-8 rounded-sm transition-all duration-400 group cursor-pointer flex flex-col justify-between hover:-translate-y-1 relative"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs text-[#6B6B6B]">SYSTEMS ACQUISITION</span>
                    <div className="w-2 h-2 rounded-full bg-[#fafaf8]/10 group-hover:bg-[#FF5F29] transition-colors" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#FAFAF8] group-hover:text-[#FF5F29] transition-colors mb-2">
                    {service.title}
                  </h3>
                  <p className="font-sans text-xs text-[#FAFAF8]/50 mb-6 leading-relaxed line-clamp-2">
                    {service.shortDesc}
                  </p>
                </div>

                <div className="border-t border-[#fafaf8]/5 pt-4 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase text-[#6B6B6B]">Typical outcome</span>
                  <span className="font-serif text-lg font-bold text-[#FF5F29]">
                    {service.metrics[0].value} {service.metrics[0].label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Numerical Data Plus Story Case Study Section */}
      <section id="cases-preview" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-[10px] tracking-widest text-[#FF5F29] uppercase font-bold">Documented Proof</span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#FAFAF8] mt-2 mb-4">
            Our historical results.
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#FAFAF8]/60 leading-relaxed font-light">
            We analyze performance with high-contrast, double-blind metric validation. We let audited data speak, not agency hyperbole.
          </p>
        </div>

        {/* Cinematic Case Study Dashboard Banner with Parallax Movement & Glow (6-8s loop) */}
        <div className="mb-14 relative w-full h-[220px] md:h-[300px] rounded-sm overflow-hidden border border-[#fafaf8]/10 group">
          <motion.div 
            className="absolute inset-0 z-0"
            animate={{
              scale: [1.02, 1.05, 1.02],
              y: [-3, 3, -3]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <img 
              src="/src/assets/images/case_study_loop_keyframe_1779402958479.png" 
              alt="Systems Performance Metrics Analysis" 
              className="w-full h-full object-cover opacity-30 mix-blend-screen filter saturate-50"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0e] via-transparent to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f0f0e] via-transparent to-transparent z-10" />
          
          <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10 z-20">
            <span className="font-mono text-[9px] uppercase tracking-wider text-[#FF5F29] font-bold">Systems Diagnostics Pipeline</span>
            <h3 className="font-serif text-xl md:text-2xl font-extrabold text-[#FAFAF8] mt-1.5 max-w-xl">
              Engineered case files of verified customer scale.
            </h3>
            <p className="font-sans text-xs md:text-sm text-[#FAFAF8]/60 mt-1 max-w-lg font-light leading-relaxed">
              We replace standard claims with cryptographic conversion audits and real-time CRM matching.
            </p>
          </div>
        </div>

        {/* Bento Grid Case studies */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {CASE_STUDIES_DATA.slice(0, 2).map((study) => (
            <div
              key={study.id}
              onClick={() => onNavigate('case-study-detail', study.id)}
              className="card-glass-premium card-glass-premium-hover rounded-sm overflow-hidden p-8 flex flex-col justify-between group cursor-pointer transition-all duration-400 hover:-translate-y-1"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#FF5F29] px-2 py-0.5 bg-[#FF5F29]/10 rounded">
                    {study.industry}
                  </span>
                  <span className="font-mono text-[10px] text-[#6B6B6B]">Case Study / Data Verified</span>
                </div>
                
                <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#FAFAF8] group-hover:text-[#FF5F29] transition-colors leading-tight mb-4">
                  {study.title}
                </h3>
                
                <p className="font-sans text-sm text-[#FAFAF8]/60 line-clamp-3 mb-8 font-light">
                  {study.context}
                </p>

                {/* Key Metrics Grid */}
                <div className="grid grid-cols-2 gap-4 border-t border-[#fafaf8]/5 pt-6 mb-4">
                  {study.metrics.slice(0, 2).map((m, idx) => (
                    <div key={idx} className="bg-[#111723]/30 p-3 rounded-sm border border-[#fafaf8]/5">
                      <span className="font-mono text-[9px] uppercase text-[#6B6B6B] block leading-none">{m.label}</span>
                      <span className="font-serif text-2xl sm:text-3xl font-bold text-[#FAFAF8] mt-1 block">{m.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="text-right mt-4">
                <span className="font-mono text-xxxs text-[#6B6B6B] group-hover:text-[#FF5F29] uppercase font-bold inline-flex items-center gap-1">
                  Full system breakdown <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process Timeline Section */}
      <section id="process-timeline" className="py-24 bg-dark-content px-6 relative border-y border-[#fafaf8]/5">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="font-mono text-[10px] tracking-widest text-[#FF5F29] uppercase font-bold">The Engagement Roadmap</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#FAFAF8] mt-2 mb-4">
              Our 6-phase implementation system.
            </h2>
            <p className="font-sans text-sm sm:text-base text-neutral-400 leading-relaxed font-light">
              We deploy our team methodically. This ensures minimal internal friction and structured execution at every milestone.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 relative">
            {/* Elegant connection lines */}
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-[#fafaf8]/5 hidden lg:block -translate-y-1/2 pointer-events-none" />

            {[
              { phase: 'Phase 01', title: 'Audit Diagnostic', duration: 'Wk 1', desc: 'Isolate semantic waste, trace user flow friction, set KPI markers.' },
              { phase: 'Phase 02', title: 'Strategy Architecture', duration: 'Wk 2', desc: 'Formulate messaging targets, map funnel paths, budget models.' },
              { phase: 'Phase 03', title: 'Systems Build', duration: 'Wk 3-4', desc: 'Develop customized React pages, script high-converting visual ad assets.' },
              { phase: 'Phase 04', title: 'Launch Deployment', duration: 'Wk 5', desc: 'Initiate tracking integrations, launch consolidated campaigns.' },
              { phase: 'Phase 05', title: 'Attribution Optimize', duration: 'Wk 6+', desc: 'Calibrate conversions, feed verified offline values back to algorithms.' },
              { phase: 'Phase 06', title: 'Scalable Expansion', duration: 'Ongoing', desc: 'Optimize channel spend, deploy broad targeting, maximize ROAS.' }
            ].map((step, idx) => (
              <div
                key={idx}
                className="card-glass-premium border border-[#fafaf8]/10 p-6 rounded-sm relative z-10 flex flex-col justify-between hover:border-[#FF5F29] hover:shadow-lg transition-all group duration-300 animate-slideUp"
              >
                <div>
                  <span className="font-mono text-xs text-[#FF5F29] font-bold block">{step.phase}</span>
                  <span className="font-sans text-xs text-[#6B6B6B] block mt-1">{step.duration}</span>
                  <h3 className="font-serif text-base font-semibold text-[#FAFAF8] mt-4 mb-2 group-hover:text-[#FF5F29] transition-all">
                    {step.title}
                  </h3>
                  <p className="font-sans text-xs text-neutral-400 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Industries Expertise Preview Carousel */}
      <section id="industries-preview" className="py-24 bg-dark-content px-6 border-b border-[#fafaf8]/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-4">
          <div>
            <span className="font-mono text-[10px] tracking-widest text-[#FF5F29] uppercase font-bold">Deep Verticals</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#FAFAF8] mt-2">
              Industries we scale.
            </h2>
          </div>
          <button
            onClick={() => onNavigate('industries')}
            className="text-xs text-[#FF5F29] hover:underline font-semibold uppercase tracking-wider"
          >
            All 7 industries overview &rarr;
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INDUSTRIES_DATA.slice(0, 4).map((ind) => (
            <div
              key={ind.id}
              onClick={() => onNavigate('industry-detail', ind.id)}
              className="card-glass-premium card-glass-premium-hover rounded-sm p-6 flex flex-col justify-between min-h-[220px] cursor-pointer group hover:-translate-y-1 relative overflow-hidden"
            >
              {ind.imageHref && (
                <div className="absolute inset-0 z-0 opacity-[0.08] group-hover:opacity-[0.16] transition-opacity duration-500 pointer-events-none">
                  <img
                    src={ind.imageHref}
                    alt={ind.title}
                    className="w-full h-full object-cover grayscale brightness-90"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-[#0f0f0e]/20" />
                </div>
              )}
              
              <div className="relative z-10">
                <TrendingUp className="w-6 h-6 text-[#FF5F29] mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-serif text-lg font-bold text-[#FAFAF8] group-hover:text-[#FF5F29] transition-colors">
                  {ind.title}
                </h3>
                <p className="font-sans text-xs text-[#FAFAF8]/50 mt-2 leading-relaxed line-clamp-3 font-light font-sans">
                  {ind.shortDesc}
                </p>
              </div>
              <span className="font-mono text-[9px] text-[#FF5F29] uppercase font-bold tracking-wider inline-flex items-center gap-1 mt-4 relative z-10">
                View industry strategy &rarr;
              </span>
            </div>
          ))}
        </div>
        </div>
      </section>

      {/* Premium Trust / Testimonial block */}
      <section id="testimonials" className="py-24 bg-dark-content px-6 border-y border-[#fafaf8]/5">
        <div className="max-w-4xl mx-auto text-center">
          <span className="font-mono text-[10px] tracking-widest text-[#FF5F29] uppercase font-bold">The Strategic Verdict</span>
          
          <div className="relative mt-8">
            <span className="absolute -top-12 left-1/2 -translate-x-1/2 text-9xl font-serif text-white/[0.03] pointer-events-none select-none">&ldquo;</span>
            <blockquote className="font-serif text-xl sm:text-3xl text-[#FAFAF8]/90 italic leading-relaxed mb-8 relative z-10">
              &quot;The Mark Labs didn’t pitch us useless impressions or meaningless clicks. They assessed our multi-location clinics, constructed an elegant qualification assessment funnel, and optimized our bids based on direct CRM consultations. Our surgical bookings climbed 112% as a direct result.&quot;
            </blockquote>
          </div>
          
          <div className="border-t border-[#fafaf8]/10 pt-6 inline-flex flex-col items-center">
            <p className="font-serif text-sm font-semibold text-[#FAFAF8]">Dr. Harrison Vance, MD</p>
            <p className="font-mono text-[9px] uppercase text-[#6B6B6B] mt-1 tracking-widest">Sovereign Medical Group / CMO</p>
          </div>
        </div>
      </section>

      {/* Final Conversion CTA Banner */}
      <section id="conversion-cta" className="py-24 px-6 max-w-5xl mx-auto text-center relative overflow-hidden">
        
        {/* Background Visual Asset (CTA Section Video 5-7s Loop representation) */}
        <motion.div 
          className="absolute inset-0 pointer-events-none overflow-hidden z-0 rounded-sm"
          animate={{
            scale: [1.02, 1.05, 1.02],
            y: [-2, 2, -2]
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <img 
            src="/src/assets/images/cta_loop_keyframe_1779402982521.png" 
            alt="Strategic Inbound Briefing Room" 
            className="w-full h-full object-cover opacity-20 mix-blend-screen filter saturate-50"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Shadow overlays for dramatic depth */}
        <div className="absolute inset-0 bg-[#0f0f0e]/60 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0e] via-transparent to-[#0f0f0e] z-10" />

        <div className="relative z-20 max-w-2xl mx-auto py-14 px-8 border border-[#FF5F29]/15 bg-[#1a1a1a]/85 backdrop-blur-md rounded-sm">
          <span className="font-mono text-[10px] uppercase text-[#FF5F29] font-bold tracking-widest block mb-2">Commercial Optimization</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#FAFAF8] mt-2 mb-4">
            Are you ready to build a system?
          </h2>
          <p className="font-sans text-sm text-[#FAFAF8]/60 mb-8 max-w-md mx-auto leading-relaxed font-light">
            Stop giving your capital away to average search configurations and broad unqualified dynamic target groups. Set up a selective Strategy Call today.
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="group relative inline-flex items-center gap-2.5 bg-[#FF5F29] hover:bg-[#CC3D0A] text-white px-8 h-12 text-xs font-bold uppercase tracking-wider rounded-sm transition-all duration-300 cursor-pointer shadow-lg shadow-[#FF5F29]/10"
          >
            Book a Strategy Call
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
          </button>
        </div>
      </section>

    </motion.div>
  );
}
