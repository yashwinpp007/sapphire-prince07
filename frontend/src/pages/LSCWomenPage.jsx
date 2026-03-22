import { motion } from 'framer-motion';
import { Heart, Users, Coffee, BookOpen, Sparkles } from 'lucide-react';

const WOMEN_IMAGE = "https://images.pexels.com/photos/4920841/pexels-photo-4920841.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";

export default function LSCWomenPage() {
  const offerings = [
    {
      icon: Coffee,
      title: "Fellowship Events",
      description: "Regular gatherings where women can connect, share, and build friendships."
    },
    {
      icon: BookOpen,
      title: "Bible Studies",
      description: "In-depth study of God's Word relevant to women's lives and roles."
    },
    {
      icon: Heart,
      title: "Support & Prayer",
      description: "A caring community that supports each other through life's seasons."
    },
    {
      icon: Sparkles,
      title: "Special Events",
      description: "Conferences, retreats, and special occasions throughout the year."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={WOMEN_IMAGE}
            alt="LSC Women"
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
            Women of Faith
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-gotham text-5xl md:text-7xl text-white uppercase tracking-wide"
          >
            LSC Women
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
              Empowered Women, Empowering Others
            </h2>
            <p className="font-body text-slate-600 text-lg max-w-3xl mx-auto leading-relaxed">
              LSC Women is a vibrant community of women who are passionate about growing in their 
              faith, building meaningful relationships, and making a difference. We believe that 
              when women come together to encourage one another, incredible things happen.
            </p>
          </motion.div>

          {/* Offerings */}
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            {offerings.map((offering, index) => (
              <motion.div
                key={offering.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex gap-6 p-8 bg-slate-50 rounded-2xl"
              >
                <div className="w-14 h-14 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center flex-shrink-0">
                  <offering.icon className="w-7 h-7 text-[#D4AF37]" />
                </div>
                <div>
                  <h3 className="font-heading text-xl text-slate-900 font-semibold mb-2">
                    {offering.title}
                  </h3>
                  <p className="font-body text-slate-600">
                    {offering.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Quote Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-slate-900 rounded-3xl p-10 md:p-14 text-center"
          >
            <div className="w-16 h-16 rounded-full bg-[#D4AF37]/20 flex items-center justify-center mx-auto mb-6">
              <Users className="w-8 h-8 text-[#D4AF37]" />
            </div>
            <blockquote className="font-heading text-2xl md:text-3xl text-white font-medium italic mb-6">
              "She is clothed with strength and dignity, and she laughs without fear of the future."
            </blockquote>
            <p className="font-body text-[#D4AF37]">— Proverbs 31:25</p>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-16 text-center"
          >
            <h3 className="font-heading text-2xl text-slate-900 font-bold mb-4">
              Join Our Community
            </h3>
            <p className="font-body text-slate-600 mb-8 max-w-xl mx-auto">
              Whether you're looking for friendship, spiritual growth, or a place to serve, 
              LSC Women welcomes you with open arms.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#D4AF37] hover:bg-[#E8C547] text-slate-900 font-semibold px-8 py-4 rounded-full transition-all hover:scale-105"
            >
              Get Involved
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
