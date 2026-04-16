import { Link } from 'react-router-dom';
import {
  FileText, Building2, ReceiptText, Landmark, BadgeCheck,
  BookOpen, Calculator, Rocket, HandCoins, TrendingUp,
  ArrowRight
} from 'lucide-react';

const iconMap = {
  FileText, Building2, ReceiptText, Landmark, BadgeCheck,
  BookOpen, Calculator, Rocket, HandCoins, TrendingUp,
};

const categoryColors = {
  'Tax Returns': { bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-600' },
  'Registration': { bg: 'bg-purple-100 dark:bg-purple-900/30', text: 'text-purple-600' },
  'Accounting': { bg: 'bg-green-100 dark:bg-green-900/30', text: 'text-green-600' },
  'Compliance': { bg: 'bg-orange-100 dark:bg-orange-900/30', text: 'text-orange-600' },
  'Finance': { bg: 'bg-teal-100 dark:bg-teal-900/30', text: 'text-teal-600' },
};

export const ServiceCardSimple = ({ service }) => {
  const Icon = iconMap[service.icon] || FileText;
  const colors = categoryColors[service.category] || { bg: 'bg-blue-100', text: 'text-blue-600' };

  return (
    <Link
      to={`/services/${service.slug}`}
      className="group card p-5 flex flex-col border border-gray-100 dark:border-gray-700 h-full"
    >
      <div className={`w-10 h-10 ${colors.bg} rounded-lg flex items-center justify-center mb-3 flex-shrink-0`}>
        <Icon size={18} className={colors.text} />
      </div>
      <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
        {service.category}
      </span>
      <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-2 group-hover:text-blue-600 transition-colors">
        {service.title}
      </h3>
      <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed flex-1 line-clamp-2">
        {service.shortDesc}
      </p>
      <div className="mt-3 flex items-center text-xs font-semibold text-blue-600">
        Learn More <ArrowRight size={12} className="ml-1 group-hover:translate-x-0.5 transition-transform" />
      </div>
    </Link>
  );
};

export default ServiceCardSimple;
