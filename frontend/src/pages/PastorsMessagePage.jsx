import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const PASTOR_IMAGE = "https://images.pexels.com/photos/5875391/pexels-photo-5875391.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";

export default function PastorsMessagePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[350px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-slate-900" />
        <div className="relative z-10 text-center px-6">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-accent text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-4 block"
          >
            A Word From Our Pastor
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-heading text-5xl md:text-7xl text-white font-bold"
          >
            Pastor's Message
          </motion.h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid md:grid-cols-5 gap-12 items-start"
          >
            {/* Image */}
            <div className="md:col-span-2">
              <div className="relative rounded-2xl overflow-hidden shadow-xl">
                <img
                  src={PASTOR_IMAGE}
                  alt="Pastor"
                  className="w-full h-auto"
                />
              </div>
            </div>

            {/* Message */}
            <div className="md:col-span-3">
              <div className="w-14 h-14 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center mb-6">
                <Quote className="w-7 h-7 text-[#D4AF37]" />
              </div>
              
              <h2 className="font-heading text-2xl md:text-3xl text-slate-900 font-bold mb-6">
                Welcome to Life Sanctuary
              </h2>

              <div className="font-body text-slate-600 text-lg leading-relaxed space-y-6">
                <p>
                  Welcome to Life Sanctuary Church! We're so glad you're here. Whether you're 
                  exploring faith for the first time, returning after time away, or looking for 
                  a new church home, we want you to know that you belong here.
                </p>

                <p>
                  At Life Sanctuary, we believe that everyone has a story, and God wants to be 
                  part of yours. Our church is a place where real people find real hope through 
                  a real relationship with Jesus Christ. We're not perfect, but we're passionate 
                  about pursuing God together.
                </p>

                <p>
                  Our foundation is built on the timeless truth of God's Word, particularly the 
                  message of Acts 2:38 — repentance, baptism in Jesus' name, and the gift of the 
                  Holy Ghost. This isn't just our doctrine; it's our experience, and we'd love 
                  for you to experience it too.
                </p>

                <p>
                  I invite you to join us this Sunday. Come as you are. You'll find a warm 
                  welcome, authentic worship, and a community that genuinely cares about you. 
                  We believe your best days are ahead, and we'd be honored to walk alongside 
                  you on your journey.
                </p>

                <p className="text-slate-900 font-semibold">
                  See you soon!
                </p>
              </div>

              <div className="mt-8 pt-8 border-t border-slate-200">
                <p className="font-heading text-xl text-slate-900 font-semibold">
                  Pastor
                </p>
                <p className="font-body text-slate-500">
                  Life Sanctuary Church
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
