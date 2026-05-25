import { ArrowRight, BookOpen, Clock, Calendar, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { PageType } from '../../types';
import { INSIGHTS_DATA } from '../../data';

interface InsightsListProps {
  onNavigate: (page: PageType, subId?: string) => void;
}

export default function InsightsList({ onNavigate }: InsightsListProps) {
  return (
    <motion.div
      id="insights-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="relative pt-28 pb-20 px-6 max-w-7xl mx-auto animate-fadeIn"
    >
      
      {/* Header Statement */}
      <div className="border-b border-[#fafaf8]/5 pb-12 mb-16 text-center max-w-3xl mx-auto">
        <span className="font-mono text-[10px] tracking-widest text-[#FF5F29] uppercase font-bold">Tactical Literature</span>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold text-[#FAFAF8] mt-2 mb-6">
          Growth & Attribution Insights
        </h1>
        <p className="font-sans text-base sm:text-lg text-[#FAFAF8]/60 leading-relaxed font-light">
          No generic listicles or basic digital concepts. We publish rigorous, technical conversion blueprints, marketing audit teardowns, and analytical conversion guidelines.
        </p>
      </div>

      {/* Featured First Article */}
      {INSIGHTS_DATA.length > 0 && (
        <div
          onClick={() => onNavigate('insight-detail', INSIGHTS_DATA[0].id)}
          className="group card-glass-premium border-[#FF5F29]/25 hover:border-[#FF5F29]/40 p-8 sm:p-12 rounded-sm cursor-pointer mb-16 transition-all duration-400 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-4 self-center text-[#6B6B6B]">
            <div className="flex items-center gap-1.5 font-mono text-xs text-[#FF5F29] mb-3 font-semibold">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>FEATURED Blueprints</span>
            </div>
            
            <p className="font-serif text-4xl font-extrabold text-[#FAFAF8] leading-tight mb-4">The Frontline Scale</p>
            <p className="font-sans text-xs text-[#6B6B6B] leading-relaxed max-w-xs font-light">
              Our core strategist publishes deep marketing audits, outline leaks, and analytical solutions every week.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-4 text-[10px] font-mono text-[#6B6B6B] mb-3">
              <span className="px-2.5 py-0.5 bg-[#FF5F29]/10 text-[#FF5F29] rounded font-bold uppercase">{INSIGHTS_DATA[0].category}</span>
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-[#FF5F29]" /> {INSIGHTS_DATA[0].readTime}</span>
              <span>•</span>
              <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-[#FF5F29]" /> {INSIGHTS_DATA[0].publishedAt}</span>
            </div>

            <h2 className="font-serif text-2xl sm:text-3.5xl font-extrabold text-[#FAFAF8] group-hover:text-[#FF5F29] transition-colors leading-tight mb-4">
              {INSIGHTS_DATA[0].title}
            </h2>

            <p className="font-sans text-sm text-[#FAFAF8]/60 leading-relaxed font-light mb-6">
              {INSIGHTS_DATA[0].summary}
            </p>

            <span className="font-mono text-xxs text-[#FF5F29] uppercase font-bold inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-all">
              Read complete blueprint paper <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      )}

      {/* Grid of Remaining Articles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {INSIGHTS_DATA.slice(1).map((article) => (
          <div
            key={article.id}
            onClick={() => onNavigate('insight-detail', article.id)}
            className="group block card-glass-premium card-glass-premium-hover p-8 rounded-sm transition-all duration-400 cursor-pointer flex flex-col justify-between min-h-[340px]"
          >
            <div>
              <div className="flex flex-wrap items-center gap-4 text-[10px] font-mono text-[#6B6B6B] mb-4">
                <span className="px-2 py-0.5 bg-[#FF5F29]/10 text-[#FF5F29] rounded font-bold uppercase">{article.category}</span>
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-[#FF5F29]" /> {article.readTime}</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-[#FF5F29]" /> {article.publishedAt}</span>
              </div>

              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#FAFAF8] group-hover:text-[#FF5F29] transition-colors leading-tight mb-3">
                {article.title}
              </h2>

              <p className="font-sans text-xs sm:text-sm text-[#FAFAF8]/55 leading-relaxed font-light line-clamp-3 mb-6">
                {article.summary}
              </p>
            </div>

            <span className="font-mono text-xxs text-[#FF5F29] uppercase font-bold inline-flex items-center gap-1 pt-4 border-t border-[#fafaf8]/5">
              Read editorial article &rarr;
            </span>

          </div>
        ))}
      </div>

    </motion.div>
  );
}
