import { motion } from 'framer-motion';
import { Users, Heart, Star } from 'lucide-react';

const SENIOR_PASTORS_IMAGE = "https://customer-assets.emergentagent.com/job_sanctuary-experience/artifacts/1q40neg7_image.png";
const PASTORAL_TEAM_IMAGE = "https://customer-assets.emergentagent.com/job_sanctuary-experience/artifacts/ekso28vw_image.png";

export default function LeadershipPage() {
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
            className="font-gotham text-5xl md:text-7xl text-white uppercase tracking-wide"
          >
            Leadership
          </motion.h1>
        </div>
      </section>

      {/* Senior Pastors Section */}
      <section className="py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <span className="font-accent text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-4 block">
              Senior Pastors
            </span>
            <h2 className="font-heading text-3xl md:text-4xl text-slate-900 font-bold">
              Sainu & Shincy Pulickal
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-xl">
                <img
                  src={SENIOR_PASTORS_IMAGE}
                  alt="Pastors Sainu and Shincy Pulickal"
                  className="w-full h-auto"
                />
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="font-body text-slate-600 text-base leading-relaxed space-y-5">
                <p>
                  Sainu and Shincy Pulickal serve as the Senior Pastors of Life Sanctuary Church. 
                  Ps Sainu is a good teacher and preacher of the Word of God. He is blessed with 
                  the gift to reach out to people, befriend them and lead them to Jesus Christ.
                </p>
                <p>
                  He completed his Bachelor of Divinity from the University of Serampore. Serving 
                  as a Bible college teacher and preacher for many years, he was also involved in 
                  youth ministry mainly among college students as part of the Inter Collegiate 
                  Prayer Fellowship (ICPF) in India. He is also a trained counselor, with a 
                  Diploma in Counselling.
                </p>
                <p>
                  Shincy, who is also a credentialed minister, is actively involved in the church 
                  ministry along with her husband. She is in charge of the Kids ministry and has 
                  successfully compiled a twelve-book collection for Sanctuary Kids.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Pastoral Team Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-slate-50 rounded-3xl p-8 md:p-12"
          >
            <div className="text-center mb-10">
              <span className="font-accent text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-4 block">
                Pastoral Team
              </span>
              <h2 className="font-heading text-2xl md:text-3xl text-slate-900 font-bold mb-6">
                Leading Together in Unity
              </h2>
              <p className="font-body text-slate-600 text-base leading-relaxed max-w-3xl mx-auto">
                At LSC, we have a dedicated Pastoral Team who work together to shape the vision 
                and direction of the church in unity and love. The team is involved in making 
                important decisions, counselling and catering to the spiritual needs of our 
                Church family.
              </p>
            </div>

            {/* Team Image */}
            <div className="max-w-2xl mx-auto mb-8">
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <img
                  src={PASTORAL_TEAM_IMAGE}
                  alt="Life Sanctuary Church Pastoral Team"
                  className="w-full h-auto"
                />
              </div>
            </div>

            {/* Team Members */}
            <div className="text-center">
              <p className="font-body text-slate-700 text-lg">
                Currently, the team comprises of six people:
              </p>
              <p className="font-heading text-slate-900 text-xl font-semibold mt-3">
                Sainu & Shincy Pulickal, Joseph & Susan Philip, Abison & Smitha Abraham
              </p>
            </div>
          </motion.div>

          {/* Values */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-20"
          >
            <h2 className="font-heading text-2xl md:text-3xl text-slate-900 font-bold mb-10 text-center">
              Our Leadership Values
            </h2>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="p-6">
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
              <div className="p-6">
                <div className="w-14 h-14 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mx-auto mb-4">
                  <Users className="w-7 h-7 text-[#D4AF37]" />
                </div>
                <h3 className="font-heading text-lg text-slate-900 font-semibold mb-2">
                  Unity & Love
                </h3>
                <p className="font-body text-slate-600 text-sm">
                  Working together in harmony for God's kingdom.
                </p>
              </div>
              <div className="p-6">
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
