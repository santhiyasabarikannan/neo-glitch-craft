import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiInstagram } from 'react-icons/fi';

const socialLinks = [
  { icon: FiGithub, href: 'https://github.com/', label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://www.linkedin.com/in/santhiya-thangaraj-3ba324147/', label: 'LinkedIn' },
  { icon: FiMail, href: 'mailto:santhiyathangaraj@gmail.com', label: 'Email' },
];

export const Footer = () => {
  return (
    <footer className="relative py-12 border-t border-border overflow-hidden">
      {/* Gradient Line Animation */}
      <motion.div
        className="absolute top-0 left-0 h-1 bg-gradient-primary"
        initial={{ width: '0%' }}
        animate={{ width: '100%' }}
        transition={{ duration: 1.5, ease: 'easeInOut' }}
      />

      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo/Brand */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-bold gradient-text"
          >
            Santhiya Thangaraj
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-6"
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                whileHover={{ scale: 1.2, y: -5 }}
                whileTap={{ scale: 0.9 }}
                className="text-2xl text-muted-foreground hover:text-primary transition-colors relative group"
              >
                <social.icon />
                <motion.div
                  className="absolute -inset-2 rounded-full bg-primary/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity -z-10"
                />
              </motion.a>
            ))}
          </motion.div>

          {/* Copyright */}
          <motion.p
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-muted-foreground text-sm"
          >
            © {new Date().getFullYear()} All rights reserved
          </motion.p>
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-8 text-center text-sm text-muted-foreground"
        >
          <p>Built with React, TypeScript, and Tailwind CSS</p>
          <p className="mt-2">Designed & Developed with <span className="text-accent">❤</span> by Santhiya Thangaraj</p>
        </motion.div>
      </div>
    </footer>
  );
};
