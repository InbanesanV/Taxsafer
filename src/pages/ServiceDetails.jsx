import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle, ArrowLeft, ArrowRight, Star,
  FileText, Building2, ReceiptText, Landmark, BadgeCheck,
  BookOpen, Calculator, Rocket, HandCoins, TrendingUp
} from 'lucide-react';
import { services } from '../data/services';
import FAQAccordion from '../components/FAQAccordion';
import ContactForm from '../components/ContactForm';
import CTASection from '../components/CTASection';

const iconMap = {
  FileText, Building2, ReceiptText, Landmark, BadgeCheck,
  BookOpen, Calculator, Rocket, HandCoins, TrendingUp,
};

const categoryGradients = {
  'Tax Returns': 'from-blue-500 to-indigo-600',
  'Registration': 'from-purple-500 to-violet-600',
  'Accounting': 'from-green-500 to-emerald-600',
  'Compliance': 'from-orange-500 to-amber-600',
  'Finance': 'from-teal-500 to-cyan-600',
};

const ServiceDetails = () => {
  const { slug } = useParams();
  const service = services.find(s => s.slug === slug);

  if (!service) return <Navigate to="/services" replace />;

  const Icon = iconMap[service.icon] || FileText;
  const gradient = categoryGradients[service.category] || 'from-primary-500 to-blue-600';
  const otherServices = services.filter(s => s.slug !== slug).slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className={`relative bg-gradient-to-br ${gradient} pt-24 pb-16 overflow-hidden`}>
        <div className="absolute inset-0 bg-dark/40" />
        <div className="container-custom relative z-10">
          <Link to="/services" className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm mb-6 transition-colors">
            <ArrowLeft size={16} />
            Back to Services
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row items-start md:items-center gap-5"
          >
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center flex-shrink-0">
              <Icon size={30} className="text-white" />
            </div>
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-white/90 text-xs font-semibold uppercase tracking-wider mb-2">
                {service.category}
              </span>
              <h1 className="text-3xl md:text-4xl font-heading font-bold text-white">{service.title}</h1>
              <div className="flex items-center gap-1 mt-2">
                {[1,2,3,4,5].map(i => <Star key={i} size={14} className="text-amber-400 fill-amber-400" />)}
                <span className="text-white/70 text-sm ml-2">4.9 / 5 from 200+ clients</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="container-custom py-12 lg:py-16">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-10">
            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h2 className="text-2xl font-heading font-bold text-dark dark:text-white mb-3">About This Service</h2>
              <p className="text-textgray dark:text-gray-400 leading-relaxed">{service.description}</p>
            </motion.div>

            {/* Benefits */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <h2 className="text-2xl font-heading font-bold text-dark dark:text-white mb-5">What's Included</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {service.benefits.map((benefit, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-900/40">
                    <CheckCircle size={16} className="text-success mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-dark dark:text-gray-200">{benefit}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Process */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <h2 className="text-2xl font-heading font-bold text-dark dark:text-white mb-6">How We Work</h2>
              <div className="space-y-4">
                {service.process.map((step, i) => (
                  <div key={i} className="flex gap-4">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                      {step.step}
                    </div>
                    <div className="pt-1">
                      <h4 className="font-semibold text-dark dark:text-white mb-1">{step.title}</h4>
                      <p className="text-sm text-textgray dark:text-gray-400">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Pricing */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-2xl font-heading font-bold text-dark dark:text-white mb-6">Simple Pricing</h2>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                {service.pricing.map((plan, i) => (
                  <div
                    key={plan.plan}
                    className={`card p-5 border-2 ${
                      i === 1 ? 'border-primary-500 relative' : 'border-gray-100 dark:border-dark-700'
                    }`}
                  >
                    {i === 1 && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-primary-600 text-white text-xs font-semibold rounded-full">
                        Most Popular
                      </span>
                    )}
                    <div className="text-sm font-semibold text-textgray dark:text-gray-400 mb-1">{plan.plan}</div>
                    <div className="text-2xl font-heading font-bold text-dark dark:text-white mb-3">{plan.price}</div>
                    <ul className="space-y-2">
                      {plan.features.map((f, j) => (
                        <li key={j} className="flex items-center gap-2 text-xs text-textgray dark:text-gray-400">
                          <CheckCircle size={12} className="text-success flex-shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to="/contact"
                      className={`mt-4 w-full text-center py-2.5 rounded-xl text-sm font-semibold transition-all block ${
                        i === 1
                          ? 'bg-primary-600 text-white hover:bg-primary-700'
                          : 'border border-gray-200 dark:border-dark-600 text-dark dark:text-white hover:border-primary-400 hover:text-primary-600'
                      }`}
                    >
                      Get Started
                    </Link>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* FAQ */}
            {service.faqs && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
              >
                <h2 className="text-2xl font-heading font-bold text-dark dark:text-white mb-5">Frequently Asked Questions</h2>
                <FAQAccordion items={service.faqs} />
              </motion.div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Contact form */}
            <div className="card p-6 border border-gray-100 dark:border-dark-700 sticky top-24">
              <h3 className="font-heading font-bold text-dark dark:text-white text-lg mb-1">Get a Free Consultation</h3>
              <p className="text-sm text-textgray dark:text-gray-400 mb-5">Fill in your details and our expert will call you back within 2 hours.</p>
              <ContactForm compact />
            </div>

            {/* Other services */}
            <div className="card p-5 border border-gray-100 dark:border-dark-700">
              <h4 className="font-semibold text-dark dark:text-white mb-4">Other Services</h4>
              <div className="space-y-2">
                {otherServices.map(s => (
                  <Link
                    key={s.slug}
                    to={`/services/${s.slug}`}
                    className="flex items-center justify-between p-2.5 rounded-lg hover:bg-gray-50 dark:hover:bg-dark-700 transition-colors group"
                  >
                    <span className="text-sm text-dark dark:text-gray-200 group-hover:text-primary-600">{s.title}</span>
                    <ArrowRight size={14} className="text-gray-400 group-hover:text-primary-600" />
                  </Link>
                ))}
                <Link to="/services" className="block text-xs text-center text-primary-600 hover:text-primary-700 pt-2">
                  View all services →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetails;
