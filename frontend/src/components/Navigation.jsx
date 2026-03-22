import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MapPin, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const LOGO_URL = "https://customer-assets.emergentagent.com/job_sanctuary-experience/artifacts/yk2x35i0_image.png";

const navItems = [
  { name: 'Jesus', href: '/jesus' },
  { 
    name: 'I Am New', 
    href: '#',
    dropdown: [
      { name: 'About Us', href: '/about' },
      { name: 'Vision', href: '/vision' },
      { name: "Pastor's Message", href: '/pastors-message' },
      { name: 'Leadership', href: '/leadership' },
    ]
  },
  { name: 'Events', href: '/events' },
  { 
    name: 'Locations', 
    href: '#',
    dropdown: [
      { name: 'Sydney', href: '/sydney' },
    ]
  },
  { 
    name: 'Connect', 
    href: '#',
    dropdown: [
      { name: 'Connect Groups', href: '/connect-groups' },
      { name: 'Sanctuary Youth', href: '/sanctuary-youth' },
      { name: 'LSC Kids', href: '/lsc-kids' },
      { name: 'LSC Women', href: '/lsc-women' },
      { name: 'Sermons', href: '/#sermons' },
      { name: 'Give', href: '/#give' },
    ]
  },
  { 
    name: 'Get In Touch', 
    href: '#',
    dropdown: [
      { name: 'Contact Us', href: '/contact' },
      { name: 'Plan Your Visit', href: '#plan-visit' },
    ]
  },
];

export default function Navigation({ onPlanVisit }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const dropdownRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [location]);

  const handleNavClick = (item, subItem = null) => {
    if (subItem?.href === '#plan-visit') {
      onPlanVisit();
      setOpenDropdown(null);
      setIsMobileMenuOpen(false);
      return;
    }

    if (subItem?.href?.startsWith('/#')) {
      const sectionId = subItem.href.replace('/#', '');
      if (location.pathname === '/') {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
    
    setOpenDropdown(null);
    setIsMobileMenuOpen(false);
  };

  const toggleDropdown = (name) => {
    setOpenDropdown(openDropdown === name ? null : name);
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
          <Link
            to="/"
            data-testid="logo-link"
            className="flex items-center gap-3 group"
          >
            <img
              src={LOGO_URL}
              alt="Life Sanctuary Church"
              className="h-10 w-auto transition-transform duration-300 group-hover:scale-105"
            />
            <span className="font-gotham text-lg font-semibold hidden sm:block text-white uppercase tracking-wide">
              Life Sanctuary Church
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6" ref={dropdownRef}>
            {navItems.map((item) => (
              <div key={item.name} className="relative">
                {item.dropdown ? (
                  <>
                    <button
                      onClick={() => toggleDropdown(item.name)}
                      data-testid={`nav-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                      className="flex items-center gap-1 font-body text-sm tracking-wide transition-all duration-300 text-white/90 hover:text-white"
                    >
                      {item.name}
                      <ChevronDown className={`w-4 h-4 transition-transform ${openDropdown === item.name ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {openDropdown === item.name && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-xl overflow-hidden"
                        >
                          {item.dropdown.map((subItem) => (
                            subItem.href === '#plan-visit' ? (
                              <button
                                key={subItem.name}
                                onClick={() => handleNavClick(item, subItem)}
                                data-testid={`nav-dropdown-${subItem.name.toLowerCase().replace(/\s+/g, '-')}`}
                                className="block w-full text-left px-4 py-3 text-sm text-slate-700 hover:bg-slate-50 hover:text-[#D4AF37] transition-colors"
                              >
                                {subItem.name}
                              </button>
                            ) : subItem.href.startsWith('/#') ? (
                              <Link
                                key={subItem.name}
                                to={subItem.href}
                                onClick={() => handleNavClick(item, subItem)}
                                data-testid={`nav-dropdown-${subItem.name.toLowerCase().replace(/\s+/g, '-')}`}
                                className="block px-4 py-3 text-sm text-slate-700 hover:bg-slate-50 hover:text-[#D4AF37] transition-colors"
                              >
                                {subItem.name}
                              </Link>
                            ) : (
                              <Link
                                key={subItem.name}
                                to={subItem.href}
                                onClick={() => handleNavClick(item, subItem)}
                                data-testid={`nav-dropdown-${subItem.name.toLowerCase().replace(/\s+/g, '-')}`}
                                className="block px-4 py-3 text-sm text-slate-700 hover:bg-slate-50 hover:text-[#D4AF37] transition-colors"
                              >
                                {subItem.name}
                              </Link>
                            )
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <Link
                    to={item.href}
                    data-testid={`nav-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                    className="font-body text-sm tracking-wide transition-all duration-300 text-white/90 hover:text-white"
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="mobile-menu-toggle"
            className="lg:hidden text-white p-2"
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
            className="fixed inset-0 z-40 bg-slate-900/98 backdrop-blur-lg pt-24 px-6 lg:hidden overflow-y-auto"
          >
            <div className="flex flex-col gap-4">
              {navItems.map((item, index) => (
                <div key={item.name}>
                  {item.dropdown ? (
                    <>
                      <motion.button
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        onClick={() => toggleDropdown(item.name)}
                        className="flex items-center justify-between w-full text-white text-xl font-heading py-3 border-b border-white/10"
                      >
                        {item.name}
                        <ChevronDown className={`w-5 h-5 transition-transform ${openDropdown === item.name ? 'rotate-180' : ''}`} />
                      </motion.button>
                      <AnimatePresence>
                        {openDropdown === item.name && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden"
                          >
                            {item.dropdown.map((subItem) => (
                              subItem.href === '#plan-visit' ? (
                                <button
                                  key={subItem.name}
                                  onClick={() => handleNavClick(item, subItem)}
                                  className="block w-full text-left text-white/70 text-lg py-2 pl-4"
                                >
                                  {subItem.name}
                                </button>
                              ) : (
                                <Link
                                  key={subItem.name}
                                  to={subItem.href}
                                  onClick={() => handleNavClick(item, subItem)}
                                  className="block text-white/70 text-lg py-2 pl-4"
                                >
                                  {subItem.name}
                                </Link>
                              )
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Link
                        to={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block text-white text-xl font-heading py-3 border-b border-white/10"
                      >
                        {item.name}
                      </Link>
                    </motion.div>
                  )}
                </div>
              ))}

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-6 pt-6 border-t border-white/10"
              >
                <div className="flex items-center gap-3 text-white/70">
                  <MapPin className="w-5 h-5" />
                  <span className="font-body text-sm">Our Location</span>
                </div>
                <p className="text-white/50 text-sm mt-2 ml-8 font-body">
                  7/79 Williamson Road, Ingleburn NSW 2565<br />
                  Sundays at 4:30 PM
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
