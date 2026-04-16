import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Sun, Moon, Phone } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { services } from '../data/services';

// TaxSafar brand logo — matches official logo style
const TaxSafarLogo = () => (
  <svg width="140" height="44" viewBox="0 0 140 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="TaxSafar Logo">
    {/* TAX letters */}
    <text x="0" y="30" fontFamily="Arial Black, Arial, sans-serif" fontWeight="900" fontSize="28" fill="#1A56DB" letterSpacing="-1">TAX</text>
    {/* safar letters */}
    <text x="74" y="30" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="22" fill="#1a1a1a">safar</text>
    {/* Swoosh arrow under TAX */}
    <path
      d="M4 38 Q36 48 68 36 L62 32 M68 36 L65 42"
      stroke="#1A56DB"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
    setIsServicesOpen(false);
  }, [location]);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/services', label: null }, // handled separately as dropdown
    { to: '/blog', label: 'Blog' },
    { to: '/contact', label: 'Contact' },
  ].filter(l => l.label);

  const serviceGroups = {
    'Tax Returns': services.filter(s => s.category === 'Tax Returns'),
    'Registration': services.filter(s => s.category === 'Registration'),
    'Finance & Accounting': services.filter(s => ['Finance', 'Accounting', 'Compliance'].includes(s.category)),
  };

  return (
    <>
      {/* Top contact bar */}
      <div className="hidden md:block bg-[#0F172A] text-gray-400 text-xs py-2">
        <div className="container-custom flex justify-between items-center">
          <div className="flex items-center gap-5">
            <a href="tel:+919784818899" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Phone size={11} /> +91 97848 18899
            </a>
            <span>support@taxsafar.com</span>
          </div>
          <span className="text-green-400 font-medium">✔ 100% Secure & Confidential</span>
        </div>
      </div>

      {/* Main navbar */}
      <header
        className={`sticky top-0 z-50 bg-white dark:bg-[#0F172A] border-b border-gray-200 dark:border-gray-800 transition-shadow duration-200 ${
          isScrolled ? 'shadow-md' : ''
        }`}
      >
        <nav className="container-custom">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex-shrink-0 hover:opacity-90 transition-opacity">
              <TaxSafarLogo />
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map(link => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `px-4 py-2 text-sm font-medium transition-colors duration-150 border-b-2 ${
                      isActive
                        ? 'text-blue-600 border-blue-600'
                        : 'text-gray-600 dark:text-gray-300 border-transparent hover:text-blue-600 dark:hover:text-blue-400'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}

              {/* Services Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setIsServicesOpen(true)}
                onMouseLeave={() => setIsServicesOpen(false)}
              >
                <button className={`flex items-center gap-1 px-4 py-2 text-sm font-medium border-b-2 transition-colors duration-150 ${
                  isServicesOpen
                    ? 'text-blue-600 border-blue-600'
                    : 'text-gray-600 dark:text-gray-300 border-transparent hover:text-blue-600'
                }`}>
                  Services
                  <ChevronDown size={14} className={`transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`} />
                </button>

                {isServicesOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-0 w-[580px] bg-white dark:bg-[#1E293B] border border-gray-200 dark:border-gray-700 shadow-lg rounded-lg p-5">
                    <div className="grid grid-cols-3 gap-5">
                      {Object.entries(serviceGroups).map(([group, items]) => (
                        <div key={group}>
                          <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">{group}</p>
                          <div className="space-y-0.5">
                            {items.map(service => (
                              <Link
                                key={service.slug}
                                to={`/services/${service.slug}`}
                                className="block px-2 py-1.5 text-sm text-gray-700 dark:text-gray-200 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded transition-colors"
                              >
                                {service.title}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-700">
                      <Link to="/services" className="text-sm font-semibold text-blue-600 hover:underline">
                        View All Services →
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right side */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                onClick={toggleTheme}
                className="p-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white transition-colors"
                aria-label="Toggle theme"
              >
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <Link
                to="/contact"
                className="px-5 py-2 bg-blue-600 text-white text-sm font-semibold rounded hover:bg-blue-700 transition-colors"
              >
                Get Started
              </Link>
            </div>

            {/* Mobile buttons */}
            <div className="lg:hidden flex items-center gap-2">
              <button
                onClick={toggleTheme}
                className="p-2 text-gray-500 dark:text-gray-400"
                aria-label="Toggle theme"
              >
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <button
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className="p-2 text-gray-700 dark:text-gray-200"
                aria-label="Toggle menu"
              >
                {isMobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile Menu */}
        {isMobileOpen && (
          <div className="lg:hidden bg-white dark:bg-[#0F172A] border-t border-gray-200 dark:border-gray-800">
            <div className="container-custom py-3 space-y-0.5">
              {navLinks.map(link => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `block px-4 py-3 text-sm font-medium rounded ${
                      isActive
                        ? 'text-blue-600 bg-blue-50 dark:bg-blue-900/20'
                        : 'text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div>
                <button
                  onClick={() => setIsServicesOpen(!isServicesOpen)}
                  className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 rounded"
                >
                  Services
                  <ChevronDown size={16} className={`transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
                </button>
                {isServicesOpen && (
                  <div className="pl-4 pb-2 space-y-0.5">
                    {services.map(s => (
                      <Link
                        key={s.slug}
                        to={`/services/${s.slug}`}
                        className="block px-4 py-2 text-sm text-gray-600 dark:text-gray-300 hover:text-blue-600 rounded"
                      >
                        {s.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              <div className="pt-2 pb-1">
                <Link
                  to="/contact"
                  className="block w-full text-center px-4 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded hover:bg-blue-700 transition-colors"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Navbar;
