import { motion } from 'framer-motion';
import { Users, Flame, Music, MessageCircle, Calendar, Heart } from 'lucide-react';

const YOUTH_IMAGE = "https://images.pexels.com/photos/4835468/pexels-photo-4835468.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";

export default function SanctuaryYouthPage() {
  const features = [
    {
      icon: Flame,
      title: "Spirit-Filled Worship",
      description: "Experience God's presence through powerful, contemporary worship."
    },
    {
      icon: MessageCircle,
      title: "Real Conversations",
      description: "Discussions about faith that connect to real life and real issues."
    },
    {
      icon: Users,
      title: "Genuine Friendships",
      description: "Build lifelong friendships with others who share your faith."
    },
    {
      icon: Heart,
      title: "Making a Difference",
      description: "Opportunities to serve and impact our community."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={YOUTH_IMAGE}
            alt="Sanctuary Youth"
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
            For The Next Generation
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-gotham text-5xl md:text-7xl text-white uppercase tracking-wide"
          >
            Sanctuary Youth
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
              Empowering Young People to Live Boldly for Christ
            </h2>
            <p className="font-body text-slate-600 text-lg max-w-3xl mx-auto leading-relaxed">
              Sanctuary Youth is a place where teenagers and young adults can encounter God, 
              build authentic friendships, and discover their purpose. We believe the young 
              people of today are the leaders of tomorrow, and we're committed to equipping 
              them to make an impact in their world.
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
                className="flex gap-6 p-8 bg-slate-50 rounded-2xl"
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

          {/* Meeting Times */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-slate-900 rounded-3xl p-10 md:p-14"
          >
            <h2 className="font-heading text-2xl md:text-3xl text-white font-bold mb-8 text-center">
              When We Meet
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="text-center p-6 bg-white/5 rounded-2xl">
                <div className="w-14 h-14 rounded-full bg-[#D4AF37]/20 flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-7 h-7 text-[#D4AF37]" />
                </div>
                <h3 className="font-heading text-xl text-white font-semibold mb-2">
                  Youth Meeting
                </h3>
                <p className="font-body text-white/70">
                  1st Saturday of Every Month
                </p>
                <p className="font-body text-white/50 text-sm mt-2">
                  Worship, message, games & hangout
                </p>
              </div>
              <div className="text-center p-6 bg-white/5 rounded-2xl">
                <div className="w-14 h-14 rounded-full bg-[#D4AF37]/20 flex items-center justify-center mx-auto mb-4">
                  <Music className="w-7 h-7 text-[#D4AF37]" />
                </div>
                <h3 className="font-heading text-xl text-white font-semibold mb-2">
                  Sunday Service
                </h3>
                <p className="font-body text-white/70">
                  Sundays at 4:30 PM
                </p>
                <p className="font-body text-white/50 text-sm mt-2">
                  Join us for main service worship
                </p>
              </div>
            </div>
          </motion.div>

          {/* Who It's For */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-16 text-center"
          >
            <h3 className="font-heading text-2xl text-slate-900 font-bold mb-4">
              Ages 13-25
            </h3>
            <p className="font-body text-slate-600 mb-8 max-w-xl mx-auto">
              Whether you're in high school, uni, or starting your career, there's a place 
              for you at Sanctuary Youth. Come as you are!
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#D4AF37] hover:bg-[#E8C547] text-slate-900 font-semibold px-8 py-4 rounded-full transition-all hover:scale-105"
            >
              Get Connected
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
