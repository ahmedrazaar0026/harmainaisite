/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  Search, 
  Star, 
  TrendingUp, 
  Brain, 
  BarChart, 
  Cpu, 
  Box, 
  Eye, 
  CheckCircle, 
  Mail, 
  Linkedin, 
  Twitter, 
  Github,
  ArrowRight,
  Quote
} from 'lucide-react';
import { EXPERTS, SERVICES, PLANS, REVIEWS } from './constants';
import { Expert, Review } from './types';

// --- Sub-components adapted for Bento Grid ---

const Navbar = ({ onAction }: { onAction: (title: string) => void }) => {
  return (
    <nav className="h-[70px] bg-white/80 backdrop-blur-md border-b border-bento-border flex items-center justify-between px-10 sticky top-0 z-50">
      <div className="flex items-center gap-2 font-extrabold text-2xl text-bento-navy">
        <Brain className="w-8 h-8 text-bento-blue" />
        <span>Harmain <span className="text-bento-blue">AI Site</span></span>
      </div>
      <ul className="hidden md:flex gap-6 list-none text-sm font-semibold text-bento-muted">
        {['Home', 'Services', 'Experts', 'Pricing', 'About'].map((item) => (
          <li 
            key={item} 
            className={`cursor-pointer transition-all duration-300 relative group ${item === 'Home' ? 'text-bento-blue' : 'hover:text-bento-blue'}`}
            onClick={() => onAction(item)}
          >
            {item}
            <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-bento-blue transition-all duration-300 group-hover:w-full ${item === 'Home' ? 'w-full' : ''}`} />
          </li>
        ))}
      </ul>
      <button 
        onClick={() => onAction('Post a Job')}
        className="btn-bento-dark text-sm !px-5 !py-2.5"
      >
        Post a Job
      </button>
    </nav>
  );
};

const HeroTile = ({ onAction }: { onAction: (title: string) => void }) => (
  <motion.div 
    variants={itemVariants}
    className="bento-tile bg-gradient-to-br from-bento-navy via-[#1e293b] to-bento-navy text-white flex flex-col justify-center lg:col-span-1 lg:row-span-2 group"
  >
    <div className="bento-shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2 }}
    >
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-bento-accent font-bold text-[10px] uppercase tracking-widest mb-4">
        <TrendingUp className="w-3 h-3" />
        <span>#1 AI TALENT HUB</span>
      </div>
      <h1 className="text-4xl lg:text-5xl font-extrabold leading-[1.05] mb-4 tracking-tighter">
        Hire Top <span className="text-bento-accent">AI Specialists</span>
      </h1>
      <p className="text-slate-400 text-sm mb-8 max-w-sm leading-relaxed">
        I am Harmain, the founder of Harmain AI Site. I am passionate about Artificial Intelligence and Data Science, and I aim to connect clients with skilled AI experts to solve real-world problems through technology.
      </p>
      <div className="flex gap-3">
        <button 
          onClick={() => onAction('Hire Experts')}
          className="btn-bento-primary !py-3 !px-6 text-sm"
        >
          Hire Experts
        </button>
        <button 
          onClick={() => onAction('Consultation')}
          className="px-6 py-3 rounded-lg font-semibold text-sm bg-white/10 border border-white/20 hover:bg-white/20 transition-all active:scale-95"
        >
          Consultation
        </button>
      </div>
    </motion.div>
  </motion.div>
);

const ExpertsTile = ({ 
  filteredExperts, 
  search, 
  setSearch, 
  activeCategory, 
  setActiveCategory, 
  categories,
  onHire
}: { 
  filteredExperts: Expert[],
  search: string,
  setSearch: (v: string) => void,
  activeCategory: string,
  setActiveCategory: (v: string) => void,
  categories: string[],
  onHire: (expert: Expert) => void
}) => (
  <motion.div variants={itemVariants} className="bento-tile lg:col-span-2 lg:row-span-2 flex flex-col">
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
      <h2 className="text-xl font-extrabold tracking-tight">Featured Experts</h2>
      <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-bento-muted group-focus-within:text-bento-blue transition-colors" />
          <input 
            type="text" 
            placeholder="Filter by skills..." 
            className="bg-bento-bg border border-transparent focus:border-bento-blue/20 py-2 pl-9 pr-4 rounded-full text-xs w-full sm:w-48 outline-none transition-all"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-1 overflow-x-auto pb-1 sm:pb-0 no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-[10px] font-extrabold uppercase tracking-tighter transition-all duration-300 ${
                activeCategory === cat 
                ? 'bg-bento-blue text-white shadow-lg shadow-bento-blue/20' 
                : 'bg-bento-bg text-bento-muted hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 overflow-y-auto pr-1 flex-grow scrollbar-thin scrollbar-thumb-gray-200">
      <AnimatePresence mode="popLayout">
        {filteredExperts.map(expert => (
          <motion.div 
            layout
            key={expert.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            onClick={() => onHire(expert)}
            className="border border-slate-100 rounded-xl p-3 flex gap-4 items-center bg-slate-50/50 hover:bg-white hover:shadow-xl hover:shadow-blue-900/5 transition-all group cursor-pointer"
          >
            <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 border-2 border-bento-blue/10 group-hover:border-bento-blue/30 transition-colors">
              <img src={expert.avatar} alt={expert.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>
            <div className="min-w-0 flex-grow">
              <h4 className="text-sm font-extrabold truncate group-hover:text-bento-blue transition-colors">{expert.name}</h4>
              <p className="text-[11px] text-bento-muted truncate">{expert.role}</p>
              <div className="mt-1 flex gap-3 text-[10px] font-extrabold uppercase tracking-tighter">
                <span className="text-orange-400 flex items-center gap-0.5"><Star className="w-2.5 h-2.5 fill-current" /> {expert.rating}</span>
                <span className="text-bento-blue">${expert.hourlyRate}/hr</span>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-bento-blue opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
          </motion.div>
        ))}
      </AnimatePresence>
      {filteredExperts.length === 0 && (
        <div className="col-span-full h-full flex flex-col items-center justify-center text-bento-muted py-12">
          <Search className="w-8 h-8 opacity-20 mb-2" />
          <p className="text-xs">No matching experts</p>
        </div>
      )}
    </div>
  </motion.div>
);

const AboutTile = ({ onInquire }: { onInquire: () => void }) => (
  <motion.div variants={itemVariants} className="bento-tile bg-bento-accent text-bento-navy lg:col-span-1 group overflow-y-auto max-h-[400px]">
    <div className="bento-shimmer opacity-0 group-hover:opacity-100 transition-opacity" />
    <h2 className="text-lg font-extrabold tracking-tight mb-2 leading-tight">About Harmain</h2>
    <p className="text-[11px] font-medium opacity-90 mb-4 leading-relaxed">
      I am Harmain, the founder of Harmain AI Site. I am passionate about Artificial Intelligence and Data Science, and I am deeply focused on building a platform that connects businesses with top AI and Data Science talent.
    </p>
    <p className="text-[11px] font-medium opacity-90 mb-4 leading-relaxed">
      I enjoy exploring how technology can solve real-world problems and make advanced AI solutions more accessible and useful for everyone. My vision is to bridge the gap between innovation and real-world impact through intelligent systems and expert collaboration.
    </p>
    <button 
      onClick={onInquire}
      className="w-full bg-bento-navy text-white py-2.5 rounded-xl text-[10px] font-bold hover:bg-slate-800 hover:shadow-lg transition-all active:scale-95"
    >
      Inquire Now
    </button>
  </motion.div>
);

const ServicesTile = ({ onSelect }: { onSelect: (s: string) => void }) => (
  <motion.div variants={itemVariants} className="bento-tile lg:col-span-1 group">
    <div className="bento-shimmer opacity-0 group-hover:opacity-100 transition-opacity" />
    <h2 className="text-lg font-extrabold tracking-tight mb-4">Top Services</h2>
    <div className="flex flex-wrap gap-2">
      {['Machine Learning', 'Computer Vision', 'NLP', 'Data Science', 'Deep Learning', 'AI Strategy'].map(service => (
        <span 
          key={service} 
          className="pill cursor-pointer"
          onClick={() => onSelect(service)}
        >
          {service}
        </span>
      ))}
    </div>
    <div 
      onClick={() => onSelect('All Services')}
      className="mt-6 flex items-center gap-2 text-xs font-extrabold uppercase tracking-tighter text-bento-blue group cursor-pointer"
    >
      <span className="group-hover:mr-1 transition-all">Explore all 24 services</span>
      <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
    </div>
  </motion.div>
);

const PricingTile = ({ onPlanSelect }: { onPlanSelect: (p: string) => void }) => (
  <motion.div variants={itemVariants} className="bento-tile lg:col-span-1">
    <h2 className="text-lg font-extrabold tracking-tight mb-4">Hiring Plans</h2>
    <div className="space-y-4">
      {[
        { name: 'Basic Plan', price: 'Free' },
        { name: 'Standard Plan', price: '$49/mo' },
        { name: 'Premium Plan', price: '$99/mo' }
      ].map(plan => (
        <div 
          key={plan.name} 
          onClick={() => onPlanSelect(plan.name)}
          className="flex justify-between items-center text-xs py-2 border-b border-slate-50 hover:border-bento-blue/20 transition-colors group cursor-pointer"
        >
          <span className="font-bold text-slate-600 group-hover:text-bento-navy transition-colors">{plan.name}</span>
          <strong className="text-bento-blue">{plan.price}</strong>
        </div>
      ))}
    </div>
    <button 
      onClick={() => onPlanSelect('Feature Comparison')}
      className="text-[10px] font-extrabold uppercase tracking-tighter text-bento-muted mt-5 hover:text-bento-blue transition-colors"
    >
      Compare all features
    </button>
  </motion.div>
);

const ReviewsTile = () => (
  <motion.div variants={itemVariants} className="bento-tile lg:col-span-3 group">
    <div className="bento-shimmer opacity-0 group-hover:opacity-100 transition-opacity" />
    <div className="flex items-center justify-between mb-8">
      <div>
        <h2 className="text-xl font-extrabold tracking-tight mb-1">Client Success Stories</h2>
        <p className="text-xs text-bento-muted font-medium">Hear from the innovative teams we've helped scale through AI.</p>
      </div>
      <div className="hidden sm:flex gap-1">
        {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 text-orange-400 fill-current" />)}
      </div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {REVIEWS.map(review => (
        <div key={review.id} className="flex flex-col">
          <Quote className="w-6 h-6 text-bento-blue/20 mb-3" />
          <p className="text-sm font-medium text-bento-navy mb-4 flex-grow leading-relaxed italic">
            "{review.content}"
          </p>
          <div className="flex items-center gap-3 pt-4 border-t border-slate-50">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-bento-border">
              <img src={review.avatar} alt={review.userName} className="w-full h-full object-cover" />
            </div>
            <div>
              <h4 className="text-[11px] font-extrabold text-bento-navy">{review.userName}</h4>
              <p className="text-[10px] text-bento-muted font-bold tracking-tight uppercase">{review.userRole}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  </motion.div>
);

// --- Modal Component ---

const ActionModal = ({ 
  isOpen, 
  onClose, 
  title, 
  children 
}: { 
  isOpen: boolean, 
  onClose: () => void, 
  title: string, 
  children: React.ReactNode 
}) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-bento-navy/60 backdrop-blur-sm"
          onClick={onClose}
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative bg-white w-full max-w-md rounded-3xl p-8 shadow-2xl border border-bento-border overflow-hidden"
        >
          <div className="bento-shimmer absolute inset-0 opacity-10" />
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5 text-bento-muted" />
          </button>
          <h2 className="text-2xl font-extrabold text-bento-navy mb-6 tracking-tight">{title}</h2>
          {children}
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

// --- Animation Variants ---

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: {
      type: 'spring',
      damping: 25,
      stiffness: 100
    }
  }
};

// --- Main App ---

export default function App() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [modalContent, setModalContent] = useState<{ title: string, isOpen: boolean, type?: string } | null>(null);

  const filteredExperts = useMemo(() => {
    return EXPERTS.filter(expert => {
      const matchesSearch = expert.name.toLowerCase().includes(search.toLowerCase()) || 
                            expert.role.toLowerCase().includes(search.toLowerCase()) || 
                            expert.skills.some(s => s.toLowerCase().includes(search.toLowerCase()));
      const matchesCategory = activeCategory === 'All' || expert.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  const categories = ['All', 'AI', 'ML', 'Data Science', 'Deep Learning'];

  const handleAction = (title: string, type?: string) => {
    setModalContent({ title, isOpen: true, type });
  };

  const handleHireExpert = (expert: Expert) => {
    setModalContent({ title: `Work with ${expert.name}`, isOpen: true, type: 'expert' });
  };

  const closeModal = () => setModalContent(null);

  const renderModalContent = () => {
    if (!modalContent) return null;

    switch (modalContent.type) {
      case 'Services':
        return (
          <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
            <p className="text-sm text-bento-muted mb-4">Explore our specialized AI delivery tracks. Each service is led by vetted industry veterans.</p>
            <div className="grid gap-3">
              {SERVICES.map(service => {
                const IconMap: { [key: string]: any } = { Brain, BarChart, Cpu, Box, Eye };
                const Icon = IconMap[service.icon];
                return (
                  <div key={service.id} className="p-4 rounded-2xl bg-bento-bg border border-bento-border hover:border-bento-blue/30 transition-all group">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 rounded-lg bg-white text-bento-blue group-hover:bg-bento-blue group-hover:text-white transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h4 className="font-bold text-sm">{service.title}</h4>
                    </div>
                    <p className="text-xs text-bento-muted leading-relaxed">{service.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        );
      
      case 'Pricing':
        return (
          <div className="space-y-6">
            <div className="grid gap-4">
              {['Basic', 'Standard', 'Premium'].map((plan, i) => (
                <div key={plan} className={`p-4 rounded-2xl border ${i === 2 ? 'bg-bento-navy text-white border-bento-blue' : 'bg-bento-bg border-bento-border'}`}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-sm tracking-tight">{plan} Plan</span>
                    <span className={`text-sm font-black ${i === 2 ? 'text-bento-accent' : 'text-bento-blue'}`}>{i === 0 ? 'Free' : i === 1 ? '$49/mo' : '$99/mo'}</span>
                  </div>
                  <p className={`text-[10px] ${i === 2 ? 'text-slate-400' : 'text-bento-muted'}`}>
                    Includes {i === 0 ? 'standard match' : i === 1 ? 'dedicated dashboard' : 'priority 24/7 hiring support'} and more.
                  </p>
                </div>
              ))}
            </div>
            <button onClick={closeModal} className="btn-bento-primary w-full py-4 text-sm">Select a Plan</button>
          </div>
        );

      case 'expert':
        return (
          <div className="space-y-6">
            <div className="bg-bento-bg p-6 rounded-3xl border border-bento-border flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full border-4 border-white shadow-xl mb-4 overflow-hidden">
                <img src="https://picsum.photos/seed/expert/200/200" alt="Specialist" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xl font-extrabold text-bento-navy mb-1 tracking-tight">{modalContent.title.replace('Work with ', '')}</h3>
              <p className="text-xs text-bento-blue font-bold tracking-widest uppercase mb-4">Elite AI Professional</p>
              <div className="flex gap-4">
                <div className="text-center">
                  <p className="text-xs text-bento-muted mb-0.5">Rating</p>
                  <p className="font-black text-sm flex items-center gap-1 justify-center">4.9 <Star className="w-3 h-3 text-orange-400 fill-current" /></p>
                </div>
                <div className="w-px h-8 bg-slate-200" />
                <div className="text-center">
                  <p className="text-xs text-bento-muted mb-0.5">Hourly</p>
                  <p className="font-black text-sm">$95+</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <p className="text-xs text-bento-muted leading-relaxed italic">"I specialize in architecting scalable AI systems for enterprise-grade applications. Let's discuss your roadmap."</p>
              <button className="btn-bento-primary w-full py-3.5">Book Interview</button>
            </div>
          </div>
        );

      default:
        return (
          <div className="space-y-4">
            <p className="text-sm text-bento-muted leading-relaxed">
              Thank you for exploring <strong>{modalContent.title}</strong>. As the founder, I've designed Harmain AI Site to ensure every interaction—from consultation to project kickoff—is handled by absolute specialists.
            </p>
            <div className="bg-bento-bg rounded-2xl p-4 border border-bento-border">
              <h4 className="text-xs font-bold text-bento-navy uppercase tracking-widest mb-2">Next Steps</h4>
              <ul className="text-xs text-bento-muted space-y-2">
                <li className="flex items-center gap-2 tracking-tight">
                  <CheckCircle className="w-3.5 h-3.5 text-bento-blue" />
                  Schedule your 15-minute intro call
                </li>
                <li className="flex items-center gap-2 tracking-tight">
                  <CheckCircle className="w-3.5 h-3.5 text-bento-blue" />
                  Technical roadmap assessment
                </li>
                <li className="flex items-center gap-2 tracking-tight">
                  <CheckCircle className="w-3.5 h-3.5 text-bento-blue" />
                  Talent onboarding & kickoff
                </li>
              </ul>
            </div>
            <button 
              onClick={closeModal}
              className="btn-bento-primary w-full py-3 mt-4"
            >
              Contact Harmain
            </button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-bento-blue/20 selection:text-bento-blue">
      <Navbar onAction={(title) => handleAction(title, title)} />
      
      <main className="flex-grow bg-bento-bg p-4 flex items-center justify-center">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="dashboard-grid w-full h-full max-h-[1200px]"
        >
          <HeroTile onAction={(title) => handleAction(title, title)} />
          
          <ExpertsTile 
            filteredExperts={filteredExperts}
            search={search}
            setSearch={setSearch}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            categories={categories}
            onHire={handleHireExpert}
          />
          
          <ServicesTile onSelect={(title) => handleAction(title, 'Services')} />
          
          <PricingTile onPlanSelect={(title) => handleAction(title, 'Pricing')} />
          
          <AboutTile onInquire={() => handleAction('Support Consultation', 'About')} />

          <ReviewsTile />
        </motion.div>
      </main>

      <ActionModal 
        isOpen={!!modalContent?.isOpen} 
        onClose={closeModal} 
        title={modalContent?.title || ''}
      >
        {renderModalContent()}
      </ActionModal>

      <footer className="h-10 bg-white border-t border-bento-border flex items-center justify-center text-[10px] sm:text-xs font-bold text-bento-muted tracking-wide text-center px-4">
        Founded by Harmain, Harmain AI Site is built with a vision to connect people with top AI and Data Science experts worldwide.
      </footer>
    </div>
  );
}

