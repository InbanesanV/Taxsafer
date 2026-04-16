import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight, BookOpen, Tag } from 'lucide-react';
import { blogPosts } from '../data/blog';
import CTASection from '../components/CTASection';

const categoryColors = {
  blue: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300',
  green: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300',
  purple: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300',
  orange: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300',
  red: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300',
  teal: 'bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300',
};

const Blog = () => {
  const featured = blogPosts[0];
  const rest = blogPosts.slice(1);

  return (
    <div>
      {/* Header */}
      <section className="relative bg-gradient-to-br from-dark via-dark-800 to-primary-900 pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 mesh-gradient opacity-30" />
        <div className="container-custom relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-blue-200 text-sm mb-5">
              <BookOpen size={13} /> TaxSafar Blog
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
              Tax Tips, Guides &{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300">
                Insights
              </span>
            </h1>
            <p className="text-blue-100/80 text-lg max-w-xl mx-auto">
              Expert articles to help you understand taxes, compliance, and build smarter financial habits.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background dark:bg-dark">
        <div className="container-custom">
          {/* Featured article */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className={`card rounded-2xl overflow-hidden bg-gradient-to-br ${featured.gradient} text-white p-8 md:p-10`}>
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 rounded-full bg-white/20 text-white text-xs font-semibold">
                      Featured
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white/20 text-white text-xs">{featured.category}</span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-3 leading-tight">{featured.title}</h2>
                  <p className="text-white/80 text-sm leading-relaxed mb-5">{featured.excerpt}</p>
                  <div className="flex items-center gap-4 text-xs text-white/70 mb-5">
                    <span className="flex items-center gap-1.5"><Calendar size={12} /> {featured.date}</span>
                    <span className="flex items-center gap-1.5"><Clock size={12} /> {featured.readTime}</span>
                  </div>
                  <Link to={`/blog/${featured.slug}`} className="inline-flex items-center gap-2 bg-white text-primary-700 font-semibold text-sm px-5 py-2.5 rounded-xl hover:bg-blue-50 transition-colors">
                    Read Article <ArrowRight size={15} />
                  </Link>
                </div>
                <div className="hidden md:flex justify-center">
                  <div className="w-48 h-48 bg-white/10 rounded-2xl flex items-center justify-center">
                    <BookOpen size={64} className="text-white/40" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((post, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="card group flex flex-col border border-gray-100 dark:border-dark-700 overflow-hidden"
              >
                {/* Illustration */}
                <div className={`h-40 bg-gradient-to-br ${post.gradient} flex items-center justify-center flex-shrink-0`}>
                  <BookOpen size={40} className="text-white/50" />
                </div>

                <div className="p-5 flex flex-col flex-1">
                  {/* Category & Tags */}
                  <div className="flex items-center gap-2 mb-3 flex-wrap">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${categoryColors[post.categoryColor] || 'bg-gray-100 text-gray-600'}`}>
                      {post.category}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-dark dark:text-white text-base leading-snug mb-2 group-hover:text-primary-600 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-xs text-textgray dark:text-gray-400 leading-relaxed flex-1 mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100 dark:border-dark-700">
                    <div className="flex items-center gap-2">
                      <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${post.gradient} flex items-center justify-center text-white text-[10px] font-bold`}>
                        {post.author.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <p className="text-xs font-medium text-dark dark:text-white">{post.author.replace('CA ', '')}</p>
                        <p className="text-[10px] text-textgray dark:text-gray-500">{post.date}</p>
                      </div>
                    </div>
                    <Link to={`/blog/${post.slug}`} className="text-xs font-semibold text-primary-600 hover:text-primary-700 flex items-center gap-1">
                      Read <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
};

export default Blog;
