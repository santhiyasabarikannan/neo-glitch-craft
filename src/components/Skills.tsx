import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const skillsData = {
  Frontend: [
    { name: 'React', level: 95 },
    { name: 'JavaScript', level: 92 },
    { name: 'TypeScript', level: 88 },
    { name: 'HTML/CSS', level: 98 },
    { name: 'Tailwind CSS', level: 90 },
    { name: 'Bootstrap', level: 85 },
  ],
  Backend: [
    { name: 'Node.js', level: 90 },
    { name: 'Express.js', level: 88 },
    { name: 'MongoDB', level: 85 },
    // { name: 'REST APIs', level: 92 },
    // { name: 'GraphQL', level: 75 },
  ],
  Tools: [
    { name: 'Git/GitHub', level: 93 },
    { name: 'VS Code', level: 95 },
    // { name: 'Figma', level: 80 },
    // { name: 'Postman', level: 88 },
    // { name: 'Docker', level: 70 },
  ],
};

const CircularProgress = ({ skill, delay }: { skill: { name: string; level: number }; delay: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (skill.level / 100) * circumference;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay }}
      className="flex flex-col items-center group"
    >
      <div className="relative w-40 h-40">
        <svg className="w-full h-full -rotate-90">
          {/* Background Circle */}
          <circle
            cx="80"
            cy="80"
            r={radius}
            fill="none"
            stroke="hsl(var(--muted))"
            strokeWidth="8"
            opacity="0.2"
          />
          {/* Progress Circle */}
          <motion.circle
            cx="80"
            cy="80"
            r={radius}
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={isInView ? { strokeDashoffset } : {}}
            transition={{ duration: 1.5, delay: delay + 0.3, ease: 'easeOut' }}
            className="drop-shadow-[0_0_10px_hsl(var(--primary))]"
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--primary))" />
              <stop offset="50%" stopColor="hsl(var(--secondary))" />
              <stop offset="100%" stopColor="hsl(var(--accent))" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold neon-text-cyan">{skill.level}%</span>
        </div>
      </div>
      <p className="mt-4 text-lg font-semibold group-hover:text-primary transition-colors">{skill.name}</p>
    </motion.div>
  );
};

export const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" className="relative py-20 md:py-32 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-accent/20 rounded-full blur-[120px]" />

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full" />
          <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise and proficiency levels
          </p>
        </motion.div>

        {Object.entries(skillsData).map(([category, skills], categoryIndex) => (
          <div key={category} className="mb-20 last:mb-0">
            <motion.h3
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
              className="text-3xl font-bold mb-10 text-center md:text-left"
            >
              <span className="neon-text-purple">{category}</span>
            </motion.h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
              {skills.map((skill, index) => (
                <CircularProgress
                  key={skill.name}
                  skill={skill}
                  delay={categoryIndex * 0.3 + index * 0.1}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
