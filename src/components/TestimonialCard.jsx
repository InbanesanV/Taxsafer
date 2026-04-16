import { Star } from 'lucide-react';

const avatarColors = [
  'bg-blue-600', 'bg-purple-600', 'bg-green-600',
  'bg-orange-500', 'bg-pink-600', 'bg-teal-600',
];

const TestimonialCard = ({ testimonial, index = 0 }) => {
  const color = avatarColors[index % avatarColors.length];

  return (
    <div className="card p-5 flex flex-col h-full border border-gray-100 dark:border-gray-700">
      {/* Stars */}
      <div className="flex items-center gap-0.5 mb-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={14}
            className={i < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'}
          />
        ))}
      </div>

      {/* Review text */}
      <blockquote className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed flex-1 mb-4">
        "{testimonial.review}"
      </blockquote>

      {/* Reviewer */}
      <div className="flex items-center gap-3 pt-3 border-t border-gray-100 dark:border-gray-700">
        <div className={`w-9 h-9 rounded-full ${color} flex items-center justify-center text-white font-bold text-xs flex-shrink-0`}>
          {testimonial.avatar}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-gray-900 dark:text-white text-sm truncate">{testimonial.name}</p>
          <p className="text-xs text-gray-400 truncate">{testimonial.role}</p>
        </div>
        <span className="text-xs px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-900/30 text-blue-600 font-medium flex-shrink-0">
          {testimonial.service}
        </span>
      </div>
    </div>
  );
};

export default TestimonialCard;
