import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, MessageSquare } from 'lucide-react';
import ContactForm from '../components/ContactForm';

const contactDetails = [
  {
    icon: Phone,
    title: 'Phone',
    value: '+91 97848 18899',
    href: 'tel:+919784818899',
    color: 'text-blue-500',
    bg: 'bg-blue-50 dark:bg-blue-900/20',
  },
  {
    icon: Mail,
    title: 'Email',
    value: 'support@taxsafar.com',
    href: 'mailto:support@taxsafar.com',
    color: 'text-purple-500',
    bg: 'bg-purple-50 dark:bg-purple-900/20',
  },
  {
    icon: MapPin,
    title: 'Location',
    value: 'Rajasthan, India',
    href: '#',
    color: 'text-green-500',
    bg: 'bg-green-50 dark:bg-green-900/20',
  },
  {
    icon: Clock,
    title: 'Business Hours',
    value: 'Mon–Sat: 9 AM – 7 PM IST',
    href: null,
    color: 'text-orange-500',
    bg: 'bg-orange-50 dark:bg-orange-900/20',
  },
];

const Contact = () => {
  return (
    <div>
      {/* Header */}
      <section className="relative bg-gradient-to-br from-dark via-dark-800 to-primary-900 pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 mesh-gradient opacity-30" />
        <div className="container-custom relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-blue-200 text-sm mb-5">
              <MessageSquare size={13} /> Get In Touch
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
              We're Here to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300">Help You</span>
            </h1>
            <p className="text-blue-100/80 text-lg max-w-xl mx-auto">
              Have a question about taxes or compliance? Reach out to our experts — we respond within 24 hours.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background dark:bg-dark">
        <div className="container-custom">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Left: Contact info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 space-y-5"
            >
              <div>
                <h2 className="text-2xl font-heading font-bold text-dark dark:text-white mb-2">Contact Information</h2>
                <p className="text-textgray dark:text-gray-400 text-sm">
                  Reach out via any channel below or fill the form and we'll get back to you.
                </p>
              </div>

              {contactDetails.map(item => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="card p-4 flex items-start gap-4 border border-gray-100 dark:border-dark-700">
                    <div className={`w-10 h-10 ${item.bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <Icon size={18} className={item.color} />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-textgray dark:text-gray-400 uppercase tracking-wider mb-0.5">{item.title}</p>
                      {item.href ? (
                        <a href={item.href} className="text-sm font-medium text-dark dark:text-white hover:text-primary-600 transition-colors">
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm font-medium text-dark dark:text-white">{item.value}</p>
                      )}
                    </div>
                  </div>
                );
              })}

              {/* WhatsApp quick contact */}
              <a
                href="https://wa.me/919784818899?text=Hi%2C%20I%20need%20help%20with%20my%20taxes."
                target="_blank"
                rel="noopener noreferrer"
                className="card p-4 flex items-center gap-3 bg-[#25D366]/10 border-2 border-[#25D366]/30 hover:border-[#25D366] transition-all group"
              >
                <div className="w-10 h-10 bg-[#25D366] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="white">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-dark dark:text-white">Chat on WhatsApp</p>
                  <p className="text-xs text-textgray dark:text-gray-400">Quick responses during business hours</p>
                </div>
              </a>
            </motion.div>

            {/* Right: Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-3"
            >
              <div className="card p-8 border border-gray-100 dark:border-dark-700">
                <h2 className="text-2xl font-heading font-bold text-dark dark:text-white mb-2">Send Us a Message</h2>
                <p className="text-textgray dark:text-gray-400 text-sm mb-6">
                  Describe your requirement and our expert will contact you within 24 hours.
                </p>
                <ContactForm />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
