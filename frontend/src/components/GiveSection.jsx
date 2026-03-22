import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { CreditCard, Smartphone, Heart, ArrowRight, DollarSign } from 'lucide-react';

export default function GiveSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const givingWays = [
    {
      icon: Smartphone,
      title: "Give Online",
      description: "Quick and secure online giving through our platform.",
      action: "Give Now"
    },
    {
      icon: CreditCard,
      title: "Text to Give",
      description: "Text 'GIVE' to our church number to contribute.",
      action: "Learn How"
    },
    {
      icon: DollarSign,
      title: "In Person",
      description: "Give during our Sunday services.",
      action: "Service Times"
    }
  ];

  return (
    <section
      id="give"
      data-testid="give-section"
      ref={ref}
      className="relative py-24 md:py-32 bg-slate-900 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#D4AF37] rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#D4AF37] rounded-full blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="font-accent text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-4 block">
              Generosity
            </span>
            <h2 className="font-heading text-4xl md:text-5xl text-white font-bold mb-6 leading-tight">
              Give & Make
              <span className="text-gold-gradient block">An Impact</span>
            </h2>
            <p className="font-body text-white/70 text-lg leading-relaxed mb-8">
              "Honor the Lord with your possessions, and with the firstfruits of all 
              your increase; so your barns will be filled with plenty."
            </p>
            <p className="font-body text-[#D4AF37] text-sm italic mb-8">
              — Proverbs 3:9-10
            </p>

            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <h4 className="font-heading text-white text-lg font-semibold mb-4 flex items-center gap-3">
                <Heart className="w-5 h-5 text-[#D4AF37]" />
                Your Giving Makes a Difference
              </h4>
              <ul className="space-y-3 font-body text-white/70">
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
                  Supporting local missions and outreach
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
                  Youth and children's ministry programs
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
                  Community care and benevolence
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
                  Worship and facility resources
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Giving Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-4"
          >
            {givingWays.map((way, index) => (
              <motion.div
                key={way.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                data-testid={`give-card-${index + 1}`}
                className="group bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer hover:-translate-y-1"
              >
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-xl bg-slate-100 flex items-center justify-center group-hover:bg-[#D4AF37]/10 transition-colors">
                    <way.icon className="w-6 h-6 text-slate-700 group-hover:text-[#D4AF37] transition-colors" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-heading text-slate-900 text-lg font-semibold">
                      {way.title}
                    </h4>
                    <p className="font-body text-slate-500 text-sm">
                      {way.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-[#D4AF37] font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                    {way.action}
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Main Give CTA */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              data-testid="main-give-btn"
              className="w-full mt-6 bg-[#D4AF37] hover:bg-[#E8C547] text-slate-900 font-semibold px-8 py-5 rounded-full transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-3 text-lg"
            >
              <Heart className="w-5 h-5" fill="currentColor" />
              Give Now
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
