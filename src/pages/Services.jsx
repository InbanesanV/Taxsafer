import { useState } from 'react';
import { motion } from 'framer-motion';
import { Grid, List } from 'lucide-react';
import { services, serviceCategories } from '../data/services';
import { ServiceCardSimple } from '../components/ServiceCard';
import SearchBar from '../components/SearchBar';
import CTASection from '../components/CTASection';

const Services = () => {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = services.filter(s => {
    const matchSearch = s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.shortDesc.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === 'All' || s.category === activeCategory;
    return matchSearch && matchCat;
  });

  return (
    <div>
      {/* Header */}
      <section className="relative bg-gradient-to-br from-dark via-dark-800 to-primary-900 pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 mesh-gradient opacity-30" />
        <div className="container-custom relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-blue-200 text-sm font-medium mb-5">
              Our Services
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
              All Your Tax & Compliance{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300">
                Needs Covered
              </span>
            </h1>
            <p className="text-blue-100/80 text-lg max-w-2xl mx-auto">
              Expert-led services for individuals, startups, and enterprises. Select any service to learn more.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter bar */}
      <section className="sticky top-16 z-30 bg-white dark:bg-dark border-b border-gray-100 dark:border-dark-700 py-4">
        <div className="container-custom flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <SearchBar value={search} onChange={setSearch} placeholder="Search services..." />
          <div className="flex flex-wrap gap-2">
            {serviceCategories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-primary-600 text-white shadow-md'
                    : 'bg-gray-100 dark:bg-dark-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-dark-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-background dark:bg-dark">
        <div className="container-custom">
          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="text-xl font-bold text-dark dark:text-white mb-2">No services found</h3>
              <p className="text-textgray dark:text-gray-400">Try a different search term or category.</p>
              <button onClick={() => { setSearch(''); setActiveCategory('All'); }} className="btn-primary mt-4 text-sm">
                Clear Filters
              </button>
            </motion.div>
          ) : (
            <>
              <div className="flex items-center justify-between mb-6">
                <p className="text-sm text-textgray dark:text-gray-400">
                  Showing <span className="font-semibold text-dark dark:text-white">{filtered.length}</span> services
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {filtered.map((service, i) => (
                  <ServiceCardSimple key={service.id} service={service} index={i} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <CTASection />
    </div>
  );
};

export default Services;
