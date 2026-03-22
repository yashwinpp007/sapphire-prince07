import { motion } from 'framer-motion';
import { Heart, BookOpen, Cross, Sparkles } from 'lucide-react';

const HERO_IMAGE = "https://images.unsplash.com/photo-1551627430-c6f46b02c001?auto=format&fit=crop&w=2000&q=80";

export default function JesusPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={HERO_IMAGE}
            alt="Jesus"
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
            The Heart of Our Faith
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-gotham text-5xl md:text-7xl text-white uppercase tracking-wide"
          >
            Jesus
          </motion.h1>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-3xl md:text-5xl text-slate-900 font-bold mb-6">
              Who is Jesus?
            </h2>
            <p className="font-body text-slate-600 text-lg leading-relaxed">
              Jesus Christ is the Son of God, the Savior of the world, and the central figure of our faith. 
              He came to earth to show us the Father's love, to teach us how to live, and ultimately to 
              give His life so that we might have eternal life.
            </p>
          </motion.div>

          {/* Key Points */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-slate-50 rounded-2xl p-8"
            >
              <div className="w-14 h-14 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center mb-6">
                <Heart className="w-7 h-7 text-[#D4AF37]" />
              </div>
              <h3 className="font-heading text-xl text-slate-900 font-semibold mb-3">
                God's Love Made Visible
              </h3>
              <p className="font-body text-slate-600 leading-relaxed">
                "For God so loved the world that He gave His only begotten Son, that whoever believes 
                in Him should not perish but have everlasting life." — John 3:16
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-slate-50 rounded-2xl p-8"
            >
              <div className="w-14 h-14 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center mb-6">
                <Cross className="w-7 h-7 text-[#D4AF37]" />
              </div>
              <h3 className="font-heading text-xl text-slate-900 font-semibold mb-3">
                The Way to Salvation
              </h3>
              <p className="font-body text-slate-600 leading-relaxed">
                Jesus said, "I am the way, the truth, and the life. No one comes to the Father 
                except through Me." — John 14:6
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-slate-50 rounded-2xl p-8"
            >
              <div className="w-14 h-14 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center mb-6">
                <BookOpen className="w-7 h-7 text-[#D4AF37]" />
              </div>
              <h3 className="font-heading text-xl text-slate-900 font-semibold mb-3">
                Acts 2:38
              </h3>
              <p className="font-body text-slate-600 leading-relaxed">
                "Repent, and let every one of you be baptized in the name of Jesus Christ for the 
                remission of sins; and you shall receive the gift of the Holy Spirit."
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-slate-50 rounded-2xl p-8"
            >
              <div className="w-14 h-14 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center mb-6">
                <Sparkles className="w-7 h-7 text-[#D4AF37]" />
              </div>
              <h3 className="font-heading text-xl text-slate-900 font-semibold mb-3">
                New Life in Christ
              </h3>
              <p className="font-body text-slate-600 leading-relaxed">
                "Therefore, if anyone is in Christ, he is a new creation; old things have passed away; 
                behold, all things have become new." — 2 Corinthians 5:17
              </p>
            </motion.div>
          </div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center bg-slate-900 rounded-3xl p-10 md:p-14"
          >
            <h3 className="font-heading text-2xl md:text-3xl text-white font-bold mb-4">
              Want to Know Jesus?
            </h3>
            <p className="font-body text-white/70 mb-8 max-w-2xl mx-auto">
              We'd love to help you on your journey of faith. Whether you're just curious or ready 
              to make a commitment, we're here for you.
            </p>
            <a
              href="/#about"
              data-testid="jesus-learn-more-btn"
              className="inline-flex items-center gap-2 bg-[#D4AF37] hover:bg-[#E8C547] text-slate-900 font-semibold px-8 py-4 rounded-full transition-all hover:scale-105"
            >
              Learn More About Us
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
