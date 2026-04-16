import { Link } from 'react-router-dom';
import {
  ArrowRight, Shield, Users, ThumbsUp, Clock,
  CheckCircle, Star,
  Award, DollarSign, Zap, HeadphonesIcon, Lock, BarChart3,
  FileCheck, UserCheck, ChevronRight
} from 'lucide-react';
import { services } from '../data/services';
import { testimonials } from '../data/testimonials';
import { faqData } from '../data/faq';
import { ServiceCardSimple } from '../components/ServiceCard';
import TestimonialCard from '../components/TestimonialCard';
import FAQAccordion from '../components/FAQAccordion';
import CTASection from '../components/CTASection';

const stats = [
  { icon: Users, value: '5,000+', label: 'Happy Clients', color: 'text-blue-600' },
  { icon: ThumbsUp, value: '98%', label: 'Satisfaction Rate', color: 'text-green-600' },
  { icon: Clock, value: '24hr', label: 'Support Available', color: 'text-purple-600' },
  { icon: Shield, value: '100%', label: 'Data Secure', color: 'text-orange-500' },
];

const features = [
  { icon: Award, title: 'Certified Experts', desc: 'Team of CAs, CSs, and tax professionals with 10+ years of experience.' },
  { icon: DollarSign, title: 'Transparent Pricing', desc: 'No hidden charges. Pay only what you need, upfront.' },
  { icon: Zap, title: 'Fast Turnaround', desc: 'We work with urgency. Services delivered within deadlines.' },
  { icon: HeadphonesIcon, title: 'Dedicated Support', desc: 'Personal relationship manager for every client.' },
  { icon: Lock, title: 'Data Security', desc: '256-bit SSL encryption. Your data stays safe with us.' },
  { icon: BarChart3, title: 'Easy Process', desc: 'Three simple steps. No office visits. Fully online.' },
];

const steps = [
  { num: '1', icon: FileCheck, title: 'Submit Your Details', desc: 'Share your information and documents via our secure form or WhatsApp.' },
  { num: '2', icon: UserCheck, title: 'Expert Reviews & Processes', desc: 'Your assigned CA reviews documents and handles all compliance work.' },
  { num: '3', icon: CheckCircle, title: 'Filing Completed', desc: 'Receive your acknowledgment and certificates. We follow up for queries.' },
];

const Home = () => {
  const homeFaqs = [
    ...(faqData['Tax Filing'] || []).slice(0, 2),
    ...(faqData['GST'] || []).slice(0, 2),
  ];

  return (
    <div>
      {/* HERO */}
      <section className="hero-bg text-white py-16 md:py-24">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              {/* Rating badge */}
              <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 rounded-full px-4 py-1.5 text-sm mb-6">
                <Star size={13} className="text-yellow-400 fill-yellow-400" />
                <span>Rated 4.8/5 by 5,000+ clients across India</span>
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-5">
                Stress-Free Tax Filing for<br />
                <span className="text-blue-200">Individuals & Businesses</span>
              </h1>

              <p className="text-blue-100 text-lg leading-relaxed mb-7 max-w-lg">
                Fast, secure and affordable tax solutions trusted by professionals and startups across India. Expert CAs at your service.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mb-8">
                <Link to="/contact" className="inline-flex items-center justify-center gap-2 px-7 py-3 bg-white text-blue-700 font-bold rounded hover:bg-blue-50 transition-colors text-base">
                  Get Started Free <ArrowRight size={17} />
                </Link>
                <Link to="/services" className="inline-flex items-center justify-center gap-2 px-7 py-3 border-2 border-white/60 text-white font-semibold rounded hover:bg-white/10 transition-colors text-base">
                  Explore Services
                </Link>
              </div>

              <div className="flex flex-wrap gap-4 text-sm text-blue-200">
                {['No hidden fees', 'Expert CAs', 'Same-day support', '100% Online'].map(t => (
                  <div key={t} className="flex items-center gap-1.5">
                    <CheckCircle size={14} className="text-green-400" />
                    {t}
                  </div>
                ))}
              </div>
            </div>

            {/* Right: clean info card */}
            <div className="hidden lg:block">
              <div className="bg-white rounded-xl shadow-xl p-6 max-w-sm ml-auto">
                <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle size={20} className="text-green-600" />
                  </div>
                  <div>
                    <p className="text-gray-900 font-semibold text-sm">ITR Filed Successfully</p>
                    <p className="text-green-600 text-xs font-medium">₹12,400 refund processed</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  {[
                    { label: 'Gross Total Income', val: '₹8,40,000' },
                    { label: 'Total Deductions', val: '₹1,50,000' },
                    { label: 'Net Tax Liability', val: '₹52,500' },
                    { label: 'Tax Already Paid (TDS)', val: '₹64,900' },
                  ].map(item => (
                    <div key={item.label} className="flex justify-between">
                      <span className="text-gray-500">{item.label}</span>
                      <span className="text-gray-800 font-medium">{item.val}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg text-center">
                  <p className="text-green-700 font-bold text-sm">Refund Amount: ₹12,400 🎉</p>
                </div>
                <div className="mt-3 flex items-center gap-2 text-xs text-gray-400">
                  <Shield size={12} className="text-blue-500" />
                  Data encrypted and secure
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="bg-white dark:bg-[#1E293B] border-b border-gray-200 dark:border-gray-700 py-8">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label}>
                  <div className="flex justify-center mb-2">
                    <Icon size={24} className={stat.color} />
                  </div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section-padding bg-gray-50 dark:bg-[#0F172A]">
        <div className="container-custom">
          <div className="text-center mb-10">
            <span className="section-tag mb-3">Our Services</span>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-3 mb-3">
              Everything Tax & Compliance, Under One Roof
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
              From ITR filing to company registration — all your financial compliance needs covered with expert precision.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {services.map((service, i) => (
              <ServiceCardSimple key={service.id} service={service} index={i} />
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/services" className="btn-secondary">
              View All Services <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section-padding bg-white dark:bg-[#1E293B]">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <span className="section-tag mb-3">Why TaxSafar</span>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-3 mb-4">
                Built for Trust, Designed for You
              </h2>
              <p className="text-gray-500 dark:text-gray-400 mb-6 leading-relaxed">
                We're not just a service provider — we're your financial compliance partner. We combine expert knowledge with technology and genuine care for your success.
              </p>
              <ul className="space-y-3 mb-7">
                {[
                  'CA-verified services with zero errors',
                  'Dedicated account manager per client',
                  'Money-back if filing fails through our error',
                  'Real-time status updates on all work',
                ].map(item => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <CheckCircle size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 dark:text-gray-200">{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/about" className="btn-primary">
                Learn About Us <ArrowRight size={16} />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="card p-5 border border-gray-100 dark:border-gray-700"
                  >
                    <div className="w-9 h-9 bg-blue-50 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-3">
                      <Icon size={18} className="text-blue-600" />
                    </div>
                    <h4 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">{feature.title}</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{feature.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section-padding bg-blue-50 dark:bg-[#0F172A]">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="section-tag mb-3">How It Works</span>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-3 mb-3">
              Get Started in 3 Simple Steps
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-lg mx-auto">
              No complicated forms or office visits. Everything is handled online by our expert team.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={step.num} className="card p-6 border border-gray-100 dark:border-gray-700 text-center">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-xl font-bold">
                    {step.num}
                  </div>
                  <Icon size={24} className="text-blue-600 mx-auto mb-3" />
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{step.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-8">
            <Link to="/contact" className="btn-primary">
              Start Now <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-padding bg-white dark:bg-[#1E293B]">
        <div className="container-custom">
          <div className="text-center mb-10">
            <span className="section-tag mb-3">Testimonials</span>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-3 mb-3">
              Trusted by 5,000+ Clients
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
              Here's what our clients say about their experience with TaxSafar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.id} testimonial={t} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-gray-50 dark:bg-[#0F172A]">
        <div className="container-custom max-w-3xl">
          <div className="text-center mb-8">
            <span className="section-tag mb-3">FAQs</span>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-3 mb-3">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-500 dark:text-gray-400">Got questions? We have answers.</p>
          </div>
          <FAQAccordion items={homeFaqs} />
          <div className="text-center mt-6">
            <Link to="/faq" className="btn-secondary">
              View All FAQs <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection />
    </div>
  );
};

export default Home;
