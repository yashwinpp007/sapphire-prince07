import { motion } from 'framer-motion';
import { Target, Eye, Compass } from 'lucide-react';

const VISION_IMAGE = "https://images.unsplash.com/photo-1713685015343-96ae382b0091?auto=format&fit=crop&w=2000&q=80";

export default function VisionPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={VISION_IMAGE}
            alt="Our Vision"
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
            Where We're Headed
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-gotham text-5xl md:text-7xl text-white uppercase tracking-wide"
          >
            Our Vision
          </motion.h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          {/* Vision Statement */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <div className="w-20 h-20 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mx-auto mb-8">
              <Eye className="w-10 h-10 text-[#D4AF37]" />
            </div>
            <h2 className="font-heading text-3xl md:text-5xl text-slate-900 font-bold mb-6">
              Love. Serve. Connect.
            </h2>
            <p className="font-body text-slate-600 text-xl leading-relaxed max-w-3xl mx-auto">
              Our vision is to be a sanctuary where people from all walks of life can experience 
              the transforming power of Jesus Christ, find genuine community, and be equipped to 
              make a difference in their world.
            </p>
          </motion.div>

          {/* Three Pillars */}
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <div className="w-16 h-16 rounded-full bg-slate-900 flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-heading font-bold text-[#D4AF37]">L</span>
              </div>
              <h3 className="font-heading text-2xl text-slate-900 font-bold mb-4">Love</h3>
              <p className="font-body text-slate-600 leading-relaxed">
                We exist to love God wholeheartedly and to extend His unconditional love to everyone 
                we encounter. Love is the foundation of everything we do.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 rounded-full bg-slate-900 flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-heading font-bold text-[#D4AF37]">S</span>
              </div>
              <h3 className="font-heading text-2xl text-slate-900 font-bold mb-4">Serve</h3>
              <p className="font-body text-slate-600 leading-relaxed">
                Following Jesus' example, we are called to serve others selflessly. We believe that 
                true greatness is found in serving those around us.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="w-16 h-16 rounded-full bg-slate-900 flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-heading font-bold text-[#D4AF37]">C</span>
              </div>
              <h3 className="font-heading text-2xl text-slate-900 font-bold mb-4">Connect</h3>
              <p className="font-body text-slate-600 leading-relaxed">
                We believe in the power of authentic relationships. We connect people to God, to 
                each other, and to their purpose in life.
              </p>
            </motion.div>
          </div>

          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-slate-900 rounded-3xl p-10 md:p-14 text-center"
          >
            <div className="w-16 h-16 rounded-full bg-[#D4AF37]/20 flex items-center justify-center mx-auto mb-6">
              <Target className="w-8 h-8 text-[#D4AF37]" />
            </div>
            <h3 className="font-heading text-2xl md:text-3xl text-white font-bold mb-4">
              Our Mission
            </h3>
            <p className="font-body text-white/80 text-lg leading-relaxed max-w-2xl mx-auto">
              To reach the lost, teach the found, and release the equipped — building a community 
              of believers who are passionate about Jesus and committed to making disciples.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
