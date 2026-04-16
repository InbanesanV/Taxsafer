import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';

const CTASection = ({
  title = 'Need Help With Your Taxes Today?',
  subtitle = 'Book a free consultation with our tax experts. Get personalized guidance within 24 hours.',
  primaryLabel = 'Book Free Consultation',
  primaryTo = '/contact',
  secondaryLabel = 'Call Us Now',
  secondaryHref = 'tel:+919784818899',
}) => {
  return (
    <section className="bg-blue-700 py-14">
      <div className="container-custom text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
          {title}
        </h2>
        <p className="text-blue-200 text-base max-w-2xl mx-auto mb-7">
          {subtitle}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to={primaryTo}
            className="inline-flex items-center gap-2 px-7 py-3 bg-white text-blue-700 font-bold rounded hover:bg-blue-50 transition-colors text-sm"
          >
            {primaryLabel} <ArrowRight size={16} />
          </Link>
          <a
            href={secondaryHref}
            className="inline-flex items-center gap-2 text-white font-medium text-sm hover:text-blue-200 transition-colors"
          >
            <Phone size={15} /> {secondaryLabel}
          </a>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-blue-300">
          {['Free Consultation', '24hr Response', '100% Secure', 'Certified Experts'].map(badge => (
            <div key={badge} className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
              {badge}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CTASection;
