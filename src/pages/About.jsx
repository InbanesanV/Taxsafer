import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Target, Eye, Heart, Users, Award, ExternalLink, ArrowRight,
  CheckCircle, Shield, TrendingUp, Globe
} from 'lucide-react';
import CTASection from '../components/CTASection';

const team = [
  {
    name: 'CA Arjun Mehta',
    role: 'Founder & CEO',
    exp: '15 years',
    spec: 'Tax Advisory & Compliance',
    initials: 'AM',
    color: 'from-blue-500 to-indigo-600',
  },
  {
    name: 'CA Swati Sharma',
    role: 'Head of GST',
    exp: '12 years',
    spec: 'GST Litigation & Returns',
    initials: 'SS',
    color: 'from-purple-500 to-violet-600',
  },
  {
    name: 'CS Ravi Kapoor',
    role: 'Head of Compliances',
    exp: '10 years',
    spec: 'Company Law & ROC Filings',
    initials: 'RK',
    color: 'from-green-500 to-emerald-600',
  },
  {
    name: 'Neha Singh',
    role: 'Financial Advisor',
    exp: '8 years',
    spec: 'Wealth Management & Investments',
    initials: 'NS',
    color: 'from-orange-500 to-amber-600',
  },
];

const values = [
  { icon: Shield, title: 'Integrity', desc: 'We operate with absolute transparency and honesty in everything we do.' },
  { icon: Award, title: 'Excellence', desc: 'We consistently deliver the highest quality work with attention to detail.' },
  { icon: Heart, title: 'Client First', desc: 'Every decision we make is guided by what\'s best for our clients.' },
  { icon: Globe, title: 'Accessibility', desc: 'We make expert financial services affordable and accessible to everyone.' },
];

const About = () => {
  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-dark via-dark-800 to-primary-900 pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 mesh-gradient opacity-30" />
        <div className="container-custom relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-blue-200 text-sm font-medium mb-6">
              <Heart size={13} className="text-red-400" /> Our Story
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-5">
              Simplifying Compliance for{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300">
                Every Indian
              </span>
            </h1>
            <p className="text-blue-100/80 text-lg max-w-2xl mx-auto">
              From a small team of passionate CAs to India's growing tax & compliance platform — here's our story.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="section-padding bg-white dark:bg-dark">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="section-tag mb-4">Our Story</span>
              <h2 className="text-3xl font-heading font-bold text-dark dark:text-white mt-3 mb-5">
                Born from a Need to{' '}
                <span className="gradient-text">Simplify Taxes</span>
              </h2>
              <div className="space-y-4 text-textgray dark:text-gray-400 leading-relaxed">
                <p>
                  TaxSafar was founded in 2018 by a group of chartered accountants who were tired of watching individuals and small businesses struggle with complex tax compliance. Filing taxes in India shouldn't be a painful experience — and we set out to change that.
                </p>
                <p>
                  Starting with just ITR filing for individuals in Rajasthan, we quickly expanded our services to cover GST registration, company formation, trademark filing, and financial advisory. Today, we serve over 5,000 clients across 20 states.
                </p>
                <p>
                  Our edge is simple: we combine qualified expertise with technology to deliver fast, accurate, and affordable compliance services. No jargon, no surprises, just results.
                </p>
              </div>
            </motion.div>

            {/* Stats grid */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { value: '5,000+', label: 'Happy Clients', icon: Users },
                { value: '8+', label: 'Years Experience', icon: Award },
                { value: '20+', label: 'States Served', icon: Globe },
                { value: '50+', label: 'Expert Team', icon: Shield },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="card p-6 text-center border border-gray-100 dark:border-dark-700"
                  >
                    <div className="w-12 h-12 bg-primary-50 dark:bg-primary-900/30 rounded-xl flex items-center justify-center mx-auto mb-3">
                      <Icon size={22} className="text-primary-600" />
                    </div>
                    <div className="text-2xl md:text-3xl font-heading font-bold text-dark dark:text-white mb-1">{item.value}</div>
                    <div className="text-sm text-textgray dark:text-gray-400">{item.label}</div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-background dark:bg-dark-800">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="card p-8 bg-gradient-to-br from-primary-600 to-blue-700 text-white border-0"
            >
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-5">
                <Target size={24} className="text-white" />
              </div>
              <h3 className="text-2xl font-heading font-bold mb-3">Our Mission</h3>
              <p className="text-blue-100 leading-relaxed">
                To democratize access to expert tax and compliance services for every individual and business in India — making the complex simple, the expensive affordable, and the slow fast.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="card p-8 border border-gray-100 dark:border-dark-700"
            >
              <div className="w-12 h-12 bg-green-50 dark:bg-green-900/30 rounded-xl flex items-center justify-center mb-5">
                <Eye size={24} className="text-green-600" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-dark dark:text-white mb-3">Our Vision</h3>
              <p className="text-textgray dark:text-gray-400 leading-relaxed">
                To be India's most trusted financial compliance partner — where every entrepreneur feels confident about their taxes, compliance, and financial future from day one of their journey.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-white dark:bg-dark">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="section-tag mb-4">Our Values</span>
            <h2 className="text-3xl font-heading font-bold text-dark dark:text-white mt-3 mb-3">
              Principles That <span className="gradient-text">Guide Us</span>
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="card p-6 text-center border border-gray-100 dark:border-dark-700"
                >
                  <div className="w-12 h-12 bg-primary-50 dark:bg-primary-900/30 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Icon size={22} className="text-primary-600" />
                  </div>
                  <h4 className="font-bold text-dark dark:text-white mb-2">{v.title}</h4>
                  <p className="text-sm text-textgray dark:text-gray-400 leading-relaxed">{v.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-background dark:bg-dark-800">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="section-tag mb-4">Meet the Team</span>
            <h2 className="text-3xl font-heading font-bold text-dark dark:text-white mt-3 mb-3">
              Experts Behind <span className="gradient-text">Every Filing</span>
            </h2>
            <p className="text-textgray dark:text-gray-400 max-w-xl mx-auto">
              Our team of certified professionals brings decades of combined experience in taxation, compliance, and financial advisory.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card p-6 text-center group border border-gray-100 dark:border-dark-700"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${member.color} flex items-center justify-center text-white font-bold text-xl mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {member.initials}
                </div>
                <h4 className="font-bold text-dark dark:text-white mb-0.5">{member.name}</h4>
                <p className="text-primary-600 text-sm font-medium mb-2">{member.role}</p>
                <p className="text-xs text-textgray dark:text-gray-400 mb-3">{member.spec}</p>
                <span className="text-xs px-3 py-1 rounded-full bg-gray-100 dark:bg-dark-700 text-textgray dark:text-gray-300 font-medium">
                  {member.exp} experience
                </span>
                <div className="mt-3 flex justify-center">
                  <a href="#" className="w-7 h-7 bg-blue-600/10 hover:bg-blue-600 hover:text-white text-blue-600 rounded-lg flex items-center justify-center transition-colors">
                    <ExternalLink size={13} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Ready to Work With the Best?"
        subtitle="Join thousands of clients who trust TaxSafar for their tax and compliance needs."
      />
    </div>
  );
};

export default About;
