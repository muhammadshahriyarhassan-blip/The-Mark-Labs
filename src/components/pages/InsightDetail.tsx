import { useState, FormEvent } from 'react';
import { ArrowLeft, Clock, Calendar, Mail, Send, Sparkles, UserCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { PageType } from '../../types';
import { INSIGHTS_DATA } from '../../data';

interface InsightDetailProps {
  subId?: string;
  onNavigate: (page: PageType, subId?: string) => void;
}

export default function InsightDetail({ subId, onNavigate }: InsightDetailProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  // Find active article
  const article = INSIGHTS_DATA.find((a) => a.id === subId) || INSIGHTS_DATA[0];

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim().includes('@')) {
      setSubscribed(true);
      setEmail('');
    }
  };

  // Find recommendations (other articles)
  const recommendations = INSIGHTS_DATA.filter((a) => a.id !== article.id).slice(0, 2);

  // Custom Light Markdown Renderer Helper
  const renderMarkdown = (md: string) => {
    return md.split('\n\n').map((block, index) => {
      const trimmed = block.trim();
      
      // Headings
      if (trimmed.startsWith('###')) {
        return (
          <h3 key={index} className="font-serif text-xl sm:text-2xl font-bold text-white mt-8 mb-4">
            {trimmed.replace('###', '').trim()}
          </h3>
        );
      }
      if (trimmed.startsWith('####')) {
        return (
          <h4 key={index} className="font-serif text-lg font-bold text-[#FF5F29]/95 mt-6 mb-3">
            {trimmed.replace('####', '').trim()}
          </h4>
        );
      }
      
      // Bullets
      if (trimmed.startsWith('*')) {
        const items = trimmed.split('\n').map((li) => li.replace('*', '').trim());
        return (
          <ul key={index} className="list-disc pl-5 my-4 flex flex-col gap-2 font-sans text-sm text-[#FAFAF8]/75 leading-relaxed font-light">
            {items.map((item, itemIdx) => {
              // Handle mid-sentence bold markers
              const parts = item.split('**');
              if (parts.length > 2) {
                return (
                  <li key={itemIdx}>
                    {parts[0]}<span className="font-bold text-[#FF5F29]">{parts[1]}</span>{parts[2]}
                  </li>
                );
              }
              return <li key={itemIdx}>{item}</li>;
            })}
          </ul>
        );
      }
      
      // Code/Funnel graphics block
      if (trimmed.startsWith('```')) {
        const codeLines = trimmed.split('\n').filter(line => !line.startsWith('```'));
        return (
          <div key={index} className="my-8 overflow-x-auto">
            <pre className="inline-block min-w-full font-mono text-xs text-[#FAFAF8]/90 bg-[#0B0F14]/65 card-glass-premium p-5 rounded-sm shadow-inner whitespace-pre leading-loose">
              {codeLines.join('\n')}
            </pre>
          </div>
        );
      }

      // Default paragraph (checking for bold highlights)
      const boldParts = trimmed.split('**');
      if (boldParts.length > 2) {
        return (
          <p key={index} className="font-sans text-sm sm:text-base text-[#FAFAF8]/70 leading-relaxed font-light mb-6">
            {boldParts.map((segment, segIdx) => (
              segIdx % 2 === 1 ? <span key={segIdx} className="font-semibold text-white">{segment}</span> : segment
            ))}
          </p>
        );
      }

      return (
        <p key={index} className="font-sans text-sm sm:text-base text-[#FAFAF8]/70 leading-relaxed font-light mb-6">
          {trimmed}
        </p>
      );
    });
  };

  return (
    <motion.div
      id={`insight-detail-${article.id}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="relative pt-24 bg-dark-content"
    >
      {/* Back button */}
      <div className="max-w-7xl mx-auto px-6 pt-6">
        <button
          onClick={() => onNavigate('insights')}
          className="group inline-flex items-center gap-2 font-mono text-[10px] tracking-widest text-[#FF5F29] uppercase font-bold hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
          <span>Back to insights</span>
        </button>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Side: Article Content */}
        <article className="lg:col-span-8 border-b lg:border-b-0 lg:border-r border-[#fafaf8]/5 pb-12 lg:pb-0 lg:pr-12">
          
          {/* Article Meta */}
          <div className="flex flex-wrap items-center gap-4 text-[10px] font-mono text-[#6B6B6B] mb-6">
            <span className="px-2.5 py-0.5 bg-[#FF5F29]/10 text-[#FF5F29] rounded font-bold uppercase">{article.category}</span>
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-[#FF5F29]" /> {article.readTime}</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-[#FF5F29]" /> {article.publishedAt}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#FAFAF8] leading-[1.12] mb-8">
            {article.title}
          </h1>

          {/* Author Block */}
          <div className="flex items-center gap-3 border-y border-[#fafaf8]/5 py-4 mb-8">
            <div className="w-10 h-10 rounded-full bg-[#FF5F29] flex items-center justify-center text-white font-serif font-bold text-sm">
              {article.author.name.charAt(0)}
            </div>
            <div>
              <p className="font-sans text-xs font-semibold text-white">{article.author.name}</p>
              <p className="font-mono text-[9px] uppercase text-[#6B6B6B] tracking-wider">{article.author.role}</p>
            </div>
          </div>

          {/* Render Dynamic Formatted Text */}
          <div className="prose prose-invert max-w-none">
            {renderMarkdown(article.contentMarkdown)}
          </div>

        </article>

        {/* Right Side: Sidebar */}
        <aside className="lg:col-span-4 flex flex-col gap-8">
          
          {/* Custom Newsletter Banner */}
          <div className="card-glass-premium border-[#FF5F29]/20 p-6 rounded-sm relative overflow-hidden shadow-2xl animate-fadeIn">
            <div className="absolute top-0 right-0 w-20 h-20 bg-[#FF5F29]/3 rounded-bl-full pointer-events-none" />
            <h3 className="font-serif text-lg font-bold text-[#FAFAF8] mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#FF5F29] animate-pulse" />
              Strategic Blueprint
            </h3>
            <p className="font-sans text-xs text-[#FAFAF8]/55 leading-relaxed font-light mb-6">
              Subscribe to get detailed analysis, conversion auditing tips, and high-converting marketing structures delivered directly to your inbox.
            </p>
            
            {subscribed ? (
              <div className="p-3 bg-[#FF5F29]/10 border border-[#FF5F29]/25 text-[#FF5F29] rounded-sm text-xs font-medium text-center">
                ✓ Enrolled. Welcome to the group.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                <input
                  type="email"
                  placeholder="corporate@email.com"
                  className="bg-[#1a1a1a] text-xs px-4 py-3 border border-[#fafaf8]/15 rounded-sm focus:outline-none focus:border-[#FF5F29] text-[#FAFAF8] w-full"
                  value={email}
                  onChange={(e) => setEmail(e.value || e.target.value)}
                  required
                />
                <button
                  type="submit"
                  className="w-full bg-[#FF5F29] hover:bg-[#CC3D0A] text-white py-3 rounded-sm transition-all text-xs font-bold uppercase tracking-wider hover:cursor-pointer flex items-center justify-center gap-2"
                >
                  Join Strategic circle
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>

          {/* Executive Consultant Guarantee Profile */}
          <div className="card-glass-premium p-6 rounded-sm text-left">
            <div className="flex items-center gap-2 text-xs font-mono text-[#FF5F29] font-bold mb-4">
              <UserCheck className="w-4 h-4" />
              <span>THE MARK LABS COMMITMENT</span>
            </div>
            <p className="font-sans text-xs text-[#FAFAF8]/70 leading-relaxed font-light italic mb-4">
              &quot;We don&apos;t practice template configurations or automated, boilerplate audits. Every client strategy is guided personally by a senior consultant to guarantee direct economic alignment.&quot;
            </p>
            <span className="font-serif text-xs text-white block font-bold">Julian Vance</span>
            <span className="font-mono text-[9px] text-[#6B6B6B] block">CHIEF STRATEGY OFFICER</span>
          </div>

        </aside>

      </div>

      {/* Further Reading Recommendations Section */}
      {recommendations.length > 0 && (
        <section className="bg-dark-content border-t border-[#fafaf8]/5 py-16 px-6 shadow-sm">
          <div className="max-w-7xl mx-auto">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#FAFAF8] mb-8 text-center animate-fadeIn">Further Growth Blueprints</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {recommendations.map((rec) => (
                <div
                  key={rec.id}
                  onClick={() => onNavigate('insight-detail', rec.id)}
                  className="group bg-[#111111]/60 border border-[#fafaf8]/5 p-6 rounded-sm cursor-pointer transition-all duration-300 hover:border-[#FF5F29]/40 hover:shadow-lg flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono text-[9px] uppercase text-[#6B6B6B] block mb-2">{rec.category}</span>
                    <h4 className="font-serif text-base sm:text-lg font-bold text-[#FAFAF8] group-hover:text-[#FF5F29] transition-colors leading-snug mb-2">
                      {rec.title}
                    </h4>
                    <p className="font-sans text-xs text-neutral-400 line-clamp-2 leading-relaxed mb-4">{rec.summary}</p>
                  </div>
                  <span className="font-mono text-xxs text-[#FF5F29] uppercase font-bold inline-flex items-center gap-1">
                    Read editorial paper &rarr;
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

    </motion.div>
  );
}
