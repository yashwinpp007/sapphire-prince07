import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const PASTOR_IMAGE = "https://customer-assets.emergentagent.com/job_sanctuary-experience/artifacts/1q40neg7_image.png";

export default function PastorsMessagePage() {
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
            A Word From Our Pastors
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-gotham text-5xl md:text-7xl text-white uppercase tracking-wide"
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
                  alt="Pastors Sainu and Shincy"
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
                Greetings from Pastors Sainu and Shincy!
              </h2>

              <div className="font-body text-slate-600 text-base leading-relaxed space-y-5">
                <p>
                  We are glad you have chosen to spend a few moments browsing our website and are 
                  discovering a little about our church family! We are privileged to be able to share 
                  a little about our church with you. You will find us to be a warm, loving and caring 
                  fellowship with growing families. At LSC, you will find lots of people just like yourself. 
                  Our congregation is made up of people from various backgrounds and walks of life.
                </p>

                <p>
                  Together, we are discovering the powerful difference that a relationship with Jesus can 
                  make as we meet head-on the challenges and joys of daily living. You will discover that 
                  LSC will offer you a safe place to grow in your spiritual journey, to find support in 
                  raising your family and offers a genuinely caring community.
                </p>

                <p>
                  LSC is driven by the vision that the Lord has instilled in our hearts about the Great 
                  Harvest commissioned by the Lord Jesus which has become our primary motive. To make this 
                  vision come true we are not only looking forward to a harvest in the nation that the Lord 
                  has planted us, but also yearning and working towards a global harvest through our ministry. 
                  With this vision in mind, we are moving forward with the intention of Impacting Nations not 
                  only here at home but also across the globe.
                </p>

                <p>
                  We are grateful to the Lord for all He has done in, through and for us these past years. 
                  We are hopeful that we as a church will continue to grow in the knowledge, grace and truth 
                  of Him more in the days ahead. We truly believe that God has even more in store for our 
                  church and His people. It is our sincere prayer that we would abide in His word and continue 
                  to bring forth much fruit.
                </p>

                <p>
                  We humbly invite you to come and have a taste of what God is doing in our lives! We are 
                  confident that you will feel loved and welcomed at LSC. While you are browsing our website, 
                  you will learn about our programs and get a glimpse of who we are. To fully understand us, 
                  come to a worship service or to a connect group and feel the up-close, in-person fellowship 
                  that comes when people share time together in God's presence. We'd love to meet you and know 
                  you. We trust that you will be exceedingly blessed.
                </p>

                <p className="text-slate-900 font-semibold italic">
                  In His Service,
                </p>
                <p className="text-slate-900 font-semibold">
                  Sainu & Shincy
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
