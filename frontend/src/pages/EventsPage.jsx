import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Users } from 'lucide-react';

const EVENTS_IMAGE = "https://images.unsplash.com/photo-1551627430-c6f46b02c001?auto=format&fit=crop&w=2000&q=80";

export default function EventsPage() {
  const upcomingEvents = [
    {
      title: "Sunday Service",
      date: "Every Sunday",
      time: "4:30 PM",
      location: "Life Sanctuary Church",
      description: "Join us for worship, the Word, and fellowship every Sunday.",
      recurring: true
    },
    {
      title: "Intercessory Prayers",
      date: "Every Wednesday",
      time: "7:30 PM - 9:00 PM",
      location: "Life Sanctuary Church",
      description: "Come together for corporate prayer and seeking God's presence.",
      recurring: true
    },
    {
      title: "Youth Meeting",
      date: "1st Saturday of Every Month",
      time: "Check Schedule",
      location: "Life Sanctuary Church",
      description: "A time for young people to connect, worship, and grow in faith.",
      recurring: true
    },
    {
      title: "Connect Groups",
      date: "Various Days",
      time: "Check Schedule",
      location: "Various Locations",
      description: "Small group gatherings for deeper connection and Bible study.",
      recurring: true
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[350px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={EVENTS_IMAGE}
            alt="Events"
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
            What's Happening
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-gotham text-5xl md:text-7xl text-white uppercase tracking-wide"
          >
            Events
          </motion.h1>
        </div>
      </section>

      {/* Events List */}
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
              Upcoming Events & Services
            </h2>
            <p className="font-body text-slate-600 text-lg">
              There's always something happening at Life Sanctuary. Come and be part of our community!
            </p>
          </motion.div>

          <div className="space-y-6">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 hover:shadow-lg transition-shadow"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      {event.recurring && (
                        <span className="px-3 py-1 bg-[#D4AF37]/10 text-[#D4AF37] text-xs font-semibold rounded-full">
                          Recurring
                        </span>
                      )}
                    </div>
                    <h3 className="font-heading text-xl md:text-2xl text-slate-900 font-bold mb-2">
                      {event.title}
                    </h3>
                    <p className="font-body text-slate-600 mb-4">
                      {event.description}
                    </p>
                    <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-[#D4AF37]" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-[#D4AF37]" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#D4AF37]" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-16 text-center bg-slate-50 rounded-3xl p-10"
          >
            <Users className="w-12 h-12 text-[#D4AF37] mx-auto mb-4" />
            <h3 className="font-heading text-2xl text-slate-900 font-bold mb-4">
              Want to Stay Updated?
            </h3>
            <p className="font-body text-slate-600 mb-6 max-w-xl mx-auto">
              Follow us on social media or subscribe to our newsletter to never miss an event.
            </p>
            <a
              href="/#footer"
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold px-8 py-4 rounded-full transition-all"
            >
              Subscribe to Updates
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
