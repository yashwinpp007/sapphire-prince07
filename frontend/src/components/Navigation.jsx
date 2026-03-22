import { useState, useEffect } from 'react';
import { Menu, X, MapPin, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const LOGO_URL = "https://customer-assets.emergentagent.com/job_sanctuary-experience/artifacts/yk2x35i0_image.png";

const navItems = [
  { name: 'About', href: '#about' },
  { name: 'Ministries', href: '#ministries' },
  { name: 'Watch', href: '#sermons' },
  { name: 'Give', href: '#give' },
];

export default function Navigation({ onPlanVisit }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        data-testid="main-navigation"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-slate-900/95 backdrop-blur-md shadow-lg py-3'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a
            href="/"
            data-testid="logo-link"
            className="flex items-center gap-3 group"
          >
            <img
              src={LOGO_URL}
              alt="Life Sanctuary Church"
              className="h-10 w-auto transition-transform duration-300 group-hover:scale-105"
            />
            <span className={`font-heading text-lg font-semibold hidden sm:block transition-colors ${
              isScrolled ? 'text-white' : 'text-white'
            }`}>
              Life Sanctuary
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                data-testid={`nav-${item.name.toLowerCase()}`}
                className={`font-body text-sm tracking-wide transition-all duration-300 hover:opacity-70 ${
                  isScrolled ? 'text-white/90 hover:text-white' : 'text-white/90 hover:text-white'
                }`}
              >
                {item.name}
              </button>
            ))}
            <button
              onClick={onPlanVisit}
              data-testid="nav-plan-visit-btn"
              className="bg-[#D4AF37] hover:bg-[#E8C547] text-slate-900 font-semibold px-6 py-2.5 rounded-full transition-all duration-300 hover:scale-105 flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              Plan Your Visit
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="mobile-menu-toggle"
            className="md:hidden text-white p-2"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            data-testid="mobile-menu"
            className="fixed inset-0 z-40 bg-slate-900/98 backdrop-blur-lg pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => scrollToSection(item.href)}
                  data-testid={`mobile-nav-${item.name.toLowerCase()}`}
                  className="text-white text-2xl font-heading text-left py-3 border-b border-white/10"
                >
                  {item.name}
                </motion.button>
              ))}
              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                onClick={() => {
                  onPlanVisit();
                  setIsMobileMenuOpen(false);
                }}
                data-testid="mobile-plan-visit-btn"
                className="mt-4 bg-[#D4AF37] hover:bg-[#E8C547] text-slate-900 font-semibold px-8 py-4 rounded-full transition-all flex items-center justify-center gap-2"
              >
                <Calendar className="w-5 h-5" />
                Plan Your Visit
              </motion.button>

              <div className="mt-8 pt-8 border-t border-white/10">
                <div className="flex items-center gap-3 text-white/70">
                  <MapPin className="w-5 h-5" />
                  <span className="font-body text-sm">Our Location</span>
                </div>
                <p className="text-white/50 text-sm mt-2 ml-8 font-body">
                  Service Times: Sundays at 10:00 AM
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
