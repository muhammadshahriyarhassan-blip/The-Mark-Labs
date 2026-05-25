import { ChevronRight, ArrowUpRight, TrendingUp, HelpCircle, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';
import { PageType } from '../../types';
import { INDUSTRIES_DATA } from '../../data';

interface IndustriesOverviewProps {
  onNavigate: (page: PageType, subId?: string) => void;
}

export default function IndustriesOverview({ onNavigate }: IndustriesOverviewProps) {
  return (
    <motion.div
      id="industries-overview-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="relative pt-28 pb-20 px-6 max-w-7xl mx-auto"
    >
      
      {/* Header block */}
      <div className="border-b border-[#fafaf8]/5 pb-12 mb-16 text-center max-w-3xl mx-auto">
        <span className="font-mono text-[10px] tracking-widest text-[#FF5F29] uppercase font-bold">Strategic Sectors</span>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold text-[#FAFAF8] mt-2 mb-6">
          Industries We Scale
        </h1>
        <p className="font-sans text-base sm:text-lg text-[#FAFAF8]/60 leading-relaxed font-light">
          We don&apos;t apply generic guidelines. We focus strictly on selective consumer, corporate, health, and solar spaces where conversion architectures deliver rapid results.
        </p>
      </div>

      {/* Grid of All 7 Industries */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {INDUSTRIES_DATA.map((ind) => (
          <div
            key={ind.id}
            onClick={() => onNavigate('industry-detail', ind.id)}
            className="group card-glass-premium card-glass-premium-hover rounded-sm overflow-hidden hover:translate-y-[-2px] transition-all duration-400 cursor-pointer flex flex-col justify-between min-h-[380px]"
          >
            <div>
              {/* Premium Industry Cinematic Banner */}
              {ind.imageHref && (
                <div className="w-full h-44 overflow-hidden relative border-b border-[#fafaf8]/5">
                  <img
                    src={ind.imageHref}
                    alt={ind.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter saturate-[0.85] brightness-90"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent opacity-85" />
                </div>
              )}
              
              <div className="p-6 pb-0">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-1.5 bg-[#FF5F29]/10 text-[#FF5F29] rounded">
                    <TrendingUp className="w-4 h-4 shrink-0" />
                  </div>
                  {ind.id === 'restaurants' ? (
                    <span className="font-mono text-[8px] bg-[#FF5F29]/10 text-[#FF5F29] px-2 py-0.5 rounded uppercase font-bold tracking-widest">
                      Karachi Core Highlight
                    </span>
                  ) : (
                    <span className="font-mono text-xxxs text-[#6B6B6B]">VERTICAL CORE</span>
                  )}
                </div>

                <h2 className="font-serif text-xl font-bold text-[#FAFAF8] group-hover:text-[#FF5F29] transition-colors mb-2">
                  {ind.title}
                </h2>

                <p className="font-sans text-xs text-[#FAFAF8]/60 leading-relaxed font-light line-clamp-3">
                  {ind.shortDesc}
                </p>
              </div>
            </div>

            <div className="p-6 pt-4 border-t border-[#fafaf8]/5 mt-4 flex items-center justify-between text-xs font-mono text-[#6B6B6B]">
              <span className="group-hover:text-[#FF5F29] transition-colors inline-flex items-center gap-1 font-bold">
                View industry strategy &rarr;
              </span>
              <span className="text-[#FF5F29] font-serif font-extrabold">{ind.metrics[0].value} {ind.metrics[0].label}</span>
            </div>

          </div>
        ))}
      </div>

      {/* Special Regional Delivery Highlight Box */}
      <div className="mt-16 card-glass-premium p-8 rounded-sm max-w-4xl mx-auto text-left relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF5F29]/3 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row items-center gap-6 justify-between">
          <div>
            <span className="font-mono text-[9px] uppercase tracking-wider text-[#FF5F29] font-bold block mb-2">Hospitality & Direct-to-Consumer Specialization</span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#FAFAF8] mb-2">Karachi Regional Delivery Hub</h3>
            <p className="font-sans text-xs sm:text-sm text-[#FAFAF8]/60 leading-relaxed font-light max-w-xl">
              By nesting our premium design engineering and catering systems operations directly in DHA, Karachi, we couple local business operations with high-fidelity React performance delivery. We offer local fast food owners clean, automated systems to scale margins without complex coding overhead.
            </p>
          </div>
          <button
            onClick={() => onNavigate('industry-detail', 'restaurants')}
            className="whitespace-nowrap font-sans text-xs bg-[#FF5F29] hover:bg-[#CC3D0A] text-white font-bold uppercase tracking-wider px-6 py-3 rounded-sm transition-all"
          >
            Review Restaurant Systems
          </button>
        </div>
      </div>

    </motion.div>
  );
}
