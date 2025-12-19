// import { motion, useInView } from 'framer-motion';
// import { useRef } from 'react';
// import { FiArrowRight } from 'react-icons/fi';

// const articlesData = [
//   // {
//   //   title: 'Building Scalable React Applications',
//   //   description: 'Best practices for architecting large-scale React applications with clean code patterns.',
//   //   date: 'Dec 2024',
//   //   readTime: '8 min read',
//   //   link: '#',
//   //   gradient: 'from-cyan-500/20 to-blue-500/20',
//   // },
//   // {
//   //   title: 'Mastering MongoDB Aggregations',
//   //   description: 'Deep dive into MongoDB aggregation pipelines and performance optimization techniques.',
//   //   date: 'Nov 2024',
//   //   readTime: '12 min read',
//   //   link: '#',
//   //   gradient: 'from-purple-500/20 to-pink-500/20',
//   // },
//   // {
//   //   title: 'Modern CSS Animations',
//   //   description: 'Creating smooth, performant animations using CSS3 and JavaScript for enhanced UX.',
//   //   date: 'Oct 2024',
//   //   readTime: '6 min read',
//   //   link: '#',
//   //   gradient: 'from-orange-500/20 to-red-500/20',
//   // },
//   // {
//   //   title: 'API Security Best Practices',
//   //   description: 'Essential security measures for protecting your REST APIs and user data.',
//   //   date: 'Sep 2024',
//   //   readTime: '10 min read',
//   //   link: '#',
//   //   gradient: 'from-teal-500/20 to-green-500/20',
//   // },
// ];

// export const Articles = () => {
//   const ref = useRef(null);
//   const isInView = useInView(ref, { once: true, margin: '-100px' });

//   return (
//     <section id="articles" className="relative py-20 md:py-32 overflow-hidden">
//       {/* Background Effects */}
//       <div className="absolute top-1/4 left-0 w-96 h-96 bg-accent/20 rounded-full blur-[120px]" />

//       <div className="container mx-auto px-4 relative z-10" ref={ref}>
//         <motion.div
//           initial={{ opacity: 0, y: 50 }}
//           animate={isInView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.8 }}
//           className="text-center mb-16"
//         >
         
//         </motion.div>

//         <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
//           {articlesData.map((article, index) => (
//             <motion.article
//               key={index}
//               initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
//               animate={isInView ? { opacity: 1, x: 0 } : {}}
//               transition={{ duration: 0.6, delay: index * 0.1 }}
//               className="glass p-6 rounded-2xl group hover:scale-105 transition-all duration-300 cursor-pointer border border-transparent hover:border-primary/50"
//             >
//               <div className={`h-2 rounded-full bg-gradient-to-r ${article.gradient} mb-6`} />
              
//               <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
//                 <span>{article.date}</span>
//                 <span>•</span>
//                 <span>{article.readTime}</span>
//               </div>

//               <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
//                 {article.title}
//               </h3>
              
//               <p className="text-muted-foreground mb-6">{article.description}</p>

//               <a
//                 href={article.link}
//                 className="inline-flex items-center gap-2 text-primary font-semibold group-hover:gap-4 transition-all"
//               >
//                 Read More
//                 <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
//               </a>
//             </motion.article>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };
