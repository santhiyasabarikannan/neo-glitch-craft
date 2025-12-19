import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import Tilt from 'react-parallax-tilt';

const projectsData = [
  {
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce application with payment integration, user authentication, and admin dashboard.',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    github: '#',
    demo: '#',
    gradient: 'from-cyan-500 to-blue-500',
  },
  // {
  //   title: 'Social Media Dashboard',
  //   description: 'Real-time analytics dashboard with interactive charts, notifications, and responsive design.',
  //   tech: ['React', 'Express', 'Socket.io', 'Chart.js'],
  //   github: '#',
  //   demo: '#',
  //   gradient: 'from-purple-500 to-pink-500',
  // },
  // {
  //   title: 'Task Management App',
  //   description: 'Collaborative task manager with drag-and-drop, real-time updates, and team features.',
  //   tech: ['React', 'Firebase', 'Tailwind', 'DnD Kit'],
  //   github: '#',
  //   demo: '#',
  //   gradient: 'from-orange-500 to-red-500',
  // },
  // {
  //   title: 'Weather Forecast App',
  //   description: 'Beautiful weather application with location-based forecasts and animated weather icons.',
  //   tech: ['React', 'OpenWeather API', 'Framer Motion'],
  //   github: '#',
  //   demo: '#',
  //   gradient: 'from-teal-500 to-green-500',
  // },
  // {
  //   title: 'Portfolio CMS',
  //   description: 'Content management system for developers to showcase their work with markdown support.',
  //   tech: ['Next.js', 'MongoDB', 'MDX', 'Vercel'],
  //   github: '#',
  //   demo: '#',
  //   gradient: 'from-indigo-500 to-purple-500',
  // },
  // {
  //   title: 'Chat Application',
  //   description: 'Real-time messaging app with group chats, file sharing, and emoji reactions.',
  //   tech: ['React', 'Socket.io', 'Node.js', 'Redis'],
  //   github: '#',
  //   demo: '#',
  //   gradient: 'from-pink-500 to-rose-500',
  // },
];

export const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="projects" className="relative py-20 md:py-32 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-[120px]" />

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full" />
          <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
            Explore my latest work showcasing modern web technologies and creative solutions
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
            >
              <Tilt
                tiltMaxAngleX={10}
                tiltMaxAngleY={10}
                scale={hoveredIndex === index ? 1.05 : 1}
                transitionSpeed={400}
                className="h-full"
              >
                <div className="glass p-6 rounded-2xl h-full flex flex-col group hover:border-primary/50 transition-all duration-300 border border-transparent">
                  {/* Gradient Header */}
                  <div className={`h-2 rounded-full bg-gradient-to-r ${project.gradient} mb-6`} />

                  {/* Project Info */}
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 flex-grow">{project.description}</p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-4">
                    <motion.a
                      href={project.github}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted/50 hover:bg-primary/20 text-primary transition-colors"
                    >
                      <FiGithub />
                      Code
                    </motion.a>
                    <motion.a
                      href={project.demo}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-primary text-background hover:shadow-neon-cyan transition-all"
                    >
                      <FiExternalLink />
                      Demo
                    </motion.a>
                  </div>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
