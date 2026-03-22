import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ministries } from '../data/ministries';
import { Users, Heart, HandHeart, Music, Baby, Globe, ArrowRight } from 'lucide-react';

const iconMap = {
  Users: Users,
  Heart: Heart,
  HandHeart: HandHeart,
  Music: Music,
  Baby: Baby,
  Globe: Globe
};

export default function MinistriesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="ministries"
      data-testid="ministries-section"
      ref={ref}
      className="relative py-24 md:py-32 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="font-accent text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-4 block">
            Get Plugged In
          </span>
          <h2 className="font-heading text-4xl md:text-5xl text-slate-900 font-bold mb-4">
            Our Ministries
          </h2>
          <p className="font-body text-slate-600 text-lg max-w-2xl mx-auto">
            Find your place in our church family. We have something for everyone — 
            from youth to seniors, worship to outreach.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ministries.map((ministry, index) => {
            const IconComponent = iconMap[ministry.icon] || Users;
            
            return (
              <motion.div
                key={ministry.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                data-testid={`ministry-card-${ministry.id}`}
                className={`group relative overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer ${
                  index === 0 ? 'md:col-span-2 lg:col-span-1 lg:row-span-2' : ''
                }`}
              >
                {/* Image */}
                <div className={`relative overflow-hidden ${index === 0 ? 'h-64 lg:h-full' : 'h-48'}`}>
                  <img
                    src={ministry.image}
                    alt={ministry.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 backdrop-blur-sm flex items-center justify-center">
                          <IconComponent className="w-5 h-5 text-[#D4AF37]" />
                        </div>
                        <h3 className="font-heading text-xl text-white font-semibold">
                          {ministry.name}
                        </h3>
                      </div>
                      <p className="font-body text-white/80 text-sm leading-relaxed line-clamp-2">
                        {ministry.description}
                      </p>
                      <p className="font-body text-[#D4AF37] text-xs mt-2 tracking-wide">
                        {ministry.schedule}
                      </p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <ArrowRight className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
