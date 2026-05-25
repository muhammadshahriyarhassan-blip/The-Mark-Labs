import { ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { PageType } from '../../types';

interface TermsOfUseProps {
  onNavigate: (page: PageType, subId?: string) => void;
}

export default function TermsOfUse({ onNavigate }: TermsOfUseProps) {
  return (
    <motion.div
      id="terms-of-use"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="relative pt-28 pb-20 px-6 max-w-4xl mx-auto"
    >
      <button
        onClick={() => onNavigate('home')}
        className="group inline-flex items-center gap-2 font-mono text-[10px] tracking-widest text-[#FF5F29] uppercase font-bold hover:underline mb-8"
      >
        <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
        <span>Back to Home</span>
      </button>

      <div className="prose prose-invert max-w-none">
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white mb-6">Terms of Use</h1>
        <p className="font-mono text-xs text-[#6B6B6B] mb-8">LAST REVISED: May 21, 2026</p>

        <p className="font-sans text-sm sm:text-base text-[#FAFAF8]/70 leading-relaxed font-light mb-6">
          Welcome to the digital platform of The Mark Labs. By viewing, parsing, or interacting with our system maps, editorial insights, case outcomes, or pre-qualification questionnaires, you agree to comply with the standard terms of use outlined below.
        </p>

        <h2 className="font-serif text-xl sm:text-2xl font-bold text-white mt-8 mb-4">1. Strategy Assessment & Intellectual Parameters</h2>
        <p className="font-sans text-sm text-[#FAFAF8]/70 leading-relaxed font-light mb-6">
          The Mark Labs designs and develops bespoke React-Vite web interfaces, multi-step qualify modules, and automated tracking blueprints. All visual patterns, copywriting grids, interactive code snippets, and structure layouts displayed on this application are protected under international intellectual property regulations. 
          <br /><br />
          You may not copy, reverse-engineer, distribute, or license our systems blueprints or visual structures without clear prior written endorsement from Julian Vance or Eli Thorne.
        </p>

        <h2 className="font-serif text-xl sm:text-2xl font-bold text-white mt-8 mb-4">2. Qualification Disclaimers</h2>
        <p className="font-sans text-sm text-[#FAFAF8]/70 leading-relaxed font-light mb-6">
          We operate as a selective Growth Partner. Submitting our pre-qualification form does not guarantee active account onboarding or consultative campaign deployment. All complimentary audits are executed at our absolute option.
        </p>

        <h2 className="font-serif text-xl sm:text-2xl font-bold text-white mt-8 mb-4">3. Out of State Operations</h2>
        <p className="font-sans text-sm text-[#FAFAF8]/70 leading-relaxed font-light mb-6">
          While we maintain digital engineering and restaurant optimization hubs in DHA and Clifton, Karachi, our core strategic and legal business parameters are governed in accordance with Delaware state guidelines. Any dispute resolutions will occur in their active physical courts.
        </p>

        <p className="font-sans text-xs text-[#6B6B6B] italic mt-12 text-center">
          For concerns regarding intellectual rights or system agreements, contact operations@themarklabs.com.
        </p>
      </div>
    </motion.div>
  );
}
