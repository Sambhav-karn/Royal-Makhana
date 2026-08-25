import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { useInView } from '@/hooks/useInView';

// Add video files to public/assets/videos and list them here.
const videos = [
  {
    src: '/assets/images/Production.mp4',
    poster: '/assets/images/Hero1.png',
    title: 'Production in Action',
    caption: 'From pond to pack, witness the meticulous process of our makhana production.',
  },
  {
    src: '/assets/images/Sorting2.mp4',
    poster: '/assets/images/sorting1.png',
    title: 'Carefully Processed',
    caption: 'Cleaning, sorting, and quality checks at every stage.',
  },
  {
    src: '/assets/images/Sorting1.mp4',
    poster: '/assets/images/Hero1.png',
    title: 'Carefully Processed',
    caption: 'Cleaning, sorting, and quality checks at every stage.',
  },
  {
    src: '/assets/images/SampleKerala.mp4',
    poster: '/assets/images/Hero2.png',
    title: 'Sample Packing to Kerala',
    caption: 'Our premium makhana being shipped to Kerala for quality testing and sampling.',
  },
  {
    src: '/assets/images/SampleMumbai.mp4',
    poster: '/assets/images/Hero2.png',
    title: 'Sample Packing to Mumbai',
    caption: 'Our premium makhana being shipped to Mumbai for quality testing and sampling.',
  },
  {
    src: '/assets/images/SampleMP.mp4',
    poster: '/assets/images/Hero2.png',
    title: 'Sample Packing to Madhya Pradesh',
    caption: 'Our premium makhana being shipped to Madhya Pradesh for quality testing and sampling.',
  },
];

export default function VideoGallery() {
  const { ref, inView } = useInView(0.05);

  return (
    <section ref={ref} className="relative section-pad overflow-hidden" style={{ background: 'linear-gradient(180deg,#0A0A0A 0%,#07241B 100%)' }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 25 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-3 text-xs uppercase tracking-widest2 text-royal-gold">Behind The Quality</p>
          <h2 className="font-display text-4xl text-royal-ivory md:text-5xl">
            Watch Our <span className="gold-text">Story</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-sans font-light text-royal-champagne/70">
            From natural ponds to carefully packed cartons, discover the journey behind every batch.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {videos.map((video, index) => (
            <motion.article
              key={video.src}
              className="group overflow-hidden rounded-2xl border border-royal-gold/25 bg-[#0d3022] shadow-xl"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: index * 0.1 }}
            >
              <div className="relative aspect-video overflow-hidden bg-black">
                <video
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  controls
                  controlsList="nodownload noplaybackrate"
                  disablePictureInPicture
                  onContextMenu={(event) => event.preventDefault()}
                  preload="metadata"
                  poster={video.poster}
                >
                  <source src={video.src} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                <div className="pointer-events-none absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-royal-gold text-royal-green-deep shadow-lg">
                  <Play size={17} fill="currentColor" />
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display text-2xl text-royal-ivory">{video.title}</h3>
                <p className="mt-2 text-sm leading-6 text-royal-champagne/70">{video.caption}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
