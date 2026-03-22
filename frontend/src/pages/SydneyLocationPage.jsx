import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, Mail, ExternalLink } from 'lucide-react';

const LOCATION_IMAGE = "https://images.pexels.com/photos/4920841/pexels-photo-4920841.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";

export default function SydneyLocationPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[350px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={LOCATION_IMAGE}
            alt="Sydney Location"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
        </div>
        <div className="relative z-10 text-center px-6">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-accent text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-4 block"
          >
            Our Location
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-gotham text-5xl md:text-7xl text-white uppercase tracking-wide"
          >
            Sydney
          </motion.h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Location Details */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-heading text-3xl text-slate-900 font-bold mb-8">
                Life Sanctuary Church
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg text-slate-900 font-semibold mb-1">
                      Address
                    </h3>
                    <p className="font-body text-slate-600">
                      7/79 Williamson Road<br />
                      Ingleburn, NSW 2565
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg text-slate-900 font-semibold mb-1">
                      Service Times
                    </h3>
                    <p className="font-body text-slate-600">
                      <strong>Sunday Service:</strong> 4:30 PM
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg text-slate-900 font-semibold mb-1">
                      Contact
                    </h3>
                    <p className="font-body text-slate-600">
                      info@lifesanctuary.church
                    </p>
                  </div>
                </div>
              </div>

              {/* Get Directions Button */}
              <a
                href="https://www.google.com/maps/search/?api=1&query=7/79+Williamson+Road+Ingleburn+NSW+2565"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="get-directions-btn"
                className="mt-8 inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold px-8 py-4 rounded-full transition-all"
              >
                <MapPin className="w-5 h-5" />
                Get Directions
                <ExternalLink className="w-4 h-4" />
              </a>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="rounded-2xl overflow-hidden shadow-xl h-[400px]"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.8!2d150.8672!3d-33.9833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b12942e7f5f5555%3A0x5555555555555555!2s79%20Williamson%20Rd%2C%20Ingleburn%20NSW%202565%2C%20Australia!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Life Sanctuary Church Location"
              />
            </motion.div>
          </div>

          {/* What to Expect */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-20 bg-slate-50 rounded-3xl p-10 md:p-14"
          >
            <h2 className="font-heading text-2xl md:text-3xl text-slate-900 font-bold mb-6 text-center">
              What to Expect When You Visit
            </h2>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="w-14 h-14 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-heading font-bold text-[#D4AF37]">1</span>
                </div>
                <h3 className="font-heading text-lg text-slate-900 font-semibold mb-2">
                  Warm Welcome
                </h3>
                <p className="font-body text-slate-600 text-sm">
                  Our friendly team will greet you at the door and help you find your way.
                </p>
              </div>
              <div>
                <div className="w-14 h-14 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-heading font-bold text-[#D4AF37]">2</span>
                </div>
                <h3 className="font-heading text-lg text-slate-900 font-semibold mb-2">
                  Spirit-Filled Worship
                </h3>
                <p className="font-body text-slate-600 text-sm">
                  Experience heartfelt worship and the presence of God together.
                </p>
              </div>
              <div>
                <div className="w-14 h-14 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-heading font-bold text-[#D4AF37]">3</span>
                </div>
                <h3 className="font-heading text-lg text-slate-900 font-semibold mb-2">
                  Relevant Message
                </h3>
                <p className="font-body text-slate-600 text-sm">
                  Biblical teaching that connects to your everyday life.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
