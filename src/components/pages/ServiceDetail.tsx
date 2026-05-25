import { ArrowLeft, CheckCircle, ArrowRight, ShieldCheck, Activity, Settings, RefreshCw, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { PageType } from '../../types';
import { SERVICES_DATA } from '../../data';

interface ServiceDetailProps {
  subId?: string;
  onNavigate: (page: PageType, subId?: string) => void;
}

export default function ServiceDetail({ subId, onNavigate }: ServiceDetailProps) {
  // Find current service
  const service = SERVICES_DATA.find((s) => s.id === subId) || SERVICES_DATA[0];

  return (
    <motion.div
      id={`service-detail-${service.id}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="relative pt-24 bg-dark-content"
    >
      
      {/* Back to all button */}
      <div className="max-w-7xl mx-auto px-6 pt-6">
        <button
          onClick={() => onNavigate('services')}
          className="group inline-flex items-center gap-2 font-mono text-[10px] tracking-widest text-[#FF5F29] uppercase font-bold hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
          <span>Back to all capabilities</span>
        </button>
      </div>

      {/* Hero Presentation */}
      <section className="py-12 px-6 max-w-7xl mx-auto text-center border-b border-[#fafaf8]/5 mb-16">
        <div className="max-w-3xl mx-auto">
          <span className="font-mono text-[10px] tracking-widest text-[#FF5F29] uppercase font-bold px-3 py-1 bg-[#FF5F29]/10 rounded-full inline-block mb-6">
            Bespoke Growth System
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#FAFAF8] leading-[1.1] mb-6">
            {service.heroStatement}
          </h1>
          <p className="font-sans text-base sm:text-lg text-[#FAFAF8]/60 leading-relaxed max-w-xl mx-auto font-light mb-8">
            {service.shortDesc}
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="h-12 inline-flex items-center justify-center gap-2 bg-[#FF5F29] hover:bg-[#CC3D0A] text-white text-xs font-bold uppercase tracking-wider px-8 rounded-sm transition-all cursor-pointer shadow-lg shadow-[#FF5F29]/10"
          >
            Audit this System and convert
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Comparison Grid */}
      <section className="px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        
        {/* Left Side: The Growth Gap */}
        <div className="bg-cinematic-hero border border-[#FF5F29]/15 p-8 sm:p-12 rounded-sm relative shadow-2xl">
          <div className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-red-950/20 text-[#FF5F29] rounded-full font-bold">
            !
          </div>
          <span className="font-mono text-xxs tracking-widest text-[#FF5F29] uppercase font-bold">Standard Industry Gap</span>
          <h2 className="font-serif text-2xl font-bold text-[#FAFAF8] mt-2 mb-4">The Growth Gap</h2>
          <p className="font-sans text-sm text-[#FAFAF8]/70 leading-relaxed font-light mb-6">
            {service.growthGap}
          </p>
          <div className="border-t border-[#FF5F29]/10 pt-4 font-mono text-[11px] text-[#A9B3C2]">
            RESULT: Saturated audience parameters, attribution errors, and wasted customer acquisition capital.
          </div>
        </div>

        {/* Right Side: Our Connected System */}
        <div className="card-glass-premium border-l-4 border-l-[#FF5F29] p-8 sm:p-12 rounded-sm relative shadow-xl">
          <div className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-[#FF5F29]/10 text-[#FF5F29] rounded-full font-bold">
            ✓
          </div>
          <span className="font-mono text-xxs tracking-widest text-[#FF5F29] uppercase font-bold">Our Aligned Workflow</span>
          <h2 className="font-serif text-2xl font-bold text-[#FAFAF8] mt-2 mb-4">The Mark Labs System</h2>
          <p className="font-sans text-sm text-[#FAFAF8]/70 leading-relaxed font-light mb-6">
            {service.ourSystem}
          </p>
          <div className="border-t border-[#fafaf8]/5 pt-4 font-mono text-[11px] text-[#FF5F29]">
            ✓ OUTCOME: Clear offline CRM sync, predictable ad CTR metrics, and maximum target ROAS margins.
          </div>
        </div>

      </section>

      {/* High-Impact Metrics Grid */}
      <section className="bg-dark-content border-y border-[#fafaf8]/5 py-16 px-6 mb-20 text-center">
        <div className="max-w-7xl mx-auto">
          <span className="font-mono text-[10px] tracking-widest text-[#FF5F29] uppercase font-bold">Audited Portfolio Benchmarks</span>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#FAFAF8] mt-2 mb-12">Average service outcomes.</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {service.metrics.map((metric, idx) => (
              <div key={idx} className="card-glass-premium border border-[#fafaf8]/10 p-6 rounded-sm hover:border-[#FF5F29]/40 hover:shadow-lg transition-all">
                <span className="font-serif text-4xl sm:text-5xl font-black text-[#FF5F29] tracking-tight block">{metric.value}</span>
                <span className="font-sans text-sm font-semibold text-[#FAFAF8] mt-3 block">{metric.label}</span>
                <span className="font-sans text-xs text-neutral-400 mt-1 block">{metric.subtext}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Deliverables & Methodology */}
      <section className="px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        
        {/* Left: Methodology */}
        <div>
          <span className="font-mono text-xxs tracking-widest text-[#FF5F29] uppercase font-bold">Applied Sciences</span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#FAFAF8] mt-2 mb-6">Our Methodology</h2>
          <p className="font-sans text-sm text-[#FAFAF8]/60 mb-8 leading-relaxed font-light">
            We avoid standard administrative check-ins. Instead, we execute our proprietary conversion systems based on thorough mathematical analysis.
          </p>
          
          <div className="flex flex-col gap-4">
            {service.methodology.map((m, idx) => (
              <div key={idx} className="flex items-start gap-3 card-glass-premium p-4 rounded border border-[#fafaf8]/5">
                <div className="w-5 h-5 flex items-center justify-center bg-[#FF5F29]/10 text-[#FF5F29] text-xs font-bold rounded shrink-0">
                  {idx + 1}
                </div>
                <span className="font-sans text-sm text-[#FAFAF8]/80">{m}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Deliverables List */}
        <div className="card-glass-premium border border-[#fafaf8]/10 p-8 sm:p-10 rounded-sm">
          <span className="font-mono text-xxs tracking-widest text-[#FF5F29] uppercase font-bold">Core Hand-offs</span>
          <h2 className="font-serif text-2xl font-bold text-[#FAFAF8] mt-2 mb-6">Systems Deliverables</h2>
          <p className="font-sans text-xs text-[#6B6B6B] mb-6 uppercase tracking-wider font-semibold block">EVERY ACCOUNT INTEGRATION RECEIVES COMPLETE EXPORTS</p>
          
          <ul className="flex flex-col gap-4">
            {service.deliverables.map((d, idx) => (
              <li key={idx} className="flex items-center gap-3 font-sans text-sm text-[#FAFAF8]/80 pb-3 border-b border-[#fafaf8]/5">
                <CheckCircle className="w-4 h-4 text-[#FF5F29] shrink-0" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>

      </section>

      {/* Systems Diagnostic Sequences (The Stepper) */}
      <section className="px-6 max-w-7xl mx-auto mb-20">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="font-mono text-xxs tracking-widest text-[#FF5F29] uppercase font-bold">Operational Integration</span>
          <h3 className="font-serif text-2xl sm:text-4xl font-bold text-[#FAFAF8] mt-2 mb-4">Systems implementation sequence</h3>
          <p className="font-sans text-sm text-[#FAFAF8]/60 font-light leading-relaxed">
            Our teams execute in highly structured sprints to guarantee clear and predictable metrics handoffs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {service.diagnosticSteps.map((step, idx) => (
            <div key={idx} className="card-glass-premium card-glass-premium-hover border border-[#fafaf8]/10 p-6 rounded-sm relative group overflow-hidden transition-all duration-300">
              <div className="absolute top-0 right-0 w-12 h-12 bg-[#FF5F29]/5 rounded-bl-full flex items-center justify-end p-2 border-b border-l border-[#fafaf8]/5">
                <span className="font-mono text-xs text-[#FF5F29] font-bold">0{idx + 1}</span>
              </div>
              
              <div className="mb-6 shrink-0 text-[#FF5F29]">
                {idx === 0 && <Activity className="w-6 h-6" />}
                {idx === 1 && <Settings className="w-6 h-6" />}
                {idx === 2 && <RefreshCw className="w-6 h-6 animate-spin-slow" />}
              </div>
              
              <h4 className="font-serif text-lg font-bold text-[#FAFAF8] mb-2">{step.title}</h4>
              <p className="font-sans text-xs text-[#FAFAF8]/65 leading-relaxed font-light">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Booking Block */}
      <section className="py-16 px-6 bg-cinematic-hero border-t border-[#FF5F29]/20 text-center">
        <div className="max-w-2xl mx-auto">
          <span className="font-mono text-xxs uppercase tracking-widest text-[#FF5F29] font-bold">Immediate Diagnosis</span>
          <h2 className="font-serif text-3xl font-bold text-[#FAFAF8] mt-2 mb-4">Ready to audit your {service.title} setup?</h2>
          <p className="font-sans text-sm text-[#FAFAF8]/60 mb-8 font-light">
            Book an obligation-free systems strategy review. We’ll examine your campaigns, maps, and conversion elements to isolate clear cost optimizations.
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="px-8 h-12 inline-flex items-center gap-2 bg-[#FF5F29] hover:bg-[#CC3D0A] text-white text-xs font-bold uppercase tracking-wider rounded-sm transition-all cursor-pointer"
          >
            Schedule Strategy Call Now
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

    </motion.div>
  );
}
