import { ArrowRight, CheckCircle, Flame, Target, Compass, Award, ShieldAlert, Monitor, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { PageType } from '../../types';
import { SERVICES_DATA } from '../../data';

interface ServicesOverviewProps {
  onNavigate: (page: PageType, subId?: string) => void;
}

export default function ServicesOverview({ onNavigate }: ServicesOverviewProps) {
  
  // Assign appropriate aesthetic icons based on service index
  const getServiceIcon = (id: string) => {
    switch (id) {
      case 'google-ppc':
        return <Target className="w-6 h-6 text-[#FF5F29]" />;
      case 'meta-ads':
        return <Flame className="w-6 h-6 text-[#FF5F29]" />;
      case 'performance-marketing':
        return <Compass className="w-6 h-6 text-[#FF5F29]" />;
      case 'lead-generation-funnels':
        return <Award className="w-6 h-6 text-[#FF5F29]" />;
      case 'landing-page-optimization':
        return <Monitor className="w-6 h-6 text-[#FF5F29]" />;
      default:
        return <Sparkles className="w-6 h-6 text-[#FF5F29]" />;
    }
  };

  return (
    <motion.div
      id="services-overview-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="relative pt-28 pb-20 px-6 max-w-7xl mx-auto"
    >
      
      {/* Header Statement */}
      <div className="border-b border-[#fafaf8]/5 pb-12 mb-16 text-center max-w-3xl mx-auto">
        <span className="font-mono text-[10px] tracking-widest text-[#FF5F29] uppercase font-bold">The Mark Labs Capabilities</span>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold text-[#FAFAF8] mt-2 mb-6">
          Growth Channels & Systems
        </h1>
        <p className="font-sans text-base sm:text-lg text-[#FAFAF8]/60 leading-relaxed font-light">
          We construct modular commercial operations designed around compounding customer metrics. Select a system focus below to view the entire operational audit, deliverables, and metrics pipeline.
        </p>
      </div>

      {/* Private Pricing Notice */}
      <div className="mb-12 bg-cinematic-hero border border-[#FF5F29]/15 p-4 rounded-sm flex flex-col sm:flex-row items-center justify-between gap-4 max-w-4xl mx-auto shadow-xl">
        <div className="flex items-center gap-3">
          <ShieldAlert className="w-5 h-5 text-[#FF5F29]" />
          <p className="font-sans text-xs text-[#FAFAF8]/80 text-left">
            <span className="font-semibold text-white">Private Pricing Architecture:</span> In alignment with our strict commitment to tailored, world-class enterprise services, we do not issue generic package prices. Complete financial cost details are provided post-audit.
          </p>
        </div>
        <button
          onClick={() => onNavigate('contact')}
          className="font-mono text-[10px] uppercase font-bold bg-[#FF5F29] hover:bg-[#CC3D0A] text-white px-4 py-2 rounded-sm transition-all whitespace-nowrap"
        >
          Request Custom Quote
        </button>
      </div>

      {/* Grid of All 10 Services */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {SERVICES_DATA.map((service, index) => (
          <div
            key={service.id}
            onClick={() => onNavigate('service-detail', service.id)}
            className="group block card-glass-premium card-glass-premium-hover p-8 rounded-sm hover:translate-y-[-2px] transition-all duration-400 cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="p-2.5 bg-[#141414] rounded border border-[#fafaf8]/5">
                  {getServiceIcon(service.id)}
                </div>
                <span className="font-mono text-xs text-[#6B6B6B]">CAPABILITY 0{index + 1}</span>
              </div>

              <h2 className="font-serif text-2xl font-bold text-[#FAFAF8] group-hover:text-[#FF5F29] transition-colors mb-3">
                {service.title}
              </h2>

              <p className="font-sans text-sm text-[#FAFAF8]/65 mb-6 leading-relaxed font-light">
                {service.shortDesc}
              </p>

              {/* Quick Details List (Methodology) */}
              <div className="flex flex-col gap-2 pt-4 border-t border-[#fafaf8]/5 mb-6">
                {service.methodology.slice(0, 2).map((m, mIdx) => (
                  <span key={mIdx} className="font-sans text-xs text-[#6B6B6B] flex items-center gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-[#FF5F29] shrink-0" />
                    {m}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Metrics Teaser */}
            <div className="flex items-center justify-between pt-4 border-t border-[#fafaf8]/5 text-sm">
              <div>
                <span className="font-mono text-[9px] uppercase text-[#6B6B6B] block">Primary Target Milestone</span>
                <span className="font-serif font-bold text-[#FAFAF8] mt-0.5 block">{service.metrics[0].value} {service.metrics[0].label}</span>
              </div>
              <span className="font-mono text-xxs text-[#FF5F29] font-bold uppercase inline-flex items-center gap-1 group-hover:translate-x-1.5 transition-all">
                Full System Audit Details &rarr;
              </span>
            </div>

          </div>
        ))}
      </div>

      {/* Bottom Conversion Section */}
      <div className="mt-20 card-glass-premium p-8 sm:p-12 rounded-sm text-center max-w-4xl mx-auto">
        <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#FAFAF8] mb-4">Not sure which strategy matches your immediate scale needs?</h3>
        <p className="font-sans text-sm text-[#FAFAF8]/60 mb-8 max-w-md mx-auto">
          Set up a complimentary system evaluation. Our strategists will assess your conversion benchmarks and deliver a structured performance roadmap.
        </p>
        <button
          onClick={() => onNavigate('contact')}
          className="px-8 py-3.5 bg-[#FF5F29] hover:bg-[#CC3D0A] text-white text-xs font-bold uppercase tracking-wider rounded-sm transition-all shadow-lg"
        >
          Book Your complimentary System evaluation Now
        </button>
      </div>

    </motion.div>
  );
}
