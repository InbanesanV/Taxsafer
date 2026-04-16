import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQAccordion = ({ items, className = '' }) => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className={`space-y-2 ${className}`}>
      {items.map((item, index) => (
        <div
          key={index}
          className={`card border ${
            openIndex === index
              ? 'border-blue-300 dark:border-blue-700'
              : 'border-gray-200 dark:border-gray-700'
          }`}
        >
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="w-full flex items-center justify-between p-4 text-left"
            aria-expanded={openIndex === index}
          >
            <span className={`font-semibold text-sm pr-4 ${
              openIndex === index ? 'text-blue-600' : 'text-gray-900 dark:text-white'
            }`}>
              {item.q}
            </span>
            <ChevronDown
              size={16}
              className={`flex-shrink-0 text-gray-400 transition-transform duration-200 ${openIndex === index ? 'rotate-180 text-blue-600' : ''}`}
            />
          </button>
          {openIndex === index && (
            <div className="px-4 pb-4 text-sm text-gray-600 dark:text-gray-400 leading-relaxed border-t border-gray-100 dark:border-gray-700 pt-3">
              {item.a}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default FAQAccordion;
