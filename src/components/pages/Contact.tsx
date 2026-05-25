import { useState, ChangeEvent, FormEvent } from 'react';
import { Calendar as CalendarIcon, ArrowRight, CheckCircle, ChevronRight, User, Globe, DollarSign, Target, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { PageType, QualificationForm } from '../../types';
import { SERVICES_DATA, INDUSTRIES_DATA } from '../../data';

interface ContactProps {
  onNavigate: (page: PageType, subId?: string) => void;
}

export default function Contact({ onNavigate }: ContactProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<QualificationForm>({
    name: '',
    email: '',
    phone: '',
    company: '',
    website: '',
    country: 'United States',
    industry: 'Healthcare & Specialty Groups',
    monthlyBudget: '$5,000 - $10,000',
    servicesNeeded: [],
    goals: '',
    currentMarketing: '',
    timeline: 'Immediate (Within 30 days)',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const countries = ['United States', 'United Kingdom', 'Canada', 'Pakistan', 'Other'];
  const budgets = ['$5,000 - $10,000', '$10,000 - $25,000', '$25,000 - $50,000', '$50,000+', 'Under $5,000'];
  const timelines = ['Immediate (Within 30 days)', 'Next 30-60 Days', 'Planning Phase (60+ days)'];

  const handleTextChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCheckboxChange = (serviceTitle: string) => {
    setFormData((prev) => {
      const exists = prev.servicesNeeded.includes(serviceTitle);
      const servicesNeeded = exists
        ? prev.servicesNeeded.filter((s) => s !== serviceTitle)
        : [...prev.servicesNeeded, serviceTitle];
      return { ...prev, servicesNeeded };
    });
  };

  const validateStep1 = () => {
    return (
      formData.name.trim() !== '' &&
      formData.email.trim().includes('@') &&
      formData.company.trim() !== ''
    );
  };

  const validateStep2 = () => {
    return formData.servicesNeeded.length > 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsSubmitting(true);

    // GTM Attempt Event Hook
    try {
      const dataLayer = (window as any).dataLayer || [];
      dataLayer.push({
        event: 'lead_form_submit_attempt',
        company: formData.company,
        servicesNeeded: formData.servicesNeeded
      });
      (window as any).dataLayer = dataLayer;
    } catch (err) {
      console.warn('GTM tracking failed silently:', err);
    }

    try {
      const response = await fetch('/api/submit-lead', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          website: formData.website,
          country: formData.country,
          industry: formData.industry,
          budget: formData.monthlyBudget,
          services_needed: formData.servicesNeeded,
          goals: formData.goals,
          current_marketing: formData.currentMarketing,
          timeline: formData.timeline,
          message: formData.message || 'Audit formulation request'
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Server rejected audit submission. Please check missing parameters.');
      }

      // GTM Success Event Hook
      try {
        const dataLayer = (window as any).dataLayer || [];
        dataLayer.push({
          event: 'lead_form_submit_success',
          leadId: result.leadId,
          company: formData.company,
          email: formData.email
        });
        (window as any).dataLayer = dataLayer;
      } catch (err) {
        console.warn('GTM success tracking failed:', err);
      }

      setSubmitted(true);
    } catch (err: any) {
      setErrorMessage(err.message || 'Verification Error: System offline or rate-limit warnings. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSlotSelection = (slot: string) => {
    // GTM click calendar hook
    try {
      const dataLayer = (window as any).dataLayer || [];
      dataLayer.push({
        event: 'calendar_click',
        slotSelected: slot,
        company: formData.company,
        email: formData.email
      });
      (window as any).dataLayer = dataLayer;
    } catch (err) {
      console.warn('GTM slot click tracking failed:', err);
    }

    alert(`✓ Strategy audit timing confirmed for slot: ${slot}. A calendar calendar-hold is dispatched to "${formData.email}". Please approve the incoming request.`);
  };

  return (
    <motion.div
      id="contact-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="relative pt-28 pb-20 px-6 max-w-5xl mx-auto"
    >
      
      {/* Title block */}
      {!submitted && (
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="font-mono text-[10px] tracking-widest text-[#FF5F29] uppercase font-bold">Inbound pre-qualification</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#FAFAF8] mt-2 mb-4">
            Request a Growth Audit
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#FAFAF8]/60 font-light leading-relaxed">
            Please complete our automated pre-qualification form. This ensures our strategy partners isolate relevant conversion loops before our first consultation.
          </p>
        </div>
      )}

      {/* Main Layout split */}
      {!submitted ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Progress stepper column */}
          <div className="lg:col-span-4 card-glass-premium border-[#FF5F29]/15 p-6 rounded-sm shadow-xl animate-fadeIn">
            <h3 className="font-serif text-lg font-bold text-white mb-6">Your Qualification</h3>
            
            <div className="flex flex-col gap-6 font-sans">
              <div className="flex items-center gap-3">
                <div className={`w-7 h-7 flex items-center justify-center rounded-sm font-mono text-xs font-bold ${
                  step === 1 ? 'bg-[#FF5F29] text-white' : 'bg-[#1a1a1a] text-[#6B6B6B] border border-[#fafaf8]/5'
                }`}>
                  01
                </div>
                <div>
                  <p className="text-xs font-bold text-[#FAFAF8]">Identification Details</p>
                  <p className="text-[10px] text-[#6B6B6B] mt-0.5">Who should we contact?</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className={`w-7 h-7 flex items-center justify-center rounded-sm font-mono text-xs font-bold ${
                  step === 2 ? 'bg-[#FF5F29] text-white' : 'bg-[#1a1a1a] text-[#6B6B6B] border border-[#fafaf8]/5'
                }`}>
                  02
                </div>
                <div>
                  <p className="text-xs font-bold text-[#FAFAF8]">Systems Allocation</p>
                  <p className="text-[10px] text-[#6B6B6B] mt-0.5">Budget & channels mapping</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className={`w-7 h-7 flex items-center justify-center rounded-sm font-mono text-xs font-bold ${
                  step === 3 ? 'bg-[#FF5F29] text-white' : 'bg-[#1a1a1a] text-[#6B6B6B] border border-[#fafaf8]/5'
                }`}>
                  03
                </div>
                <div>
                  <p className="text-xs font-bold text-[#FAFAF8]">Strategic Goals</p>
                  <p className="text-[10px] text-[#6B6B6B] mt-0.5">Outline your growth target</p>
                </div>
              </div>
            </div>

            <div className="border-t border-[#fafaf8]/5 pt-6 mt-6">
              <span className="font-mono text-xxs uppercase tracking-wider text-[#6B6B6B] block">Private Security</span>
              <p className="text-[10px] text-[#6B6B6B] mt-1 leading-relaxed">
                Your credentials are never shared. Data is encrypted and used only for strategy construction.
              </p>
            </div>

            {/* Strategic Consultation Scene Image */}
            <div className="mt-6 border border-[#fafaf8]/10 rounded-sm overflow-hidden aspect-[16/10] relative group">
              <img 
                src="/src/assets/images/contact_call_1779402737632.png" 
                alt="Strategic Briefing Environment" 
                className="w-full h-full object-cover filter saturate-50 contrast-105 opacity-50"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141414] to-transparent p-3 pt-8">
                <span className="font-mono text-[8px] uppercase tracking-wider text-[#FF5F29] font-bold">The Mark Labs Briefing Suite</span>
              </div>
            </div>
          </div>

          {/* Form container */}
          <div className="lg:col-span-8 card-glass-premium border-[#fafaf8]/10 p-8 sm:p-10 rounded-sm shadow-xl">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              
              {/* Step 1 Content */}
              {step === 1 && (
                <div className="flex flex-col gap-5 animate-fadeIn">
                  <div className="border-b border-[#fafaf8]/5 pb-3">
                    <h2 className="font-serif text-xl font-bold text-[#FAFAF8]">Step 1: Contact & Company Profile</h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono text-[10px] uppercase text-[#6B6B6B] font-bold">Your Name *</label>
                      <input
                        type="text"
                        name="name"
                        placeholder="e.g., Jonathan Vance"
                        value={formData.name}
                        onChange={handleTextChange}
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono text-[10px] uppercase text-[#6B6B6B] font-bold">Corporate Email *</label>
                      <input
                        type="email"
                        name="email"
                        placeholder="e.g., vance@sovereign.com"
                        value={formData.email}
                        onChange={handleTextChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono text-[10px] uppercase text-[#6B6B6B] font-bold">Company Name *</label>
                      <input
                        type="text"
                        name="company"
                        placeholder="e.g., Sovereign Medical Ltd"
                        value={formData.company}
                        onChange={handleTextChange}
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono text-[10px] uppercase text-[#6B6B6B] font-bold">Company Website</label>
                      <input
                        type="url"
                        name="website"
                        placeholder="e.g., https://sovereign.com"
                        value={formData.website}
                        onChange={handleTextChange}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono text-[10px] uppercase text-[#6B6B6B] font-bold">Target Industry</label>
                      <select name="industry" value={formData.industry} onChange={handleTextChange} className="bg-[#141414] py-3.5 px-4 text-xs font-sans rounded border border-[#fafaf8]/15">
                        {INDUSTRIES_DATA.map((ind) => (
                          <option key={ind.id} value={ind.title}>{ind.title}</option>
                        ))}
                      </select>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono text-[10px] uppercase text-[#6B6B6B] font-bold">Operating Region</label>
                      <select name="country" value={formData.country} onChange={handleTextChange} className="bg-[#141414] py-3.5 px-4 text-xs font-sans rounded border border-[#fafaf8]/15">
                        {countries.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => { if (validateStep1()) setStep(2); }}
                    disabled={!validateStep1()}
                    className="mt-4 w-full h-12 bg-[#FF5F29] hover:bg-[#CC3D0A] disabled:bg-[#333333] disabled:text-[#6b6b6b] disabled:hover:bg-[#333333] text-white text-xs font-bold uppercase tracking-wider rounded-sm transition-all cursor-pointer flex items-center justify-center gap-1"
                  >
                    Continue to budget allocations
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Step 2 Content */}
              {step === 2 && (
                <div className="flex flex-col gap-5 animate-fadeIn">
                  <div className="border-b border-[#fafaf8]/5 pb-3">
                    <h2 className="font-serif text-xl font-bold text-[#FAFAF8]">Step 2: Budget Allocation & Channels Requested</h2>
                  </div>

                  {/* Radios for Monthly budget */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[10px] uppercase text-[#6B6B6B] font-bold">Estimated Monthly Marketing Budget</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-1.5">
                      {budgets.map((b) => (
                        <label
                          key={b}
                          className={`p-3 border rounded-sm flex items-center gap-3 cursor-pointer select-none transition-all text-xs font-sans ${
                            formData.monthlyBudget === b
                              ? 'bg-[#FF5F29]/10 border-[#FF5F29] text-white font-medium'
                              : 'bg-[#141414] border-[#fafaf8]/10 text-[#FAFAF8]/70 hover:border-[#fafaf8]/20'
                          }`}
                        >
                          <input
                            type="radio"
                            name="monthlyBudget"
                            value={b}
                            checked={formData.monthlyBudget === b}
                            onChange={(e) => setFormData((prev) => ({ ...prev, monthlyBudget: e.value || e.target.value }))}
                            className="accent-[#FF5F29] cursor-pointer"
                          />
                          <span>{b}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Checkboxes for Services */}
                  <div className="flex flex-col gap-1.5 mt-2">
                    <label className="font-mono text-[10px] uppercase text-[#6B6B6B] font-bold">Systems Capabilities Needed (Select * at least one)</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                      {SERVICES_DATA.map((srv) => (
                        <label
                          key={srv.id}
                          className={`p-3 border rounded-sm flex items-start gap-3 cursor-pointer select-none transition-all text-xs font-sans ${
                            formData.servicesNeeded.includes(srv.title)
                              ? 'bg-[#FF5F29]/10 border-[#FF5F29] text-white font-semibold'
                              : 'bg-[#141414] border-[#fafaf8]/10 text-[#FAFAF8]/70 hover:border-[#fafaf8]/20'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={formData.servicesNeeded.includes(srv.title)}
                            onChange={() => handleCheckboxChange(srv.title)}
                            className="mt-0.5 accent-[#FF5F29]"
                          />
                          <span>{srv.title}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4 mt-4">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="w-1/3 h-12 bg-[#141414] hover:bg-[#1a1a1a] text-[#FAFAF8]/70 border border-[#fafaf8]/10 text-xs font-bold uppercase tracking-wider rounded-sm transition-all cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={() => { if (validateStep2()) setStep(3); }}
                      disabled={!validateStep2()}
                      className="w-2/3 h-12 bg-[#FF5F29] hover:bg-[#CC3D0A] disabled:bg-[#333333] disabled:text-[#6b6b6b] disabled:hover:bg-[#333333] text-white text-xs font-bold uppercase tracking-wider rounded-sm transition-all cursor-pointer flex items-center justify-center gap-1"
                    >
                      Continue to strategic goals
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3 Content */}
              {step === 3 && (
                <div className="flex flex-col gap-5 animate-fadeIn">
                  <div className="border-b border-[#fafaf8]/5 pb-3">
                    <h2 className="font-serif text-xl font-bold text-[#FAFAF8]">Step 3: Strategic Target & Commitment</h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono text-[10px] uppercase text-[#6B6B6B] font-bold">Launch Timeline</label>
                      <select name="timeline" value={formData.timeline} onChange={handleTextChange} className="bg-[#141414] py-3.5 px-4 text-xs font-sans rounded border border-[#fafaf8]/15">
                        {timelines.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono text-[10px] uppercase text-[#6B6B6B] font-bold">Current Ad Channels Running</label>
                      <input
                        type="text"
                        name="currentMarketing"
                        placeholder="e.g., Google Ads, SEO, none"
                        value={formData.currentMarketing}
                        onChange={handleTextChange}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[10px] uppercase text-[#6B6B6B] font-bold">What is your primary commercial scale target? *</label>
                    <textarea
                      name="goals"
                      rows={3}
                      placeholder="e.g., We want to secure high-value elective surgeon consults in California and decrease CPA..."
                      value={formData.goals}
                      onChange={handleTextChange}
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[10px] uppercase text-[#6B6B6B] font-bold">Custom messages or inquiries</label>
                    <textarea
                      name="message"
                      rows={3}
                      placeholder="Add any specific context or questions..."
                      value={formData.message}
                      onChange={handleTextChange}
                    />
                  </div>

                  {errorMessage && (
                    <div id="contact-form-error" className="bg-red-950/45 border border-red-500/30 text-red-200 text-xs p-4 rounded-sm font-sans flex flex-col gap-1">
                      <span className="font-bold uppercase tracking-wider text-[10px] text-red-400">Submission Failure Alert</span>
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="flex gap-4 mt-4">
                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={() => setStep(2)}
                      className="w-1/3 h-12 bg-[#141414] hover:bg-[#1a1a1a] disabled:opacity-40 text-[#FAFAF8]/70 border border-[#fafaf8]/10 text-xs font-bold uppercase tracking-wider rounded-sm transition-all cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-2/3 h-12 bg-[#FF5F29] hover:bg-[#CC3D0A] disabled:bg-[#333333] disabled:text-[#6b6b6b] text-white text-xs font-bold uppercase tracking-wider rounded-sm transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-xl shadow-[#FF5F29]/15"
                    >
                      {isSubmitting ? 'PROCESSING AUDIT PROFILES...' : 'Submit system pre-qualification'}
                      {!isSubmitting && <CheckCircle className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              )}

            </form>
          </div>

        </div>
      ) : (
        /* SUCCESS SCREEN - REVEAL STRATEGY BOOKING BLOCK */
        <motion.div
          id="contact-success-booking-block"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="bg-[#1a1a1a] border border-[#FF5F29]/30 rounded-sm p-8 sm:p-12 text-center max-w-2xl mx-auto"
        >
          {/* Confirmed Indicator */}
          <div className="w-16 h-16 bg-[#FF5F29]/10 border border-[#FF5F29]/25 text-[#FF5F29] rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8" />
          </div>

          <span className="font-mono text-xxs tracking-widest text-[#FF5F29] uppercase font-bold">Audit Request recorded</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-1 mb-4">You are Pre-Qualified.</h2>
          
          <p className="font-sans text-xs sm:text-sm text-[#FAFAF8]/70 max-w-md mx-auto mb-8 leading-relaxed font-light">
            ✓ Thank you, <span className="font-semibold text-[#FF5F29]">{formData.name}</span>. Your system allocation parameters for <span className="font-semibold text-[#FAFAF8]">{formData.company}</span> have been securely evaluated. Based on your budget and timeline, your profile matches our selective partnership requirements.
          </p>

          {/* Interactive Calendly Visual Booking Block */}
          <div className="border-t border-[#fafaf8]/10 pt-8 mt-8 text-left bg-[#141414] p-6 rounded border border-[#fafaf8]/5">
            <div className="flex items-center gap-2 text-[#FF5F29] text-xs font-mono font-bold mb-4 uppercase">
              <CalendarIcon className="w-4 h-4" />
              <span>Step 2/2: Confirm Strategy Call Timing</span>
            </div>

            <div className="flex flex-col gap-4 font-sans text-xs">
              <div className="flex justify-between items-center bg-[#1a1a1a] p-3 rounded border border-[#fafaf8]/5">
                <div>
                  <p className="font-serif text-sm font-bold text-white">Consolidated Growth Audit Call</p>
                  <p className="text-[#6B6B6B] mt-0.5">With Elias Thorne (Head of Systems)</p>
                </div>
                <div className="flex items-center gap-1.5 font-mono text-xxs text-[#FF5F29] bg-[#FF5F29]/10 px-2 py-1 rounded">
                  <Clock className="w-3.5 h-3.5" /> 45 Minutes
                </div>
              </div>

              {/* Mock Calendar Grid for simple Calendly feel */}
              <div>
                <p className="font-mono text-[9px] uppercase text-[#6B6B6B] mb-2 font-bold select-none">Available slots (Karachi & USA aligned times)</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {['09:00 AM EDT', '11:30 AM EDT', '02:00 PM EDT', '04:30 PM EDT'].map((slot, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSlotSelection(slot)}
                      className="bg-[#1a1a1a] hover:bg-[#FF5F29] text-[#FAFAF8]/90 hover:text-white border border-[#fafaf8]/10 hover:border-[#FF5F29] p-2 rounded-sm transition-all text-[11px] font-medium text-center font-mono cursor-pointer"
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#fafaf8]/5 pt-4 mt-2">
                <p className="text-[10px] text-[#6B6B6B] text-center italic">
                  Have a specific scheduling need? You can also email us directly at <span className="text-[#FF5F29]">growth@themarklabs.com</span>.
                </p>
              </div>

            </div>
          </div>

          <button
            onClick={() => onNavigate('home')}
            className="mt-8 font-mono text-[10px] uppercase font-bold text-[#FF5F29] hover:underline"
          >
            &larr; Return to Home page
          </button>
        </motion.div>
      )}

    </motion.div>
  );
}
