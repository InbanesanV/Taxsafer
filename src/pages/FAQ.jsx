import { useState } from 'react';
import { motion } from 'framer-motion';
import { HelpCircle, Search } from 'lucide-react';
import { faqData } from '../data/faq';
import FAQAccordion from '../components/FAQAccordion';
import CTASection from '../components/CTASection';

const FAQ = () => {
  const categories = Object.keys(faqData);
  const [activeTab, setActiveTab] = useState(categories[0]);
  const [search, setSearch] = useState('');

  const getFiltered = () => {
    if (!search.trim()) return faqData[activeTab];
    const all = Object.values(faqData).flat();
    return all.filter(
      item =>
        item.q.toLowerCase().includes(search.toLowerCase()) ||
        item.a.toLowerCase().includes(search.toLowerCase())
    );
  };

  const filtered = getFiltered();

  return (
    <div>
      {/* Header */}
      <section className="relative bg-gradient-to-br from-dark via-dark-800 to-primary-900 pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 mesh-gradient opacity-30" />
        <div className="container-custom relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-blue-200 text-sm mb-5">
              <HelpCircle size={13} /> Frequently Asked Questions
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
              Got Questions?{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300">
                We Have Answers
              </span>
            </h1>
            <p className="text-blue-100/80 text-lg max-w-xl mx-auto mb-8">
              Find answers to common questions about tax filing, GST, registrations, pricing, and more.
            </p>
            {/* Search */}
            <div className="relative max-w-md mx-auto">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search all questions..."
                className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-blue-200/60 focus:outline-none focus:ring-2 focus:ring-white/40 transition-all"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background dark:bg-dark">
        <div className="container-custom max-w-4xl">
          {/* Category tabs (only when not searching) */}
          {!search && (
            <div className="flex flex-wrap gap-2 mb-8 justify-center">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                    activeTab === cat
                      ? 'bg-primary-600 text-white shadow-md'
                      : 'bg-white dark:bg-dark-800 text-textgray dark:text-gray-300 border border-gray-200 dark:border-dark-700 hover:border-primary-400'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {/* FAQ Items */}
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-4xl mb-3">🤔</div>
              <h3 className="font-bold text-dark dark:text-white mb-2">No results found</h3>
              <p className="text-textgray dark:text-gray-400 text-sm">Try different keywords</p>
              <button onClick={() => setSearch('')} className="btn-primary mt-4 text-sm">
                Clear Search
              </button>
            </div>
          ) : (
            <>
              {search && (
                <p className="text-sm text-textgray dark:text-gray-400 mb-4 text-center">
                  Found <span className="font-semibold text-dark dark:text-white">{filtered.length}</span> results for "{search}"
                </p>
              )}
              <FAQAccordion items={filtered} />
            </>
          )}
        </div>
      </section>

      <CTASection
        title="Still Have Questions?"
        subtitle="Our tax experts are ready to help. Get personalized answers for your specific situation."
        primaryLabel="Talk to an Expert"
      />
    </div>
  );
};

export default FAQ;
