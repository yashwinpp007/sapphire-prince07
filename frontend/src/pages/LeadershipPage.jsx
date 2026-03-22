import { motion } from 'framer-motion';
import { Users, Heart, Star } from 'lucide-react';

const PASTOR_IMAGE = "https://customer-assets.emergentagent.com/job_sanctuary-experience/artifacts/1q40neg7_image.png";

export default function LeadershipPage() {
  const leaders = [
    {
      name: "Pastor & First Lady",
      role: "Senior Pastors",
      image: PASTOR_IMAGE,
      description: "Leading Life Sanctuary Church with a heart for God and a passion for people. Together, they shepherd our congregation with love, wisdom, and dedication to the Apostolic faith."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[350px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="relative z-10 text-center px-6">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-accent text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-4 block"
          >
            Meet Our Team
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-heading text-5xl md:text-7xl text-white font-bold"
          >
            Leadership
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
            <h2 className="font-heading text-3xl md:text-4xl text-slate-900 font-bold mb-4">
              Our Pastoral Team
            </h2>
            <p className="font-body text-slate-600 text-lg max-w-2xl mx-auto">
              Dedicated servants of God committed to leading our church family with integrity, 
              love, and a passion for the gospel.
            </p>
          </motion.div>

          {/* Leadership Cards */}
          <div className="grid md:grid-cols-1 gap-12 max-w-2xl mx-auto">
            {leaders.map((leader, index) => (
              <motion.div
                key={leader.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="relative w-64 h-64 mx-auto mb-6 rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <h3 className="font-heading text-2xl text-slate-900 font-bold mb-1">
                  {leader.name}
                </h3>
                <p className="font-accent text-[#D4AF37] text-sm tracking-wide mb-4">
                  {leader.role}
                </p>
                <p className="font-body text-slate-600 leading-relaxed max-w-lg mx-auto">
                  {leader.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Values */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-20 bg-slate-50 rounded-3xl p-10 md:p-14"
          >
            <h2 className="font-heading text-2xl md:text-3xl text-slate-900 font-bold mb-10 text-center">
              Our Leadership Values
            </h2>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="w-14 h-14 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-7 h-7 text-[#D4AF37]" />
                </div>
                <h3 className="font-heading text-lg text-slate-900 font-semibold mb-2">
                  Servant Leadership
                </h3>
                <p className="font-body text-slate-600 text-sm">
                  Following Jesus' example of humble service to others.
                </p>
              </div>
              <div>
                <div className="w-14 h-14 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mx-auto mb-4">
                  <Users className="w-7 h-7 text-[#D4AF37]" />
                </div>
                <h3 className="font-heading text-lg text-slate-900 font-semibold mb-2">
                  Community Focus
                </h3>
                <p className="font-body text-slate-600 text-sm">
                  Building genuine relationships and caring for every person.
                </p>
              </div>
              <div>
                <div className="w-14 h-14 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mx-auto mb-4">
                  <Star className="w-7 h-7 text-[#D4AF37]" />
                </div>
                <h3 className="font-heading text-lg text-slate-900 font-semibold mb-2">
                  Biblical Integrity
                </h3>
                <p className="font-body text-slate-600 text-sm">
                  Standing firm on the truth of God's Word.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
