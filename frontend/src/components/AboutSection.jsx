import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { beliefs } from '../data/ministries';

const COMMUNITY_IMAGE = "https://images.pexels.com/photos/4920841/pexels-photo-4920841.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      data-testid="about-section"
      ref={ref}
      className="relative py-24 md:py-32 bg-white overflow-hidden"
    >
      {/* Decorative elements - hidden on mobile to prevent overflow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl hidden md:block" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-slate-100 rounded-full blur-3xl hidden md:block" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="font-accent text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-4 block">
              Who We Are
            </span>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-slate-900 font-bold mb-6 leading-tight">
              A Place Called
              <span className="text-gold-gradient block">Sanctuary</span>
            </h2>
            <p className="font-body text-slate-600 text-lg leading-relaxed mb-8">
              Life Sanctuary Church is an Apostolic, Spirit-filled community committed to 
              transforming lives through the power of Jesus Christ. We believe in the full 
              gospel message as taught in Acts 2:38 — repentance, baptism in Jesus' name, 
              and the baptism of the Holy Ghost.
            </p>
            <p className="font-body text-slate-600 text-lg leading-relaxed mb-8">
              Whether you're seeking answers, looking for community, or wanting to deepen 
              your relationship with God, you'll find a welcoming home here. We're not 
              perfect, but we're passionate about pursuing His presence together.
            </p>

            {/* Beliefs Pills */}
            <div className="flex flex-wrap gap-3">
              {beliefs.map((belief, index) => (
                <motion.div
                  key={belief.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  className="bg-slate-50 border border-slate-200 px-4 py-2 rounded-full"
                >
                  <span className="font-body text-sm text-slate-700">{belief.title}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-[0_25px_50px_-12px_rgba(0,0,0,0.15)]">
              <img
                src={COMMUNITY_IMAGE}
                alt="Life Sanctuary Community"
                className="w-full h-[500px] object-cover"
              />
              {/* Overlay card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 flex items-center justify-center">
                    <span className="text-2xl">✝️</span>
                  </div>
                  <div>
                    <p className="font-heading text-slate-900 font-semibold text-lg">
                      Acts 2:38
                    </p>
                    <p className="font-body text-slate-500 text-sm">
                      Our Foundation of Faith
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating decoration - hidden on mobile to prevent overflow */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#D4AF37] rounded-full opacity-20 blur-xl hidden md:block" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-slate-900 rounded-full opacity-10 blur-xl hidden md:block" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
