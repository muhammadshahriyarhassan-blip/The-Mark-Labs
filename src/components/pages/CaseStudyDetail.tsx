import { ArrowLeft, CheckCircle, ArrowRight, ShieldCheck, FileText, ClipboardList, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { PageType } from '../../types';
import { CASE_STUDIES_DATA } from '../../data';

interface CaseStudyDetailProps {
  subId?: string;
  onNavigate: (page: PageType, subId?: string) => void;
}

export default function CaseStudyDetail({ subId, onNavigate }: CaseStudyDetailProps) {
  // Find current case study
  const study = CASE_STUDIES_DATA.find((c) => c.id === subId) || CASE_STUDIES_DATA[0];

  return (
    <motion.div
      id={`case-study-detail-${study.id}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="relative pt-24 bg-dark-content"
    >
      
      {/* Back button */}
      <div className="max-w-7xl mx-auto px-6 pt-6 mb-8">
        <button
          onClick={() => onNavigate('case-studies')}
          className="group inline-flex items-center gap-2 font-mono text-[10px] tracking-widest text-[#FF5F29] uppercase font-bold hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
          <span>Back to verified proof</span>
        </button>
      </div>

      {/* Hero Banner */}
      <section className="px-6 max-w-7xl mx-auto border-b border-[#fafaf8]/5 pb-10 mb-12">
        <div className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="font-mono text-[9px] uppercase tracking-widest text-[#FF5F29] px-2.5 py-1 bg-[#FF5F29]/10 rounded font-bold">
              {study.industry}
            </span>
            <span className="font-mono text-xs text-[#6B6B6B]">CLIENT: {study.clientName}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#FAFAF8] leading-[1.12] mb-6">
            {study.title}
          </h1>

      {/* Scope list */}
          <div className="flex flex-wrap gap-2">
            {study.scope.map((tag, idx) => (
              <span key={idx} className="font-mono text-[10px] uppercase text-[#6B6B6B] border border-[#fafaf8]/10 bg-[#111723]/30 px-3 py-1 rounded">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Numerical outcome dashboard row */}
      <section className="px-6 max-w-7xl mx-auto mb-16 select-none animate-fadeIn">
        <div className="card-glass-premium p-6 sm:p-8 rounded-sm grid grid-cols-2 lg:grid-cols-4 gap-6 text-center shadow-2xl">
          {study.metrics.map((m, idx) => (
            <div key={idx} className="bg-[#111723]/30 border border-[#fafaf8]/5 p-4 rounded-sm relative overflow-hidden group shadow">
              <div className="absolute top-0 right-0 w-12 h-12 bg-[#FF5F29]/3 rounded-bl-full pointer-events-none" />
              <span className="font-serif text-3xl sm:text-4xl font-black text-[#FF5F29] block group-hover:scale-105 transition-transform duration-300">
                {study.metrics[idx].value}
              </span>
              <span className="font-sans text-[10px] uppercase tracking-wider text-[#6B6B6B] block mt-2">
                {study.metrics[idx].label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Grid: Context & Initial Pain points */}
      <section className="px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
        
        {/* Left: Background context */}
        <div className="lg:col-span-7">
          <span className="font-mono text-xxs tracking-widest text-[#FF5F29] uppercase font-bold">The Initial State</span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#FAFAF8] mt-2 mb-4">Historical Context</h2>
          <p className="font-sans text-sm sm:text-base text-[#FAFAF8]/70 leading-relaxed font-light mb-6">
            {study.context}
          </p>
          
          <div className="p-6 bg-[#111723]/40 border-l-2 border-[#FF5F29] rounded-sm">
            <span className="font-mono text-[10px] uppercase text-[#6B6B6B] block">PRIMARY GROWTH BOTTLENECK:</span>
            <p className="font-sans text-xs text-[#FAFAF8]/80 italic mt-1 font-light leading-relaxed">
              Uncoordinated marketing structures. Channels operated in isolated silos, resulting in duplicate conversions and massive media buy leaks.
            </p>
          </div>
        </div>

        {/* Right: Gaps isolated (Audit) */}
        <div className="lg:col-span-5 card-glass-premium border border-red-500/20 p-8 rounded-sm shadow-xl">
          <span className="font-mono text-xxs tracking-widest text-red-400 uppercase font-bold">Isolated Bottlenecks</span>
          <h2 className="font-serif text-2xl font-bold text-white mt-1 mb-6">Growth Gaps Audited</h2>
          
          <ul className="flex flex-col gap-5">
            {study.growthGaps.map((gap, idx) => (
              <li key={idx} className="flex items-start gap-3 pb-4 border-b border-[#fafaf8]/5 last:border-0 last:pb-0">
                <div className="w-5 h-5 flex items-center justify-center bg-red-950/20 text-[#CC3D0A] text-xs font-bold rounded shrink-0">
                  !
                </div>
                <span className="font-sans text-xs sm:text-sm text-[#FAFAF8]/85 font-light leading-relaxed">
                  {gap}
                </span>
              </li>
            ))}
          </ul>
        </div>

      </section>

      {/* Process: Systems Solutions Implemented */}
      <section className="bg-dark-content border-y border-[#fafaf8]/5 py-20 px-6 mb-20 shadow-sm">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-mono text-[10px] tracking-widest text-[#FF5F29] uppercase font-bold">Systems Resolution</span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#FAFAF8] mt-2 mb-4">Core Strategies Implemented</h2>
            <p className="font-sans text-sm text-neutral-300 font-light leading-relaxed">
              We did not apply administrative fixes. We realigned tracking configurations, built speed-focused landing experiences, and structured negative lists.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {study.strategyImplemented.map((strat, idx) => (
              <div key={idx} className="bg-[#111111]/60 border border-[#fafaf8]/5 p-6 rounded-sm relative shadow-sm hover:border-[#FF5F29]/40 hover:shadow-lg transition-all">
                <span className="font-mono text-[#FF5F29] text-xs font-bold block mb-4">STRATEGY 0{idx + 1}</span>
                <p className="font-sans text-sm text-neutral-300 font-light leading-relaxed">
                  {strat}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Funnel Modifications Breakdown */}
      <section className="px-6 max-w-4xl mx-auto mb-20">
        <span className="font-mono text-xxs tracking-widest text-[#FF5F29] uppercase font-bold block text-center">Conversion Architecture</span>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#FAFAF8] text-center mt-2 mb-12">Funnel & Campaign Modifications</h2>

        <div className="flex flex-col gap-6">
          {study.funnelChanges.map((change, idx) => (
            <div key={idx} className="flex items-start gap-4 p-6 card-glass-premium rounded-sm hover:-translate-y-0.5 transition-all shadow-md">
              <CheckCircle className="w-5 h-5 text-[#FF5F29] shrink-0 mt-0.5" />
              <p className="font-sans text-sm sm:text-base text-[#FAFAF8]/90 font-light leading-relaxed">
                {change}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Audited Outcomes & Metrics Section */}
      <section className="px-6 max-w-7xl mx-auto mb-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        <div className="lg:col-span-7">
          <span className="font-mono text-xxs tracking-widest text-[#FF5F29] uppercase font-bold">The Verdict Outcomes</span>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#FAFAF8] mt-2 mb-6">Audited Commercial Results</h2>
          <p className="font-sans text-sm sm:text-base text-[#FAFAF8]/60 leading-relaxed font-light mb-8">
            These metrics are gathered directly from real customer billing software and live CRM logs. No simulated platform numbers or duplicate conversions are recorded.
          </p>

          <div className="flex flex-col gap-4">
            {study.outcomes.map((out, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <div className="h-5 w-5 bg-[#FF5F29]/10 text-[#FF5F29] rounded flex items-center justify-center shrink-0 text-xs font-bold">
                  ✓
                </div>
                <span className="font-sans text-sm text-[#FAFAF8]/85 font-medium">{out}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-cinematic-hero border border-[#FF5F29]/25 p-8 rounded-sm text-center relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-[#FF5F29]/5 blur-2xl rounded-full pointer-events-none" />
          <TrendingUp className="w-12 h-12 text-[#FF5F29] mx-auto mb-4" />
          <span className="font-mono text-xxs uppercase tracking-wider text-[#6B6B6B] block">Total System Scaling Lift</span>
          <p className="font-serif text-5xl font-black text-white mt-3 mb-2">
            {study.metrics[0].value}
          </p>
          <p className="font-sans text-xs text-[#FAFAF8]/70 px-4 leading-relaxed font-light mb-6">
            Average sustained improvement inside the active conversion channels.
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="w-full py-3.5 bg-[#FF5F29] hover:bg-[#CC3D0A] text-white text-xs uppercase font-bold tracking-wider rounded-sm transition-all cursor-pointer"
          >
            Replicate This System
          </button>
        </div>

      </section>

      {/* Strategic booking section */}
      <section className="py-20 bg-dark-content border-t border-[#fafaf8]/10 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-serif text-3xl font-extrabold text-[#FAFAF8] mb-4">Want to duplicate these exact commercial gains?</h2>
          <p className="font-sans text-sm text-[#FAFAF8]/60 mb-8 max-w-md mx-auto font-light">
            Each business receives a custom audit mapping their exact customer conversion leaks. Apply for a selective strategy session now.
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="px-8 h-12 inline-flex items-center gap-2 bg-[#FF5F29] hover:bg-[#CC3D0A] text-white text-xs font-bold uppercase tracking-wider rounded-sm transition-all"
          >
            Apply for Strategy Session Today
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

    </motion.div>
  );
}
