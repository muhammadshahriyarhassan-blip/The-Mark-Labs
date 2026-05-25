import { ArrowRight, Sparkles, Clipboard, ShieldAlert, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { PageType } from '../../types';
import { CASE_STUDIES_DATA } from '../../data';

interface CaseStudiesListProps {
  onNavigate: (page: PageType, subId?: string) => void;
}

export default function CaseStudiesList({ onNavigate }: CaseStudiesListProps) {
  return (
    <motion.div
      id="case-studies-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="relative pt-28 pb-20 px-6 max-w-7xl mx-auto"
    >
      
      {/* Header */}
      <div className="border-b border-[#fafaf8]/5 pb-10 mb-10 text-center max-w-3xl mx-auto animate-fadeIn">
        <span className="font-mono text-[10px] tracking-widest text-[#FF5F29] uppercase font-bold">Audited Success</span>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold text-[#FAFAF8] mt-2 mb-6">
          Case Studies & Proof
        </h1>
        <p className="font-sans text-base sm:text-lg text-[#FAFAF8]/60 leading-relaxed font-light">
          We do not post standard, vague testimonials. We examine historical business challenges, locate system bottlenecks, and implement structured solutions. Review our verified performance outcome archives below.
        </p>
      </div>

      {/* Editorial Results Dashboard Banner */}
      <div className="mb-14 relative w-full h-[220px] md:h-[320px] rounded-sm overflow-hidden border border-[#fafaf8]/10 group shadow-2xl">
        <img 
          src="/src/assets/images/case_study_banner_1779402702399.png" 
          alt="Systems Diagnostics Metrics Analysis Dashboard" 
          className="w-full h-full object-cover opacity-50 filter saturate-[0.5] contrast-[1.05] group-hover:scale-[1.02] duration-[6s] transition-transform"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0f0f0e] via-[#0f0f0e]/30 to-transparent p-6 md:p-10 z-20">
          <span className="font-mono text-[9px] uppercase tracking-wider text-[#FF5F29] font-bold">Systems Diagnostic Lab</span>
          <h2 className="font-serif text-xl sm:text-3xl font-bold text-white mt-1.5 max-w-2xl">
            Cryptographic scaling verification and real-time CRM matching.
          </h2>
          <p className="font-sans text-xs text-[#FAFAF8]/60 mt-1 max-w-lg font-light leading-relaxed">
            All outcomes represent absolute third-party verification under secure NDAs.
          </p>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f0f0e]/50 via-transparent to-transparent z-10" />
      </div>

      {/* Grid of Case Studies */}
      <div className="flex flex-col gap-12">
        {CASE_STUDIES_DATA.map((study, idx) => (
          <div
            key={study.id}
            onClick={() => onNavigate('case-study-detail', study.id)}
            className="group card-glass-premium card-glass-premium-hover rounded-sm p-8 sm:p-12 transition-all duration-400 cursor-pointer grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            {/* Left Metrics column */}
            <div className="lg:col-span-4 bg-cinematic-hero border border-[#FF5F29]/15 p-6 rounded-sm grid grid-cols-2 gap-4 text-center select-none relative overflow-hidden shrink-0 shadow-xl">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#FF5F29]/3 rounded-bl-full pointer-events-none" />
              {study.metrics.map((m, mIdx) => (
                <div key={mIdx} className="p-3 bg-[#111723]/40 rounded-sm border border-[#fafaf8]/5">
                  <span className="font-serif text-2xl sm:text-3xl font-extrabold text-[#FF5F29] block">
                    {m.value}
                  </span>
                  <span className="font-sans text-[9px] uppercase tracking-wider text-[#6B6B6B] mt-1 block">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Right details column */}
            <div className="lg:col-span-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#FF5F29] px-2 py-0.5 bg-[#FF5F29]/10 rounded">
                    {study.industry}
                  </span>
                  <span className="font-mono text-xs text-[#6B6B6B]">CASE 0{idx + 1} / AUDITED IMPACT</span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#FAFAF8] group-hover:text-[#FF5F29] transition-colors leading-tight mb-4">
                  {study.title}
                </h2>

                <p className="font-sans text-sm text-[#FAFAF8]/60 line-clamp-2 leading-relaxed mb-6 font-light">
                  {study.context}
                </p>

                {/* Scope items display */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {study.scope.map((tag, tIdx) => (
                    <span key={tIdx} className="font-mono text-[9px] uppercase text-[#6B6B6B] border border-[#fafaf8]/5 px-2.5 py-1 rounded bg-[#111723]/30">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="text-right border-t border-[#fafaf8]/5 pt-4">
                <span className="font-mono text-xxs text-[#FF5F29] uppercase font-bold inline-flex items-center gap-1.5 group-hover:translate-x-1.5 transition-all">
                  Read complete analysis findings &rarr;
                </span>
              </div>
            </div>

          </div>
        ))}
      </div>

    </motion.div>
  );
}
