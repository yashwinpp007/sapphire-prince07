import { motion } from 'framer-motion';
import { Heart, Users, BookOpen, Globe } from 'lucide-react';

const COMMUNITY_IMAGE = "https://images.pexels.com/photos/4920841/pexels-photo-4920841.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";

export default function AboutPage() {
  const beliefs = [
    {
      title: "One God",
      description: "We believe in one God who has revealed Himself as Father in creation, Son in redemption, and Holy Ghost in regeneration. (Deuteronomy 6:4, Colossians 2:9)"
    },
    {
      title: "Baptism in Jesus' Name",
      description: "We believe in water baptism by immersion in the name of the Lord Jesus Christ for the remission of sins. (Acts 2:38, Acts 19:5)"
    },
    {
      title: "The Holy Ghost",
      description: "We believe in the baptism of the Holy Ghost with the initial sign of speaking in other tongues as the Spirit gives utterance. (Acts 2:4, Acts 10:46)"
    },
    {
      title: "Holiness",
      description: "We believe in living a life of holiness and separation from the world unto God, both inwardly and outwardly."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={COMMUNITY_IMAGE}
            alt="About Life Sanctuary"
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
            Get to Know Us
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-gotham text-5xl md:text-7xl text-white uppercase tracking-wide"
          >
            About Us
          </motion.h1>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-3xl md:text-5xl text-slate-900 font-bold mb-6">
              Who We Are
            </h2>
            <p className="font-body text-slate-600 text-lg leading-relaxed max-w-3xl mx-auto">
              Life Sanctuary Church is an Apostolic, Spirit-filled community in Sydney, Australia. 
              We are committed to transforming lives through the power of Jesus Christ. Our church 
              is built on the foundation of Acts 2:38 and the Apostolic doctrine, believing in the 
              full gospel message of repentance, baptism in Jesus' name, and the baptism of the Holy Ghost.
            </p>
          </motion.div>

          {/* Values */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {[
              { icon: Heart, title: "Love", desc: "Unconditional love for God and people" },
              { icon: Users, title: "Community", desc: "Building genuine relationships" },
              { icon: BookOpen, title: "Truth", desc: "Standing on God's Word" },
              { icon: Globe, title: "Mission", desc: "Reaching our city and beyond" }
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-6"
              >
                <div className="w-16 h-16 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-[#D4AF37]" />
                </div>
                <h3 className="font-heading text-xl text-slate-900 font-semibold mb-2">{value.title}</h3>
                <p className="font-body text-slate-500 text-sm">{value.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* What We Believe */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-heading text-3xl md:text-4xl text-slate-900 font-bold mb-10 text-center">
              What We Believe
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {beliefs.map((belief, index) => (
                <motion.div
                  key={belief.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-slate-50 rounded-2xl p-8"
                >
                  <h3 className="font-heading text-xl text-slate-900 font-semibold mb-3">
                    {belief.title}
                  </h3>
                  <p className="font-body text-slate-600 leading-relaxed">
                    {belief.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
