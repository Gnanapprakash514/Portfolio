import { motion } from 'framer-motion';
import { Download, Mail, ArrowRight } from 'lucide-react';

// Custom high-fidelity inline SVGs for coding platforms
const GithubIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

const LeetCodeIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
    <path d="M13.483 0a1.374 1.374 0 0 0-.961.414l-11.75 11.75a1.377 1.377 0 0 0 .551 2.256l11.03 2.97a1.352 1.352 0 0 0 .39.058c.29 0 .574-.096.807-.286L23.6 7.64a1.366 1.366 0 0 0-.022-2.11L14.75.528A1.37 1.37 0 0 0 13.483 0zm-.063 2.502c.07 0 .143.018.21.054l8.848 5.006-9.278 7.954-10.457-2.812L13.42 2.502z" />
  </svg>
);

const CodeChefIcon = () => (
  <svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 18c0-3.31 2.69-6 6-6s6 2.69 6 6" />
    <path d="M12 2c2.21 0 4 1.79 4 4 0 1.25-.5 2.39-1.3 3.2L12 12 9.3 9.2C8.5 8.39 8 7.25 8 6c0-2.21 1.79-4 4-4z" />
    <path d="M5 22h14" />
  </svg>
);

const HackerRankIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
    <path d="M11.996 0a12 12 0 0 0-4.225 23.237v-4.811L12 15.822l4.229 2.604v4.811A12 12 0 0 0 11.996 0zm-2.453 5.485h1.916v5.275h1.077V5.485h1.916v8.423h-1.916V9.92h-1.077v3.988H9.543V5.485z" />
  </svg>
);

const GeeksforGeeksIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.86c-2.49 0-4.5-2.01-4.5-4.5s2.01-4.5 4.5-4.5c1.43 0 2.7.67 3.52 1.71L14.7 10.9c-.37-.56-.98-.9-1.7-.9-1.1 0-2 .9-2 2s.9 2 2 2c.72 0 1.33-.34 1.7-.9l1.82 1.33c-.82 1.04-2.09 1.71-3.52 1.71z" />
  </svg>
);

const Hero = () => {
  const socialLinks = [
    { name: 'GitHub', url: 'https://github.com/Gnanapprakash514', icon: <GithubIcon />, color: 'hover:text-white hover:border-gray-500 hover:bg-gray-900/60' },
    { name: 'LinkedIn', url: 'https://linkedin.com/in/gnanapprakash', icon: <LinkedinIcon />, color: 'hover:text-blue-400 hover:border-blue-500/50 hover:bg-blue-950/20' },
    { name: 'LeetCode', url: 'https://leetcode.com/u/gnanapprakash/', icon: <LeetCodeIcon />, color: 'hover:text-amber-400 hover:border-amber-500/50 hover:bg-amber-950/20' },
    { name: 'CodeChef', url: 'https://www.codechef.com/users/gnanapprakash', icon: <CodeChefIcon />, color: 'hover:text-amber-700 hover:border-amber-700/50 hover:bg-amber-900/20' },
    { name: 'HackerRank', url: 'https://www.hackerrank.com/profile/gnanapprakash', icon: <HackerRankIcon />, color: 'hover:text-emerald-400 hover:border-emerald-500/50 hover:bg-emerald-950/20' },
    { name: 'GeeksforGeeks', url: 'https://www.geeksforgeeks.org/user/gnanapprakash/', icon: <GeeksforGeeksIcon />, color: 'hover:text-green-400 hover:border-green-500/50 hover:bg-green-950/20' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100 }
    }
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const triggerResumeDownload = () => {
    // Generate a mockup resume download
    const link = document.createElement('a');
    link.href = '#';
    link.setAttribute('download', 'Gnanapprakash_A_Resume.pdf');
    // We can simulate download by opening alert or showing feedback
    alert('Mock Resume Download: In production, link Gnanapprakash_A_Resume.pdf file here!');
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background radial gradient glow orbs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] md:w-[500px] md:h-[500px] rounded-full bg-indigo-600/10 blur-[100px] md:blur-[130px] animate-float-slow pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[300px] h-[300px] md:w-[450px] md:h-[450px] rounded-full bg-emerald-600/10 blur-[90px] md:blur-[120px] animate-float-medium pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 md:px-8 text-center z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Welcoming Text */}
          <motion.p
            variants={itemVariants}
            className="text-emerald-400 font-display text-xs md:text-sm font-semibold uppercase tracking-widest mb-3"
          >
            Hello & Welcome! I am
          </motion.p>

          {/* Name Display */}
          <motion.h2
            variants={itemVariants}
            className="text-gray-100 font-display text-2xl md:text-3xl font-bold mb-4 tracking-tight"
          >
            Gnanapprakash A
          </motion.h2>

          {/* Undergraduate Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-indigo-500/10 text-[10px] font-semibold text-indigo-300 mb-6 uppercase tracking-wider"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            AI & Data Science Student
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-6 leading-[1.15] max-w-3xl"
          >
            Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-emerald-300 to-indigo-400">AI Products</span> That Solve Real Problems
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mb-8 leading-relaxed font-light"
          >
            I enjoy developing intelligent systems, creating full-stack web platforms, applying product thinking, and implementing data-driven solutions to build the future.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 items-center justify-center mb-10 w-full sm:w-auto"
          >
            <button
              onClick={() => scrollToSection('projects')}
              className="w-full sm:w-auto px-7 py-3.5 rounded-full font-semibold bg-gradient-to-r from-indigo-600 to-emerald-600 text-white shadow-lg shadow-indigo-600/25 hover:shadow-indigo-600/35 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2"
            >
              View Projects
              <ArrowRight className="w-4 h-4" />
            </button>
            
            <button
              onClick={triggerResumeDownload}
              className="w-full sm:w-auto px-7 py-3.5 rounded-full font-semibold glass text-gray-200 border border-gray-800 hover:border-gray-700 hover:bg-gray-900/40 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2"
            >
              Download Resume
              <Download className="w-4 h-4" />
            </button>
            
            <button
              onClick={() => scrollToSection('contact')}
              className="w-full sm:w-auto px-7 py-3.5 rounded-full font-semibold text-gray-400 hover:text-white hover:underline transition-all duration-300 flex items-center justify-center gap-2"
            >
              Contact Me
            </button>
          </motion.div>

          {/* Social Profiles Grid */}
          <motion.div variants={itemVariants} className="flex flex-col items-center">
            <span className="text-xs text-gray-500 uppercase tracking-widest mb-4 font-semibold">
              Find Me On Coding Profiles & Socials
            </span>
            <div className="flex flex-wrap items-center justify-center gap-3.5">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-full glass border border-gray-900 text-gray-400 transition-all duration-300 ${social.color} hover:scale-110`}
                  title={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
