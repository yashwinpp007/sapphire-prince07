import { motion } from 'framer-motion';
import { Heart, BookOpen, Star, Smile, Music, Palette } from 'lucide-react';

const KIDS_IMAGE = "https://images.unsplash.com/photo-1716666178928-a7db2d59881b?auto=format&fit=crop&w=2000&q=80";

export default function LSCKidsPage() {
  const features = [
    {
      icon: BookOpen,
      title: "Bible Teaching",
      description: "Age-appropriate lessons that bring God's Word to life for children."
    },
    {
      icon: Music,
      title: "Worship & Songs",
      description: "Fun, energetic worship that helps kids connect with God."
    },
    {
      icon: Palette,
      title: "Creative Activities",
      description: "Crafts, games, and activities that reinforce biblical truths."
    },
    {
      icon: Smile,
      title: "Safe Environment",
      description: "Carefully screened volunteers and secure check-in systems."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={KIDS_IMAGE}
            alt="LSC Kids"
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
            For Our Little Ones
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-gotham text-5xl md:text-7xl text-white uppercase tracking-wide"
          >
            LSC Kids
          </motion.h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-3xl md:text-4xl text-slate-900 font-bold mb-6">
              Where Kids Discover God's Love
            </h2>
            <p className="font-body text-slate-600 text-lg max-w-3xl mx-auto leading-relaxed">
              LSC Kids is a fun, safe, and exciting place where children learn about Jesus through 
              engaging lessons, worship, and activities. We believe that every child matters to God, 
              and we're passionate about helping them build a strong foundation of faith.
            </p>
          </motion.div>

          {/* Features */}
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex gap-6 p-6 bg-slate-50 rounded-2xl"
              >
                <div className="w-14 h-14 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-7 h-7 text-[#D4AF37]" />
                </div>
                <div>
                  <h3 className="font-heading text-xl text-slate-900 font-semibold mb-2">
                    {feature.title}
                  </h3>
                  <p className="font-body text-slate-600">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Age Groups */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-slate-900 rounded-3xl p-10 md:p-14"
          >
            <h2 className="font-heading text-2xl md:text-3xl text-white font-bold mb-8 text-center">
              Programs for Every Age
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-[#D4AF37]/20 flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-[#D4AF37]" />
                </div>
                <h3 className="font-heading text-xl text-white font-semibold mb-2">Nursery</h3>
                <p className="font-body text-white/70 text-sm">Ages 0-2</p>
                <p className="font-body text-white/60 text-sm mt-2">
                  Loving care in a safe environment
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-[#D4AF37]/20 flex items-center justify-center mx-auto mb-4">
                  <Star className="w-8 h-8 text-[#D4AF37]" />
                </div>
                <h3 className="font-heading text-xl text-white font-semibold mb-2">Preschool</h3>
                <p className="font-body text-white/70 text-sm">Ages 3-5</p>
                <p className="font-body text-white/60 text-sm mt-2">
                  Interactive Bible stories and play
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-[#D4AF37]/20 flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8 text-[#D4AF37]" />
                </div>
                <h3 className="font-heading text-xl text-white font-semibold mb-2">Elementary</h3>
                <p className="font-body text-white/70 text-sm">Ages 6-12</p>
                <p className="font-body text-white/60 text-sm mt-2">
                  Engaging lessons and worship
                </p>
              </div>
            </div>
          </motion.div>

          {/* When */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-16 text-center"
          >
            <h3 className="font-heading text-2xl text-slate-900 font-bold mb-4">
              Join Us Every Sunday
            </h3>
            <p className="font-body text-slate-600 mb-2">
              LSC Kids runs during our Sunday service at <strong>4:30 PM</strong>
            </p>
            <p className="font-body text-slate-500 text-sm">
              Children are checked in at the entrance and enjoy their own age-appropriate program
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
