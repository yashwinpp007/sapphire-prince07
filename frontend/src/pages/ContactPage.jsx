import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', phone: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="relative z-10 text-center px-6">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-accent text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-4 block"
          >
            We'd Love to Hear From You
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-gotham text-5xl md:text-7xl text-white uppercase tracking-wide"
          >
            Get In Touch
          </motion.h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-2 gap-16">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-heading text-3xl text-slate-900 font-bold mb-6">
                Contact Information
              </h2>
              <p className="font-body text-slate-600 text-lg mb-10">
                Have a question? Want to learn more about Life Sanctuary? 
                We'd love to connect with you!
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg text-slate-900 font-semibold mb-1">
                      Location
                    </h3>
                    <p className="font-body text-slate-600">
                      7/79 Williamson Road<br />
                      Ingleburn, NSW 2565
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg text-slate-900 font-semibold mb-1">
                      Email
                    </h3>
                    <p className="font-body text-slate-600">
                      info@lifesanctuary.church
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg text-slate-900 font-semibold mb-1">
                      Service Times
                    </h3>
                    <p className="font-body text-slate-600">
                      Sunday at 4:30 PM
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="bg-slate-50 rounded-3xl p-8 md:p-10">
                <h3 className="font-heading text-2xl text-slate-900 font-bold mb-6">
                  Send us a Message
                </h3>

                {submitted ? (
                  <div className="text-center py-10">
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                      <Send className="w-8 h-8 text-green-600" />
                    </div>
                    <h4 className="font-heading text-xl text-slate-900 font-semibold mb-2">
                      Message Sent!
                    </h4>
                    <p className="font-body text-slate-600">
                      We'll get back to you soon.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label className="font-body text-slate-700 text-sm font-medium block mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        data-testid="contact-name-input"
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 bg-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                        placeholder="John Smith"
                      />
                    </div>
                    <div>
                      <label className="font-body text-slate-700 text-sm font-medium block mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        data-testid="contact-email-input"
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 bg-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <label className="font-body text-slate-700 text-sm font-medium block mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        data-testid="contact-phone-input"
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 bg-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                        placeholder="(02) 1234 5678"
                      />
                    </div>
                    <div>
                      <label className="font-body text-slate-700 text-sm font-medium block mb-2">
                        Message *
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={4}
                        data-testid="contact-message-input"
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 bg-white focus:outline-none focus:border-[#D4AF37] transition-colors resize-none"
                        placeholder="How can we help you?"
                      />
                    </div>
                    <button
                      type="submit"
                      data-testid="contact-submit-btn"
                      className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold px-8 py-4 rounded-full transition-all flex items-center justify-center gap-2"
                    >
                      <Send className="w-5 h-5" />
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
