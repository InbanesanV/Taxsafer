import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft, Search } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-background dark:bg-dark flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        {/* 404 graphic */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="relative inline-block">
            <div className="text-[10rem] md:text-[14rem] font-heading font-bold text-transparent bg-clip-text bg-gradient-to-br from-primary-200 to-primary-600 leading-none select-none">
              404
            </div>
            <motion.div
              animate={{ rotate: [-5, 5, -5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-primary-600 rounded-2xl flex items-center justify-center shadow-glow"
            >
              <Search size={36} className="text-white" />
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-dark dark:text-white mb-3">
            Page Not Found
          </h1>
          <p className="text-textgray dark:text-gray-400 text-lg mb-8">
            Oops! The page you're looking for doesn't exist, has been moved, or is temporarily unavailable.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/" className="btn-primary">
              <Home size={18} />
              Back to Home
            </Link>
            <button
              onClick={() => window.history.back()}
              className="btn-secondary"
            >
              <ArrowLeft size={18} />
              Go Back
            </button>
          </div>

          {/* Quick links */}
          <div className="mt-10 text-sm text-textgray dark:text-gray-400">
            <p className="mb-3 font-medium">Or try these pages:</p>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                { label: 'Services', to: '/services' },
                { label: 'About Us', to: '/about' },
                { label: 'Contact', to: '/contact' },
                { label: 'FAQ', to: '/faq' },
              ].map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="px-4 py-2 rounded-lg bg-gray-100 dark:bg-dark-800 hover:bg-primary-50 dark:hover:bg-primary-900/30 hover:text-primary-600 transition-colors text-sm font-medium"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFound;
