import { ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { PageType } from '../../types';

interface PrivacyPolicyProps {
  onNavigate: (page: PageType, subId?: string) => void;
}

export default function PrivacyPolicy({ onNavigate }: PrivacyPolicyProps) {
  return (
    <motion.div
      id="privacy-policy"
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
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white mb-6">Privacy Policy</h1>
        <p className="font-mono text-xs text-[#6B6B6B] mb-8">LAST REVISED: May 21, 2026</p>

        <p className="font-sans text-sm sm:text-base text-[#FAFAF8]/70 leading-relaxed font-light mb-6">
          At The Mark Labs, we take the confidentiality and security of our clients&apos;, potential clients&apos;, and their users&apos; data with the highest serious priority. This Privacy Policy outlines the specific processes by which we collect, maintain, encrypt, and manage data parameters across customer acquisition networks.
        </p>

        <h2 className="font-serif text-xl sm:text-2xl font-bold text-white mt-8 mb-4">1. Information Collection and Scopes</h2>
        <p className="font-sans text-sm text-[#FAFAF8]/70 leading-relaxed font-light mb-6">
          We collect professional, business, and contact parameters voluntarily provided during our interactive pre-qualification checks, including name, email, corporate website URL, current ad budgets, and marketing goals. 
          <br /><br />
          For healthcare-related funnels, any information collected through patient qualification questionnaire forms complies strictly with HIPAA and regional healthcare policy limitations. Patient information is routing directly to your EHR/CRM registers and is not persisted on our staging servers.
        </p>

        <h2 className="font-serif text-xl sm:text-2xl font-bold text-white mt-8 mb-4">2. Use of Collected Data</h2>
        <p className="font-sans text-sm text-[#FAFAF8]/70 leading-relaxed font-light mb-6">
          Information collected through our site maps is used exclusively to:
        </p>
        <ul className="list-disc pl-5 my-4 flex flex-col gap-2 font-sans text-xs sm:text-sm text-[#FAFAF8]/75 leading-relaxed font-light">
          <li>Construct and optimize your commercial systems audits.</li>
          <li>Realign negative lists and bid rules before consultations.</li>
          <li>Deliver relevant newsletter papers (if opted-in).</li>
          <li>Refine regional DHA and Clifton restaurant WhatsApp ordering speed profiles in Karachi.</li>
        </ul>

        <h2 className="font-serif text-xl sm:text-2xl font-bold text-white mt-8 mb-4">3. Security and Protection Standards</h2>
        <p className="font-sans text-sm text-[#FAFAF8]/70 leading-relaxed font-light mb-6">
          We maintain rigorous mathematical security thresholds: standard 256-bit TLS data-in-transit encryption, segregated databases, and strict identity controls. We do not sell, exchange, license, or expose business databases to marketing brokers or third-party agencies.
        </p>

        <p className="font-sans text-xs text-[#6B6B6B] italic mt-12 text-center">
          Contact our security coordination officers at security@themarklabs.com for questions regarding private data queries or sovereign data exports.
        </p>
      </div>
    </motion.div>
  );
}
