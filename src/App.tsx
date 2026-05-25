import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/pages/Home';
import ServicesOverview from './components/pages/ServicesOverview';
import ServiceDetail from './components/pages/ServiceDetail';
import IndustriesOverview from './components/pages/IndustriesOverview';
import IndustryDetail from './components/pages/IndustryDetail';
import CaseStudiesList from './components/pages/CaseStudiesList';
import CaseStudyDetail from './components/pages/CaseStudyDetail';
import InsightsList from './components/pages/InsightsList';
import InsightDetail from './components/pages/InsightDetail';
import About from './components/pages/About';
import Contact from './components/pages/Contact';
import PrivacyPolicy from './components/pages/PrivacyPolicy';
import TermsOfUse from './components/pages/TermsOfUse';
import Admin from './components/pages/Admin';
import ClientPortal from './components/pages/ClientPortal';
import { PageType } from './types';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [currentSubId, setCurrentSubId] = useState<string | undefined>(undefined);

  // Hash Navigation Parser
  const parseHash = () => {
    const hash = window.location.hash || '#/';
    
    if (hash === '#/' || hash === '#') {
      setCurrentPage('home');
      setCurrentSubId(undefined);
    } else if (hash.startsWith('#/services/')) {
      setCurrentPage('service-detail');
      setCurrentSubId(hash.replace('#/services/', ''));
    } else if (hash === '#/services') {
      setCurrentPage('services');
      setCurrentSubId(undefined);
    } else if (hash.startsWith('#/industries/')) {
      setCurrentPage('industry-detail');
      setCurrentSubId(hash.replace('#/industries/', ''));
    } else if (hash === '#/industries') {
      setCurrentPage('industries');
      setCurrentSubId(undefined);
    } else if (hash.startsWith('#/case-studies/')) {
      setCurrentPage('case-study-detail');
      setCurrentSubId(hash.replace('#/case-studies/', ''));
    } else if (hash === '#/case-studies') {
      setCurrentPage('case-studies');
      setCurrentSubId(undefined);
    } else if (hash.startsWith('#/insights/')) {
      setCurrentPage('insight-detail');
      setCurrentSubId(hash.replace('#/insights/', ''));
    } else if (hash === '#/insights') {
      setCurrentPage('insights');
      setCurrentSubId(undefined);
    } else if (hash === '#/about') {
      setCurrentPage('about');
      setCurrentSubId(undefined);
    } else if (hash === '#/contact') {
      setCurrentPage('contact');
      setCurrentSubId(undefined);
    } else if (hash === '#/privacy-policy') {
      setCurrentPage('privacy');
      setCurrentSubId(undefined);
    } else if (hash === '#/terms-of-use') {
      setCurrentPage('terms');
      setCurrentSubId(undefined);
    } else if (hash === '#/admin') {
      setCurrentPage('admin');
      setCurrentSubId(undefined);
    } else if (hash === '#/portal') {
      setCurrentPage('portal');
      setCurrentSubId(undefined);
    } else {
      // Fallback to home
      setCurrentPage('home');
      setCurrentSubId(undefined);
    }
    
    // Smooth scroll back to top on navigation to maintain a flawless aesthetic transition
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  useEffect(() => {
    // Run parser on load
    parseHash();
    
    // Attach listener
    window.addEventListener('hashchange', parseHash);
    return () => window.removeEventListener('hashchange', parseHash);
  }, []);

  // Automated Dynamic SEO Metadata Synchronization
  useEffect(() => {
    const syncSeoHeaders = async () => {
      try {
        const routeKey = currentSubId ? `${currentPage}-${currentSubId}` : currentPage;
        const response = await fetch(`/api/seo?route=${routeKey}`);
        
        if (response.ok) {
          const seo = await response.json();
          document.title = seo.meta_title;

          let metaDesc = document.querySelector('meta[name="description"]');
          if (!metaDesc) {
            metaDesc = document.createElement('meta');
            metaDesc.setAttribute('name', 'description');
            document.head.appendChild(metaDesc);
          }
          metaDesc.setAttribute('content', seo.meta_description);
        } else {
          // Absolute fail-safe high contrast fallback metadata titles
          const defaultTitles: Record<string, string> = {
            home: 'Growth Marketing Systems Partner | The Mark Labs',
            services: 'Bespoke Scalable Acquisition Systems | The Mark Labs',
            industries: 'Pre-qualified B2B & Medical Industry Loops | The Mark Labs',
            'case-studies': 'Commercial Scale Case Files & Metrics | The Mark Labs',
            insights: 'Growth Systems Intelligence Reports | The Mark Labs',
            about: 'Sovereign Systems Partners & Head of Systems | The Mark Labs',
            contact: 'Inbound Growth Audit Pre-qualification | The Mark Labs',
            admin: 'Administrator Systems Dashboard | The Mark Labs',
            portal: 'Client Tracking & Performance Portal | The Mark Labs'
          };
          document.title = defaultTitles[currentPage] || 'The Mark Labs | Performance Systems';
        }
      } catch (err) {
        console.warn('SEO metadata syncing experience low-impact failure:', err);
      }
    };
    syncSeoHeaders();
  }, [currentPage, currentSubId]);

  // Update hash dynamically for backward/forward layout alignment
  const handleNavigate = (page: PageType, subId?: string) => {
    let targetHash = '#/';
    
    if (page === 'home') {
      targetHash = '#/';
    } else if (page === 'services') {
      targetHash = '#/services';
    } else if (page === 'service-detail' && subId) {
      targetHash = `#/services/${subId}`;
    } else if (page === 'industries') {
      targetHash = '#/industries';
    } else if (page === 'industry-detail' && subId) {
      targetHash = `#/industries/${subId}`;
    } else if (page === 'case-studies') {
      targetHash = '#/case-studies';
    } else if (page === 'case-study-detail' && subId) {
      targetHash = `#/case-studies/${subId}`;
    } else if (page === 'insights') {
      targetHash = '#/insights';
    } else if (page === 'insight-detail' && subId) {
      targetHash = `#/insights/${subId}`;
    } else if (page === 'about') {
      targetHash = '#/about';
    } else if (page === 'contact') {
      targetHash = '#/contact';
    } else if (page === 'privacy') {
      targetHash = '#/privacy-policy';
    } else if (page === 'terms') {
      targetHash = '#/terms-of-use';
    } else if (page === 'admin') {
      targetHash = '#/admin';
    } else if (page === 'portal') {
      targetHash = '#/portal';
    }
    
    window.location.hash = targetHash;
  };

  return (
    <div id="application-layout" className="min-h-screen flex flex-col bg-[#0B0F14] text-[#FAFAF8]">
      
      {/* Sticky Header Navigation - Hidden in Admin and Portal workspace */}
      {currentPage !== 'admin' && currentPage !== 'portal' && (
        <Navbar
          currentPage={currentPage}
          currentSubId={currentSubId}
          onNavigate={handleNavigate}
        />
      )}

      {/* Main View Router Stage */}
      <main id="main-content" className="flex-grow">
        {currentPage === 'home' && (
          <Home onNavigate={handleNavigate} />
        )}
        {currentPage === 'services' && (
          <ServicesOverview onNavigate={handleNavigate} />
        )}
        {currentPage === 'service-detail' && (
          <ServiceDetail subId={currentSubId} onNavigate={handleNavigate} />
        )}
        {currentPage === 'industries' && (
          <IndustriesOverview onNavigate={handleNavigate} />
        )}
        {currentPage === 'industry-detail' && (
          <IndustryDetail subId={currentSubId} onNavigate={handleNavigate} />
        )}
        {currentPage === 'case-studies' && (
          <CaseStudiesList onNavigate={handleNavigate} />
        )}
        {currentPage === 'case-study-detail' && (
          <CaseStudyDetail subId={currentSubId} onNavigate={handleNavigate} />
        )}
        {currentPage === 'insights' && (
          <InsightsList onNavigate={handleNavigate} />
        )}
        {currentPage === 'insight-detail' && (
          <InsightDetail subId={currentSubId} onNavigate={handleNavigate} />
        )}
        {currentPage === 'about' && (
          <About onNavigate={handleNavigate} />
        )}
        {currentPage === 'contact' && (
          <Contact onNavigate={handleNavigate} />
        )}
        {currentPage === 'privacy' && (
          <PrivacyPolicy onNavigate={handleNavigate} />
        )}
        {currentPage === 'terms' && (
          <TermsOfUse onNavigate={handleNavigate} />
        )}
        {currentPage === 'admin' && (
          <Admin onNavigate={handleNavigate} />
        )}
        {currentPage === 'portal' && (
          <ClientPortal onNavigate={handleNavigate} />
        )}
      </main>

      {/* Structured Footer - Hidden in Admin and Portal workspace */}
      {currentPage !== 'admin' && currentPage !== 'portal' && (
        <Footer onNavigate={handleNavigate} />
      )}
      
    </div>
  );
}
