import { motion, useScroll, useTransform } from 'framer-motion';
import { FaReact, FaNodeJs } from 'react-icons/fa';
import { SiMongodb, SiJavascript } from 'react-icons/si';
import { TypeAnimation } from 'react-type-animation';
import { useRef } from 'react';
import profileImage from '@/assets/profile.png';

const techIcons = [
  { icon: FaReact, color: '#61DAFB', name: 'React', delay: 0 },
  { icon: FaNodeJs, color: '#339933', name: 'Node.js', delay: 0.2 },
  { icon: SiMongodb, color: '#47A248', name: 'MongoDB', delay: 0.4 },
  { icon: SiJavascript, color: '#F7DF1E', name: 'JavaScript', delay: 0.6 },
];

export const Hero = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 15]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);

  // Parallax for tech icons
  const iconY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const iconRotate = useTransform(scrollYProgress, [0, 1], [0, -20]);

  return (
    <section ref={sectionRef} id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Gradient Blur Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/30 rounded-full blur-[120px] animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/30 rounded-full blur-[120px] animate-float-slow" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[150px]" />

      <div className="container mx-auto px-4 z-10">
        <div className="text-center">
          {/* Profile Image with Scroll Animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: 'spring' }}
            style={{ y, rotate, scale, opacity }}
            className="mb-8 mt-16 flex justify-center"
          >
            <div className="relative group">
              {/* Animated Glow Rings */}
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-primary opacity-50 blur-2xl"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-secondary opacity-40 blur-xl"
                animate={{
                  scale: [1.2, 1, 1.2],
                  opacity: [0.4, 0.7, 0.4],
                }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
              />
              
              {/* Profile Image */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-primary shadow-neon-cyan"
              >
                <img
                  src={profileImage}
                  alt="Santhiya Thangaraj - MERN Stack Developer"
                  className="w-full h-full object-cover"
                />
                {/* Overlay Gradient on Hover */}
                <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-20 transition-opacity" />
              </motion.div>
            </div>
          </motion.div>

          {/* Animated Name */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4"
          >
            <span className="gradient-text">Santhiya Thangaraj</span>
          </motion.h1>

          {/* Animated Role with Typing Effect */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-2xl md:text-4xl text-muted-foreground mb-8"
          >
            <TypeAnimation
              sequence={[
                'MERN Stack Developer',
                2000,
                'Frontend Developer',
                2000,
                'Full Stack Developer',
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="neon-text-cyan"
            />
          </motion.div>

          {/* Animated Tech Icons with Parallax */}
          <motion.div 
            style={{ y: iconY, rotate: iconRotate }}
            className="flex justify-center items-center gap-8 md:gap-12 mb-12"
          >
            {techIcons.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0, rotateY: 180 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{
                  delay: tech.delay + 0.8,
                  duration: 0.6,
                  type: 'spring',
                }}
                whileHover={{
                  scale: 1.2,
                  rotateY: 360,
                  transition: { duration: 0.5 },
                }}
                className="relative group cursor-pointer"
              >
                <div
                  className="absolute inset-0 rounded-full blur-xl opacity-50 group-hover:opacity-100 transition-opacity"
                  style={{ backgroundColor: tech.color }}
                />
                <tech.icon
                  className="relative text-5xl md:text-7xl animate-float"
                  style={{
                    color: tech.color,
                    filter: 'drop-shadow(0 0 15px currentColor)',
                    animationDelay: `${index * 0.5}s`,
                  }}
                />
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-lg bg-gradient-primary text-background font-semibold text-lg shadow-neon-cyan hover:shadow-xl transition-all relative overflow-hidden group"
            >
              <span className="relative z-10">Get In Touch</span>
              <div className="absolute inset-0 bg-gradient-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.a>
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-lg glass border-2 border-primary text-primary font-semibold text-lg hover:bg-primary/10 transition-all"
            >
              View My Work
            </motion.a>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-6 h-10 border-2 border-primary rounded-full flex justify-center"
            >
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1.5 h-1.5 bg-primary rounded-full mt-2"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
