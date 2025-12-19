import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import profileImage from '@/assets/profile.png';

const timelineData = [

  {
    year: "2019",
    title: "Professional Foundation",
    description: "Graduated in ECE and started my career at Appsmine Infotech, building strong communication and documentation skills."
  },
  {
    year: "2020",
    title: "Joined Amazon",
    description: "Became a Search & Rescue Associate, handling complex escalations and high-risk customer cases."
  },
  {
    year: "2021",
    title: "CRM & Investigation Expertise",
    description: "Strengthened skills in Zendesk, Freshdesk,  risk analysis, and fraud detection."
  },
  {
    year: "2022",
    title: "Data & Process Improvement",
    description: "Used Excel to analyze patterns and contribute to operational improvements."
  },
  {
    year: "2023 – Mar 2025",
    title: "Senior Performance at Amazon",
    description: "Maintained top performance in accuracy, SLA, CSAT & FCR while handling sensitive cases."
  },
  {
    year: "Apr 2025 – Present",
    title: "Transition to Web Development",
    description: "Actively learning and building projects using HTML, CSS, JavaScript, React and the MERN stack."
  }
];



export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="relative py-20 md:py-32 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-secondary/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-[120px]" />

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          {/* Profile Image Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative group">
              {/* Outer Glow Effect */}
              <motion.div
                className="absolute -inset-4 rounded-3xl bg-gradient-primary opacity-30 blur-2xl"
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{ duration: 6, repeat: Infinity }}
              />
              <motion.div
                className="absolute -inset-2 rounded-3xl bg-gradient-secondary opacity-40 blur-xl"
                animate={{
                  scale: [1.1, 1, 1.1],
                  rotate: [0, -5, 5, 0],
                }}
                transition={{ duration: 6, repeat: Infinity, delay: 1 }}
              />

              {/* Image Container */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="relative glass p-4 rounded-3xl border-2 border-primary/50"
              >
                <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden">
                  <img
                    src={profileImage}
                    alt="Santhiya Thangaraj"
                    className="w-full h-full object-cover"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                </div>
                
                {/* Corner Accents */}
                <div className="absolute top-2 left-2 w-8 h-8 border-t-2 border-l-2 border-primary rounded-tl-2xl" />
                <div className="absolute top-2 right-2 w-8 h-8 border-t-2 border-r-2 border-secondary rounded-tr-2xl" />
                <div className="absolute bottom-2 left-2 w-8 h-8 border-b-2 border-l-2 border-accent rounded-bl-2xl" />
                <div className="absolute bottom-2 right-2 w-8 h-8 border-b-2 border-r-2 border-primary rounded-br-2xl" />
              </motion.div>
            </div>
          </motion.div>

          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="glass p-8 rounded-2xl"
          >
            <h3 className="text-3xl font-bold mb-6 neon-text-cyan">Hello! I'm Santhiya</h3>

<p className="text-muted-foreground leading-relaxed mb-4">
  I’m a career-switcher transitioning into
  <span className="text-primary font-semibold"> Web Development</span> after 4.5+ years
  of experience in investigation, customer operations, and risk analysis at Amazon.
</p>

<p className="text-muted-foreground leading-relaxed mb-4">
  My non-IT background strengthened my{" "}
  <span className="text-secondary font-semibold">analytical thinking, attention to detail,</span>{" "}
  and problem-solving skills — qualities I now apply to building clean, responsive, and user-friendly applications using
  <span className="text-primary font-semibold"> HTML, CSS, JavaScript, React</span>, and the
  <span className="text-primary font-semibold"> MERN stack</span>.
</p>

<p className="text-muted-foreground leading-relaxed mb-4">
  I am now looking for opportunities as a
  <span className="text-secondary font-semibold"> Frontend Developer / Web Developer</span>, where I can grow, contribute, and create meaningful digital experiences.
</p>

<p className="italic text-primary/80">
  "Every expert was once a beginner — and this is my beginning."
</p>

          </motion.div>

        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-20">
          {/* Goals Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="glass p-8 rounded-2xl border-2 border-primary/30"
          >
            <h3 className="text-3xl font-bold mb-6 neon-text-purple">My Goals</h3>

<ul className="space-y-4">
  <li className="flex items-start gap-3">
    <span className="text-accent text-xl mt-1">▹</span>
    <p className="text-muted-foreground">
      Become a skilled Frontend / Web Developer and build clean, responsive, high-performance web applications
    </p>
  </li>

  <li className="flex items-start gap-3">
    <span className="text-accent text-xl mt-1">▹</span>
    <p className="text-muted-foreground">
      Master JavaScript, React, and the MERN stack to develop complete, scalable full-stack solutions
    </p>
  </li>

  <li className="flex items-start gap-3">
    <span className="text-accent text-xl mt-1">▹</span>
    <p className="text-muted-foreground">
      Build impactful real-world projects that showcase both technical skills and problem-solving ability
    </p>
  </li>

  <li className="flex items-start gap-3">
    <span className="text-accent text-xl mt-1">▹</span>
    <p className="text-muted-foreground">
      Secure a role in a growth-focused tech team where I can continuously learn, contribute, and grow
    </p>
  </li>
</ul>

          </motion.div>

          {/* Additional Info Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="glass p-8 rounded-2xl border-2 border-secondary/30"
          >
            <h3 className="text-3xl font-bold mb-6 neon-text-pink">Quick Facts</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">📍</span>
                <div>
                  <p className="font-semibold">Location</p>
                  <p className="text-muted-foreground text-sm">Available for Remote Work or In-office</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-2xl">💼</span>
                <div>
                 <p className="font-semibold">Experience</p>
<p className="text-muted-foreground text-sm">Career Switcher | Former Amazon Associate | Aspiring Web Developer</p>

                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-2xl">🎓</span>
                <div>
                  <p className="font-semibold">Education</p>
                  <p className="text-muted-foreground text-sm">Electronics and communication  Graduate</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-2xl">⚡</span>
                <div>
                  <p className="font-semibold">Availability</p>
                  <p className="text-muted-foreground text-sm">Open to Opportunities</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h3 className="text-3xl md:text-4xl font-bold text-center mb-12">
            My <span className="gradient-text">Journey</span>
          </h3>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent hidden md:block" />

            <div className="space-y-12">
              {timelineData.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.2 }}
                  className={`flex items-center gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'text-left md:text-right' : 'text-left'}`}>
                    <div className="glass p-6 rounded-xl hover:scale-105 transition-transform">
                      <span className="text-primary font-bold text-xl">{item.year}</span>
                      <h4 className="text-2xl font-bold mt-2 mb-3">{item.title}</h4>
                      <p className="text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex w-6 h-6 rounded-full bg-gradient-primary shrink-0 shadow-neon-cyan" />
                  <div className="flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
