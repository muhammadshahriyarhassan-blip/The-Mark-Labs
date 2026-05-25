import { ShieldCheck, Compass, Target, Award, Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { PageType } from '../../types';

interface AboutProps {
  onNavigate: (page: PageType, subId?: string) => void;
}

export default function About({ onNavigate }: AboutProps) {
  return (
    <motion.div
      id="about-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="relative pt-24 bg-dark-content"
    >
      
      {/* Monumental header */}
      <section className="py-16 px-6 max-w-7xl mx-auto border-b border-[#fafaf8]/5 text-center mb-16">
        <div className="max-w-3xl mx-auto">
          <span className="font-mono text-[10px] tracking-widest text-[#FF5F29] uppercase font-bold px-3 py-1 bg-[#FF5F29]/10 rounded-full inline-block mb-6">
            The Mark Labs Manifesto
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-white leading-none mb-6">
            Sustained Commercial Systems
          </h1>
          <p className="font-sans text-base sm:text-lg text-[#FAFAF8]/60 leading-relaxed font-light max-w-2xl mx-auto">
            We operate as an elite growth systems agency. We do not write fluff ad copy or play with vanity clicks. We construct connected commercial acquisitions systems for premier global operators.
          </p>
        </div>
      </section>

      {/* Editorial Leadership Banner */}
      <section className="px-6 max-w-7xl mx-auto mb-20 relative rounded-sm overflow-hidden border border-[#fafaf8]/5">
        <div className="aspect-[4/3] sm:aspect-[16/9] md:aspect-[21/9] w-full relative">
          <img 
            src="/src/assets/images/about_leadership_1779402719404.png" 
            alt="Strategic Leadership Roundtable" 
            className="w-full h-full object-cover filter saturate-[0.6] contrast-[1.02] opacity-80"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0e] via-transparent to-[#0f0f0e]/10" />
        </div>
      </section>

      {/* Core Philosophies (3 Columns) */}
      <section className="px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        
        <div className="card-glass-premium card-glass-premium-hover p-8 rounded-sm shadow-xl">
          <div className="p-2.5 bg-[#FF5F29]/10 text-[#FF5F29] rounded w-fit mb-6">
            <Compass className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-xl font-bold text-white mb-3">Systems over Ads</h3>
          <p className="font-sans text-xs sm:text-sm text-[#FAFAF8]/60 leading-relaxed font-light">
            Launching search ads without automated multi-step lead filtering, clean UTM attributions, and dynamic CRM loops is an unnecessary waste of advertising budget. We build connected acquisition pipelines.
          </p>
        </div>

        <div className="card-glass-premium card-glass-premium-hover p-8 rounded-sm shadow-xl">
          <div className="p-2.5 bg-[#FF5F29]/10 text-[#FF5F29] rounded w-fit mb-6">
            <Target className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-xl font-bold text-white mb-3">Margin over Clicks</h3>
          <p className="font-sans text-xs sm:text-sm text-[#FAFAF8]/60 leading-relaxed font-light">
            Advertising dashboards are filled with misleading attribution metrics. We evaluate progress based on actual revenue outcomes and confirmed CRM close rates.
          </p>
        </div>

        <div className="card-glass-premium card-glass-premium-hover p-8 rounded-sm shadow-xl">
          <div className="p-2.5 bg-[#FF5F29]/10 text-[#FF5F29] rounded w-fit mb-6">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-xl font-bold text-white mb-3">Strict Client Capacity</h3>
          <p className="font-sans text-xs sm:text-sm text-[#FAFAF8]/60 leading-relaxed font-light">
            To guarantee world-class delivery, we limit our active core clients to a maximum of 15 groups. This capacity restriction ensures dedicated attention and precise execution for every partner.
          </p>
        </div>

      </section>

      {/* Operational Capabilities split */}
      <section className="bg-dark-content border-y border-[#fafaf8]/5 py-20 px-6 mb-20 shadow-sm">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6">
            <span className="font-mono text-xxs tracking-widest text-[#FF5F29] uppercase font-bold">Unparalleled Alignment</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#FAFAF8] mt-2 mb-6">Built for established brands that demand precision.</h2>
            <p className="font-sans text-sm sm:text-base text-neutral-300 leading-relaxed font-light mb-8">
              We started The Mark Labs because we were tired of standard agencies pitching automated template campaigns and charging monthly retainers without delivering real visual or technical output. 
              <br /><br />
              We combine robust custom engineering in React with strategic search and social marketing to deliver clean, compounding results.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#FF5F29] shrink-0" />
                <span className="font-sans text-sm text-[#FAFAF8] font-medium">HIPAA Compliant Structures</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#FF5F29] shrink-0" />
                <span className="font-sans text-sm text-[#FAFAF8] font-medium">Value-Based Smart Bidding</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#FF5F29] shrink-0" />
                <span className="font-sans text-sm text-[#FAFAF8] font-medium">Bespoke UI Design</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#FF5F29] shrink-0" />
                <span className="font-sans text-sm text-[#FAFAF8] font-medium">Attribution Cleansing</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 card-glass-premium border border-[#fafaf8]/10 p-8 sm:p-10 rounded-sm relative shadow-2xl">
            <div className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-[#FF5F29]/10 text-[#FF5F29] rounded-full font-bold">
              ★
            </div>
            <span className="font-mono text-xs text-[#FF5F29] font-bold block mb-2">PARTNERSHIP CORE VALUES</span>
            <h3 className="font-serif text-2xl font-bold text-[#FAFAF8] mb-4">Are we a match?</h3>
            <p className="font-sans text-xs sm:text-sm text-neutral-300 leading-relaxed font-light mb-6">
              We look for established business partners with validated product offerings, active budgets over $5,000/month, and a dedication to standard, long-term systematic improvements. 
              <br /><br />
              If you are looking for overnight fixes, we are likely not the right partner. If you want sustainable, repeatable, and scalable commercial frameworks, let&apos;s talk.
            </p>
            <button
              onClick={() => onNavigate('contact')}
              className="w-full py-3.5 bg-[#FF5F29] hover:bg-[#CC3D0A] text-white text-xs font-bold uppercase tracking-wider rounded-sm transition-all shadow-md cursor-pointer"
            >
              Analyze Your Opportunities
            </button>
          </div>

        </div>
      </section>

      {/* Leadership Section */}
      <section className="px-6 max-w-7xl mx-auto mb-20">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="font-mono text-xxs tracking-widest text-[#FF5F29] uppercase font-bold">The Core Partners</span>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white mt-1 mb-4">Leadership Overview</h2>
          <p className="font-sans text-sm text-[#FAFAF8]/60 font-light leading-relaxed">
            Every account engagement and funnel build is personally structured and overseen by our founding partners.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="card-glass-premium p-6 rounded text-center shadow-xl">
            <div className="w-16 h-16 rounded-full bg-[#FF5F29] flex items-center justify-center text-white font-serif font-bold text-2xl mx-auto mb-4 shadow">
              J
            </div>
            <h3 className="font-serif text-lg font-bold text-white">Julian Vance</h3>
            <p className="font-mono text-[9px] uppercase text-[#FF5F29] mt-0.5 tracking-wider">Chief Strategy Officer</p>
            <p className="font-sans text-xs text-[#FAFAF8]/70 mt-4 leading-relaxed font-light">
              Led conversion and ad acquisition strategies for major e-commerce platforms and elective surgeon chains across North America.
            </p>
          </div>

          <div className="card-glass-premium p-6 rounded text-center shadow-xl">
            <div className="w-16 h-16 rounded-full bg-[#FF5F29] flex items-center justify-center text-white font-serif font-bold text-2xl mx-auto mb-4 shadow">
              E
            </div>
            <h3 className="font-serif text-lg font-bold text-white">Elias Thorne</h3>
            <p className="font-mono text-[9px] uppercase text-[#FF5F29] mt-0.5 tracking-wider">Head of Growth Systems</p>
            <p className="font-sans text-xs text-[#FAFAF8]/70 mt-4 leading-relaxed font-light">
              Managed over $40M in search and paid social campaigns, focused on structural attribution cleanliness and algorithm tuning.
            </p>
          </div>

          <div className="card-glass-premium p-6 rounded text-center shadow-xl">
            <div className="w-16 h-16 rounded-full bg-[#FF5F29] flex items-center justify-center text-white font-serif font-bold text-2xl mx-auto mb-4 shadow">
              S
            </div>
            <h3 className="font-serif text-lg font-bold text-white">Sienna Sterling</h3>
            <p className="font-mono text-[9px] uppercase text-[#FF5F29] mt-0.5 tracking-wider">Director of Conversions</p>
            <p className="font-sans text-xs text-[#FAFAF8]/70 mt-4 leading-relaxed font-light">
              Oversees visual development, UX wireframing, and custom React interface engineering across global delivery operations.
            </p>
          </div>

        </div>
      </section>

      {/* Bottom Conversion Section */}
      <section className="py-20 bg-cinematic-hero border-t border-[#FF5F29]/20 text-center px-6 shadow-2xl">
        <div className="max-w-2xl mx-auto">
          <span className="font-mono text-xxs uppercase text-[#FF5F29] font-bold tracking-widest block mb-1">Begin Your Transformation</span>
          <h2 className="font-serif text-3xl font-bold text-white mb-4">Ready to operate with premium clarity?</h2>
          <p className="font-sans text-sm text-[#FAFAF8]/60 mb-8 max-w-md mx-auto font-light">
            We are selective partners. Set up a Strategy Call to discover if your conversion benchmarks qualify for a complimentary systems audit.
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="group relative inline-flex items-center gap-2 bg-[#FF5F29] hover:bg-[#CC3D0A] text-white px-8 h-12 text-xs font-semibold uppercase tracking-wider rounded-sm transition-all cursor-pointer shadow-lg"
          >
            Book a Strategy Call
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

    </motion.div>
  );
}
