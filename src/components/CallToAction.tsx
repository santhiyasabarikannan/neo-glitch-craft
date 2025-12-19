import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiDownload, FiBriefcase, FiEye } from 'react-icons/fi';

export const CallToAction = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20"
          animate={{
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          style={{ backgroundSize: '200% 200%' }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="glass p-12 md:p-16 rounded-3xl text-center max-w-4xl mx-auto border-2 border-primary/30"
        >
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Let's Build Something{' '}
            <span className="gradient-text">Amazing</span>{' '}
            <span className="gradient-text">Together</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-muted-foreground text-lg md:text-xl mb-10 max-w-2xl mx-auto"
          >
            Ready to bring your ideas to life? I'm available for freelance projects and full-time opportunities.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-lg bg-gradient-primary text-background font-semibold text-lg shadow-neon-cyan hover:shadow-xl transition-all flex items-center gap-2 group"
            >
              <FiBriefcase className="group-hover:rotate-12 transition-transform" />
              Hire Me
            </motion.a>

            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-lg glass border-2 border-primary text-primary font-semibold text-lg hover:bg-primary/10 transition-all flex items-center gap-2 group"
            >
              <FiEye className="group-hover:scale-110 transition-transform" />
              View My Work
            </motion.a>

            <motion.a
              href="/resume.pdf"
              download
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-lg glass border-2 border-secondary text-secondary font-semibold text-lg hover:bg-secondary/10 transition-all flex items-center gap-2 group"
            >
              <FiDownload className="group-hover:translate-y-1 transition-transform" />
              Download Resume
            </motion.a>
          </motion.div>

          {/* Decorative Elements */}
          <div className="absolute top-4 left-4 w-20 h-20 border-2 border-primary/30 rounded-full animate-ping" style={{ animationDuration: '3s' }} />
          <div className="absolute bottom-4 right-4 w-16 h-16 border-2 border-secondary/30 rounded-full animate-ping" style={{ animationDuration: '4s' }} />
        </motion.div>
      </div>
    </section>
  );
};
