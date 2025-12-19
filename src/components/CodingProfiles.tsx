import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiGithub } from 'react-icons/fi';
import { SiLeetcode, SiHackerrank, SiCodepen } from 'react-icons/si';

const profilesData = [
  {
    name: 'GitHub',
    icon: FiGithub,
    link: 'https://github.com',
    stats: ' Repositories',
    color: '#00f0ff',
  },
  
];

export const CodingProfiles = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="profiles" className="relative py-20 md:py-32 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px]" />

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            Coding <span className="gradient-text">Profiles</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full" />
          <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
            Connect with me on various coding platforms
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {profilesData.map((profile, index) => (
            <motion.a
              key={index}
              href={profile.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 50, rotateY: 90 }}
              animate={isInView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              whileTap={{ scale: 0.95 }}
              className="glass p-8 rounded-2xl flex flex-col items-center justify-center gap-4 group hover:border-primary/50 border border-transparent transition-all"
              style={{ perspective: '1000px' }}
            >
              <div
                className="relative"
                style={{
                  filter: `drop-shadow(0 0 20px ${profile.color})`,
                }}
              >
                <profile.icon
                  className="text-6xl transition-transform group-hover:scale-110 group-hover:rotate-12"
                  style={{ color: profile.color }}
                />
                <motion.div
                  className="absolute inset-0 rounded-full blur-xl opacity-50 group-hover:opacity-100 transition-opacity"
                  style={{ backgroundColor: profile.color }}
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>

              <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">
                {profile.name}
              </h3>
              
              <p className="text-muted-foreground text-sm">{profile.stats}</p>

              <motion.div
                className="mt-2 text-primary font-semibold opacity-0 group-hover:opacity-100 transition-opacity"
                initial={{ y: 10 }}
                whileHover={{ y: 0 }}
              >
                Visit Profile →
              </motion.div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
