import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Clock, Phone, Mail, Youtube, Instagram, Facebook, ArrowRight, Send } from 'lucide-react';

const LOGO_URL = "https://customer-assets.emergentagent.com/job_sanctuary-experience/artifacts/yk2x35i0_image.png";

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const quickLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Ministries', href: '#ministries' },
    { name: 'Sermons', href: '#sermons' },
    { name: 'Give', href: '#give' },
    { name: 'Plan Your Visit', href: '#' }
  ];

  const socialLinks = [
    { name: 'YouTube', icon: Youtube, href: 'https://www.youtube.com/@LifeSanctuaryChurch' },
    { name: 'Instagram', icon: Instagram, href: 'https://instagram.com/lifesanctuarychurch' },
    { name: 'Facebook', icon: Facebook, href: 'https://facebook.com/lifesanctuarychurch' }
  ];

  return (
    <footer
      ref={ref}
      data-testid="footer"
      className="bg-slate-950 text-white"
    >
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            <div>
              <h3 className="font-heading text-3xl md:text-4xl font-bold mb-4">
                Stay Connected
              </h3>
              <p className="font-body text-white/60 text-lg">
                Get updates on upcoming events, sermons, and ways to get involved.
              </p>
            </div>
            <form onSubmit={handleSubscribe} className="flex gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                data-testid="newsletter-email-input"
                className="flex-1 bg-white/10 border border-white/20 rounded-full px-6 py-4 text-white placeholder:text-white/40 focus:outline-none focus:border-[#D4AF37] transition-colors"
              />
              <button
                type="submit"
                data-testid="newsletter-submit-btn"
                className="bg-[#D4AF37] hover:bg-[#E8C547] text-slate-900 font-semibold px-6 py-4 rounded-full transition-all hover:scale-105 flex items-center gap-2"
              >
                {subscribed ? 'Subscribed!' : <><Send className="w-5 h-5" /> Subscribe</>}
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12"
        >
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <img
                src={LOGO_URL}
                alt="Life Sanctuary Church"
                className="h-12 w-auto"
              />
              <span className="font-heading text-xl font-semibold">
                Life Sanctuary
              </span>
            </div>
            <p className="font-body text-white/60 text-sm leading-relaxed mb-6">
              An Apostolic, Spirit-filled community committed to transforming lives 
              through the power of Jesus Christ.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={`social-${social.name.toLowerCase()}`}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#D4AF37] flex items-center justify-center transition-colors group"
                >
                  <social.icon className="w-5 h-5 text-white/70 group-hover:text-slate-900 transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    data-testid={`footer-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                    className="font-body text-white/60 hover:text-[#D4AF37] transition-colors flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-4 h-4 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Times */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-6">Service Times</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#D4AF37] mt-0.5" />
                <div>
                  <p className="font-body text-white font-medium">Sunday Service</p>
                  <p className="font-body text-white/60 text-sm">10:00 AM</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#D4AF37] mt-0.5" />
                <div>
                  <p className="font-body text-white font-medium">Wednesday Bible Study</p>
                  <p className="font-body text-white/60 text-sm">7:00 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#D4AF37] mt-0.5" />
                <div>
                  <p className="font-body text-white font-medium">Friday Youth Night</p>
                  <p className="font-body text-white/60 text-sm">7:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-6">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#D4AF37] mt-0.5" />
                <div>
                  <p className="font-body text-white/60 text-sm">
                    123 Church Street<br />
                    City, State 12345
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#D4AF37] mt-0.5" />
                <p className="font-body text-white/60 text-sm">
                  (555) 123-4567
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#D4AF37] mt-0.5" />
                <p className="font-body text-white/60 text-sm">
                  info@lifesanctuary.church
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-body text-white/40 text-sm">
              © {new Date().getFullYear()} Life Sanctuary Church. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="font-body text-white/40 hover:text-white/60 text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="font-body text-white/40 hover:text-white/60 text-sm transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
