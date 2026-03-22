import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Play, ArrowRight, Filter, Youtube } from 'lucide-react';
import { sermons, sermonSeries } from '../data/sermons';

export default function SermonSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedSeries, setSelectedSeries] = useState("All Series");
  const [showAllSermons, setShowAllSermons] = useState(false);

  const filteredSermons = selectedSeries === "All Series" 
    ? sermons 
    : sermons.filter(s => s.series === selectedSeries);

  const displayedSermons = showAllSermons ? filteredSermons : filteredSermons.slice(0, 3);
  const latestSermon = sermons[0];

  return (
    <section
      id="sermons"
      data-testid="sermons-section"
      ref={ref}
      className="relative py-24 md:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="font-accent text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-4 block">
            Watch & Listen
          </span>
          <h2 className="font-heading text-4xl md:text-5xl text-slate-900 font-bold mb-4">
            Sermon Hub
          </h2>
          <p className="font-body text-slate-600 text-lg max-w-2xl mx-auto">
            Catch up on messages, dive deeper into scripture, and be encouraged in your faith journey.
          </p>
        </motion.div>

        {/* Featured Latest Sermon */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-16"
        >
          <div className="relative rounded-3xl overflow-hidden bg-slate-900 group">
            <div className="grid lg:grid-cols-2">
              {/* Video Thumbnail */}
              <div className="relative h-64 lg:h-[400px]">
                <img
                  src={latestSermon.thumbnail}
                  alt={latestSermon.title}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-slate-900/90 hidden lg:block" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent lg:hidden" />
                
                {/* Play Button */}
                <a
                  href={latestSermon.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="featured-sermon-play-btn"
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="w-20 h-20 rounded-full bg-[#D4AF37] flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-2xl">
                    <Play className="w-8 h-8 text-slate-900 ml-1" fill="#1A202C" />
                  </div>
                </a>
              </div>

              {/* Content */}
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <span className="text-[#D4AF37] text-xs tracking-wider uppercase font-semibold mb-2">
                  Latest Message
                </span>
                <h3 className="font-heading text-3xl lg:text-4xl text-white font-bold mb-4">
                  {latestSermon.title}
                </h3>
                <div className="flex items-center gap-4 text-white/60 text-sm mb-4">
                  <span>{latestSermon.speaker}</span>
                  <span>•</span>
                  <span>{latestSermon.date}</span>
                  <span>•</span>
                  <span>{latestSermon.duration}</span>
                </div>
                <p className="font-body text-white/80 mb-6 leading-relaxed">
                  {latestSermon.description}
                </p>
                <div className="flex flex-wrap gap-3">
                  <span className="px-4 py-1.5 rounded-full bg-white/10 text-white/90 text-sm">
                    {latestSermon.series}
                  </span>
                </div>
                <a
                  href={latestSermon.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="featured-sermon-watch-btn"
                  className="mt-8 inline-flex items-center gap-3 text-[#D4AF37] hover:text-[#E8C547] font-semibold transition-colors"
                >
                  <Youtube className="w-5 h-5" />
                  Watch on YouTube
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex items-center gap-4 mb-10 overflow-x-auto pb-2"
        >
          <Filter className="w-5 h-5 text-slate-400 flex-shrink-0" />
          <div className="flex gap-2">
            {sermonSeries.map((series) => (
              <button
                key={series}
                onClick={() => setSelectedSeries(series)}
                data-testid={`filter-${series.toLowerCase().replace(/\s+/g, '-')}`}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                  selectedSeries === series
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {series}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Sermon Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedSermons.map((sermon, index) => (
            <motion.a
              key={sermon.id}
              href={sermon.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              data-testid={`sermon-card-${sermon.id}`}
              className="group cursor-pointer"
            >
              {/* Thumbnail */}
              <div className="relative rounded-xl overflow-hidden mb-4">
                <img
                  src={sermon.thumbnail}
                  alt={sermon.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-[#D4AF37] flex items-center justify-center">
                    <Play className="w-6 h-6 text-slate-900 ml-1" fill="#1A202C" />
                  </div>
                </div>
                <div className="absolute bottom-3 right-3 px-2 py-1 rounded bg-black/70 text-white text-xs">
                  {sermon.duration}
                </div>
              </div>

              {/* Content */}
              <div>
                <span className="text-[#D4AF37] text-xs tracking-wider uppercase font-semibold">
                  {sermon.series}
                </span>
                <h3 className="font-heading text-xl text-slate-900 font-semibold mt-1 mb-2 group-hover:text-[#D4AF37] transition-colors">
                  {sermon.title}
                </h3>
                <p className="font-body text-slate-500 text-sm">
                  {sermon.speaker} • {sermon.date}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Show More / Visit YouTube */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-12"
        >
          {!showAllSermons && filteredSermons.length > 3 && (
            <button
              onClick={() => setShowAllSermons(true)}
              data-testid="show-more-sermons-btn"
              className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-6 py-3 rounded-full transition-all mr-4"
            >
              Show More Sermons
            </button>
          )}
          <a
            href="https://www.youtube.com/@LifeSanctuaryChurch"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="visit-youtube-btn"
            className="inline-flex items-center gap-2 border-2 border-slate-900 hover:bg-slate-900 hover:text-white text-slate-900 font-semibold px-6 py-3 rounded-full transition-all"
          >
            <Youtube className="w-5 h-5" />
            Visit Our YouTube Channel
          </a>
        </motion.div>
      </div>
    </section>
  );
}
