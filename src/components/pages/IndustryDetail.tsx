import { ArrowLeft, CheckCircle, ArrowRight, ShieldCheck, HelpCircle, FileText, ClipboardList } from 'lucide-react';
import { motion } from 'motion/react';
import { PageType } from '../../types';
import { INDUSTRIES_DATA } from '../../data';

interface IndustryDetailProps {
  subId?: string;
  onNavigate: (page: PageType, subId?: string) => void;
}

export default function IndustryDetail({ subId, onNavigate }: IndustryDetailProps) {
  // Find current industry
  const ind = INDUSTRIES_DATA.find((i) => i.id === subId) || INDUSTRIES_DATA[0];

  return (
    <motion.div
      id={`industry-detail-${ind.id}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="relative pt-24 bg-dark-content"
    >
      
      {/* Back button */}
      <div className="max-w-7xl mx-auto px-6 pt-6 animate-fadeIn">
        <button
          onClick={() => onNavigate('industries')}
          className="group inline-flex items-center gap-2 font-mono text-[10px] tracking-widest text-[#FF5F29] uppercase font-bold hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Industry Specialties</span>
        </button>
      </div>

      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden py-24 px-6 border-b border-[#fafaf8]/5 mb-16">
        
        {/* Background Visual Asset Custom with Parallax Movement & Glow */}
        {ind.imageHref && (
          <motion.div 
            className="absolute inset-0 pointer-events-none overflow-hidden z-0"
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1.02, opacity: 0.18 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <img 
              src={ind.imageHref} 
              alt={ind.title} 
              className="w-full h-full object-cover filter saturate-[0.80] brightness-90"
              referrerPolicy="no-referrer"
            />
            {/* Elegant dark gradient overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0e] via-transparent to-[#0f0f0e]" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0f0f0e] via-transparent to-[#0f0f0e]" />
          </motion.div>
        )}

        <div className="max-w-3xl mx-auto relative z-10 text-center">
          <span className="font-mono text-[10px] tracking-widest text-[#FF5F29] uppercase font-bold px-3 py-1 bg-[#FF5F29]/10 rounded-full inline-block mb-6">
            Sector Specialty Strategy
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#FAFAF8] leading-[1.05] mb-6">
            {ind.title}
          </h1>
          <p className="font-sans text-base sm:text-lg text-[#FAFAF8]/70 leading-relaxed max-w-xl mx-auto font-light mb-8">
            {ind.shortDesc}
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="h-12 inline-flex items-center justify-center gap-2 bg-[#FF5F29] hover:bg-[#CC3D0A] text-white text-xs font-bold uppercase tracking-wider px-8 rounded-sm transition-all cursor-pointer shadow-lg shadow-[#FF5F29]/10"
          >
            Audit Your Ad Account
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Market Diagnosis Comparison */}
      <section className="px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20 animate-fadeIn">
        
        {/* Pain points */}
        <div className="bg-cinematic-hero border border-[#FF5F29]/15 p-8 sm:p-12 rounded-sm relative shadow-2xl">
          <span className="font-mono text-xxs tracking-widest text-[#FF5F29] uppercase font-bold">Standard Sector Friction</span>
          <h2 className="font-serif text-2xl font-bold text-[#FAFAF8] mt-2 mb-4">The Operational Gaps</h2>
          <p className="font-sans text-sm text-[#FAFAF8]/70 leading-relaxed font-light mb-6">
            {ind.marketPain}
          </p>
          <div className="border-t border-[#FF5F29]/10 pt-4 font-mono text-[11px] text-[#A9B3C2]">
            CHALLENGE: Unqualified dynamic target audiences, rising cost per acquisition, and manual filtering noise.
          </div>
        </div>

        {/* Opportunity Statement & Solution */}
        <div className="card-glass-premium p-8 sm:p-12 rounded-sm relative shadow-xl">
          <span className="font-mono text-xxs tracking-widest text-[#FF5F29] uppercase font-bold">The Strategic Advantage</span>
          <h2 className="font-serif text-2xl font-bold text-[#FAFAF8] mt-2 mb-4">Our Systems Solution</h2>
          <p className="font-sans text-sm text-[#FAFAF8]/70 leading-relaxed font-light mb-6">
            {ind.systemSolution}
          </p>
          <div className="border-t border-[#fafaf8]/5 pt-4 font-mono text-[11px] text-[#FF5F29]">
            ✓ COMPRISES: Standalone conversion landing hubs, custom pre-qualifiers, and direct CRM feedback bidding.
          </div>
        </div>

      </section>

      {/* Karachi Specific Restaurant Owner Assistance Case - Simple and Human Language */}
      {ind.id === 'restaurants' && (
        <section className="px-6 max-w-4xl mx-auto card-glass-premium border border-[#fafaf8]/10 p-8 rounded-sm mb-20 shadow-lg">
          <span className="font-mono text-[10px] tracking-widest text-[#FF5F29] uppercase font-bold block mb-1">Human-Friendly Local Operation Guidance</span>
          <h3 className="font-serif text-2xl font-bold text-[#FAFAF8] mb-4">Are you a Restaurant or Fast Food Owner in Karachi?</h3>
          <p className="font-sans text-sm text-neutral-300 leading-relaxed mb-6 font-light">
            We understand that restaurant owners are not technical specialists. You are experts at serving delicious food, but food portals like Foodpanda take up to a <span className="font-semibold text-[#FF5F29]">30% commission cut</span> of your hard-earned local sales. 
            <br /><br />
            Here is our simple, 3-step solution to help DHA and Clifton restaurant groups scale their direct customer ordering without complex programming:
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#111111]/60 p-5 rounded border border-[#fafaf8]/5 shadow-sm">
              <span className="font-mono text-xs text-[#FF5F29] font-bold">Step 1</span>
              <h4 className="font-serif text-base font-semibold text-[#FAFAF8] mt-2 mb-1">Simplified Mobile Menu</h4>
              <p className="font-sans text-xs text-neutral-400 leading-relaxed">
                We design a lightning-fast digital menu that loads in 1 second on mobile networks, guiding buyers to select dishes easily.
              </p>
            </div>
            <div className="bg-[#111111]/60 p-5 rounded border border-[#fafaf8]/5 shadow-sm">
              <span className="font-mono text-xs text-[#FF5F29] font-bold">Step 2</span>
              <h4 className="font-serif text-base font-semibold text-[#FAFAF8] mt-2 mb-1">Direct WhatsApp Ordering</h4>
              <p className="font-sans text-xs text-neutral-400 leading-relaxed">
                Orders route directly to your kitchen&apos;s WhatsApp number. No heavy tech dashboards or complex setups are required.
              </p>
            </div>
            <div className="bg-[#111111]/60 p-5 rounded border border-[#fafaf8]/5 shadow-sm">
              <span className="font-mono text-xs text-[#FF5F29] font-bold">Step 3</span>
              <h4 className="font-serif text-base font-semibold text-[#FAFAF8] mt-2 mb-1">Direct SMS Specials</h4>
              <p className="font-sans text-xs text-neutral-400 leading-relaxed">
                Send simple automated mobile text specials to loyal weekly diners to keep dining rooms active.
              </p>
            </div>
          </div>
          
          <p className="font-sans text-xs text-neutral-500 italic mt-6 text-center">
            Designed for local restaurateurs. No technical background of coding required.
          </p>
        </section>
      )}

      {/* Strategic Blueprint (Key Strategies) */}
      <section className="px-6 max-w-3xl mx-auto mb-20">
        <span className="font-mono text-xxs tracking-widest text-[#FF5F29] uppercase font-bold block text-center">Tactical Implementation</span>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#FAFAF8] text-center mt-2 mb-12">Key Strategies We Deploy</h2>
        
        <div className="flex flex-col gap-6">
          {ind.keyStrategies.map((strategy, idx) => (
            <div key={idx} className="flex items-start gap-4 p-5 card-glass-premium rounded-sm">
              <div className="w-6 h-6 flex items-center justify-center bg-[#FF5F29]/10 text-[#FF5F29] rounded font-mono text-xs font-bold shrink-0">
                0{idx + 1}
              </div>
              <div>
                <p className="font-sans text-sm sm:text-base text-[#FAFAF8]/95 font-medium">{strategy}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Industry Core Outcomes */}
      <section className="bg-dark-content border-y border-[#fafaf8]/5 py-16 px-6 text-center mb-20 shadow-sm">
        <div className="max-w-4xl mx-auto">
          <span className="font-mono text-[10px] tracking-widest text-[#FF5F29] uppercase font-bold">Audited Benchmarks</span>
          <h2 className="font-serif text-2xl sm:text-4xl font-extrabold text-[#FAFAF8] mt-2 mb-12">Average Industry Gains</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ind.metrics.map((metric, idx) => (
              <div key={idx} className="bg-[#111111]/60 p-6 rounded border border-[#fafaf8]/5 hover:border-[#FF5F29]/40 hover:shadow-lg transition-all shadow-sm">
                <span className="font-serif text-4xl font-extrabold text-[#FF5F29] block">{metric.value}</span>
                <span className="font-sans text-sm font-semibold text-[#FAFAF8] mt-2 block">{metric.label}</span>
                <span className="font-sans text-xs text-neutral-400 mt-1 block">{metric.subtext}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Linked Case Study Button if Available */}
      {ind.caseStudyRefId && (
        <section className="px-6 max-w-4xl mx-auto text-center mb-20">
          <div className="card-glass-premium border border-[#FF5F29]/35 p-8 sm:p-10 rounded-sm shadow-xl">
            <span className="font-mono text-xxs tracking-widest text-[#FF5F29] uppercase font-bold block mb-2">Verified Proof</span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#FAFAF8] mb-4">Review Case Study Audit Findings</h3>
            <p className="font-sans text-sm text-[#FAFAF8]/60 mb-6 max-w-md mx-auto leading-relaxed">
              We did not draft these strategies hypothetically. Review the complete tactical audit, landing page restructuring, and metrics findings for {ind.title}.
            </p>
            <button
              onClick={() => onNavigate('case-study-detail', ind.caseStudyRefId)}
              className="group inline-flex items-center gap-2 bg-[#FF5F29] hover:bg-[#CC3D0A] text-white px-6 py-3 text-xs font-semibold uppercase tracking-wider rounded-sm transition-all duration-300 hover:cursor-pointer"
            >
              <span>View Audited Results</span>
              <FileText className="w-4 h-4" />
            </button>
          </div>
        </section>
      )}

      {/* Direct strategic Call CTA */}
      <section className="py-16 px-6 bg-cinematic-hero text-center border-t border-[#FF5F29]/20 shadow-2xl">
        <div className="max-w-xl mx-auto">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-4">Want a Custom Performance Map?</h2>
          <p className="font-sans text-sm text-[#FAFAF8]/60 mb-8 max-w-md mx-auto font-light">
            Book a strategy session today. Our consulting partners will analyze your accounts and deliver an obligation-free, detailed performance growth map.
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="px-8 py-3.5 bg-[#FF5F29] hover:bg-[#CC3D0A] text-white text-xs font-bold uppercase tracking-wider rounded-sm transition-all"
          >
            Schedule Strategy Call
          </button>
        </div>
      </section>

    </motion.div>
  );
}
