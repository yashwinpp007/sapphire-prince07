import { motion } from 'framer-motion';
import { Users, MapPin, Calendar, Heart, MessageCircle } from 'lucide-react';

const CONNECT_IMAGE = "https://images.pexels.com/photos/5875391/pexels-photo-5875391.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";

export default function ConnectGroupsPage() {
  const benefits = [
    {
      icon: Users,
      title: "Authentic Community",
      description: "Build genuine friendships with people who share your faith journey."
    },
    {
      icon: MessageCircle,
      title: "Meaningful Discussion",
      description: "Engage in conversations that matter and grow together in understanding."
    },
    {
      icon: Heart,
      title: "Personal Support",
      description: "Find encouragement, prayer support, and care in times of need."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={CONNECT_IMAGE}
            alt="Connect Groups"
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
            Find Your Community
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-gotham text-5xl md:text-7xl text-white uppercase tracking-wide"
          >
            Connect Groups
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
              Life is Better Together
            </h2>
            <p className="font-body text-slate-600 text-lg max-w-3xl mx-auto leading-relaxed">
              Connect Groups are the heartbeat of our church. These small gatherings meet regularly 
              in homes and locations around Sydney to study the Bible, pray together, and build 
              lasting friendships. It's where we grow deeper in faith and closer to each other.
            </p>
          </motion.div>

          {/* Benefits */}
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-8 bg-slate-50 rounded-2xl"
              >
                <div className="w-16 h-16 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mx-auto mb-6">
                  <benefit.icon className="w-8 h-8 text-[#D4AF37]" />
                </div>
                <h3 className="font-heading text-xl text-slate-900 font-semibold mb-3">
                  {benefit.title}
                </h3>
                <p className="font-body text-slate-600">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* What Happens */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-slate-900 rounded-3xl p-10 md:p-14 text-center"
          >
            <h2 className="font-heading text-2xl md:text-3xl text-white font-bold mb-6">
              What Happens in a Connect Group?
            </h2>
            <div className="grid md:grid-cols-4 gap-6 text-center mt-10">
              {["Fellowship", "Bible Study", "Prayer", "Support"].map((item, index) => (
                <div key={item} className="text-white/80">
                  <div className="w-12 h-12 rounded-full bg-[#D4AF37]/20 flex items-center justify-center mx-auto mb-3">
                    <span className="text-xl font-heading font-bold text-[#D4AF37]">{index + 1}</span>
                  </div>
                  <p className="font-body font-medium">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Join CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-16 text-center"
          >
            <h3 className="font-heading text-2xl text-slate-900 font-bold mb-4">
              Ready to Join a Connect Group?
            </h3>
            <p className="font-body text-slate-600 mb-8 max-w-xl mx-auto">
              Contact us to find a group near you or learn more about starting one in your area.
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
