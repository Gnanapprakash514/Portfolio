import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ExternalLink, Award, Star, Trophy, Hash } from 'lucide-react';

// Custom high-fidelity inline SVGs for coding platforms
const LeetCodeIcon = () => (
  <svg className="w-6 h-6 text-amber-500 fill-current" viewBox="0 0 24 24">
    <path d="M13.483 0a1.374 1.374 0 0 0-.961.414l-11.75 11.75a1.377 1.377 0 0 0 .551 2.256l11.03 2.97a1.352 1.352 0 0 0 .39.058c.29 0 .574-.096.807-.286L23.6 7.64a1.366 1.366 0 0 0-.022-2.11L14.75.528A1.37 1.37 0 0 0 13.483 0zm-.063 2.502c.07 0 .143.018.21.054l8.848 5.006-9.278 7.954-10.457-2.812L13.42 2.502z" />
  </svg>
);

const CodeChefIcon = () => (
  <svg className="w-6 h-6 text-amber-800 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 18c0-3.31 2.69-6 6-6s6 2.69 6 6" />
    <path d="M12 2c2.21 0 4 1.79 4 4 0 1.25-.5 2.39-1.3 3.2L12 12 9.3 9.2C8.5 8.39 8 7.25 8 6c0-2.21 1.79-4 4-4z" />
    <path d="M5 22h14" />
  </svg>
);

const HackerRankIcon = () => (
  <svg className="w-6 h-6 text-emerald-400 fill-current" viewBox="0 0 24 24">
    <path d="M11.996 0a12 12 0 0 0-4.225 23.237v-4.811L12 15.822l4.229 2.604v4.811A12 12 0 0 0 11.996 0zm-2.453 5.485h1.916v5.275h1.077V5.485h1.916v8.423h-1.916V9.92h-1.077v3.988H9.543V5.485z" />
  </svg>
);

const SkillrackIcon = () => (
  <svg className="w-6 h-6 text-indigo-400 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <path d="m8 12 3 3 5-6" />
  </svg>
);

const GeeksforGeeksIcon = () => (
  <svg className="w-6 h-6 text-emerald-500 fill-current" viewBox="0 0 24 24">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.86c-2.49 0-4.5-2.01-4.5-4.5s2.01-4.5 4.5-4.5c1.43 0 2.7.67 3.52 1.71L14.7 10.9c-.37-.56-.98-.9-1.7-.9-1.1 0-2 .9-2 2s.9 2 2 2c.72 0 1.33-.34 1.7-.9l1.82 1.33c-.82 1.04-2.09 1.71-3.52 1.71z" />
  </svg>
);

// Lightweight scroll-triggered number counter
const AnimatedCounter = ({ value, duration = 1.2 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!inView) return;
    
    const stringVal = value.toString();
    const numericPart = stringVal.replace(/\D/g, '');
    const end = parseInt(numericPart, 10);
    if (isNaN(end) || end === 0) {
      setCount(value);
      return;
    }

    let start = 0;
    const totalMs = duration * 1000;
    const steps = 40;
    const increment = end / steps;
    const stepDuration = totalMs / steps;
    
    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      if (currentStep >= steps) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(Math.floor(increment * currentStep));
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [inView, value, duration]);

  const suffix = value.toString().includes('+') ? '+' : '';
  const prefix = value.toString().startsWith('#') ? '#' : '';
  
  return (
    <span ref={ref}>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

const CodingProfiles = () => {
  const profiles = [
    {
      name: 'LeetCode',
      icon: <LeetCodeIcon />,
      url: 'https://leetcode.com/u/gnanapprakash/',
      bgColor: 'hover:border-amber-500/20',
      stats: [
        { label: 'Problems Solved', value: '500+', icon: <Award className="w-4 h-4 text-amber-500" /> },
        { label: 'Max Rating', value: '1670', icon: <Trophy className="w-4 h-4 text-amber-400" /> },
        { label: 'Global Rank', value: '159084', icon: <Hash className="w-4 h-4 text-amber-500" /> }
      ]
    },
    {
      name: 'CodeChef',
      icon: <CodeChefIcon />,
      url: 'https://www.codechef.com/users/gnanapprakash',
      bgColor: 'hover:border-amber-700/20',
      stats: [
        { label: 'Problems Solved', value: '250+', icon: <Award className="w-4 h-4 text-amber-700" /> },
        { label: 'Max Rating', value: '1100', icon: <Trophy className="w-4 h-4 text-amber-500" /> }
      ]
    },
    {
      name: 'HackerRank',
      icon: <HackerRankIcon />,
      url: 'https://www.hackerrank.com/profile/gnanapprakash',
      bgColor: 'hover:border-emerald-500/20',
      stats: [
        { label: 'Python Rank', value: '5 Star', isRating: true, icon: <Star className="w-4 h-4 fill-amber-400 text-amber-400" /> },
        { label: 'C++ Rank', value: '4 Star', isRating: true, icon: <Star className="w-4 h-4 fill-amber-400 text-amber-400" /> },
        { label: 'SQL Rank', value: '3 Star', isRating: true, icon: <Star className="w-4 h-4 fill-amber-400 text-amber-400" /> }
      ]
    },
    {
      name: 'Skillrack',
      icon: <SkillrackIcon />,
      url: 'https://www.skillrack.com',
      bgColor: 'hover:border-indigo-500/20',
      stats: [
        { label: 'Problems Solved', value: '1100+', icon: <Award className="w-4 h-4 text-indigo-400" /> },
        { label: 'Certifications', value: '9', icon: <Star className="w-4 h-4 text-indigo-400" /> },
        { label: 'Global Rank', value: '17176', icon: <Hash className="w-4 h-4 text-indigo-400" /> }
      ]
    },
    {
      name: 'GeeksforGeeks',
      icon: <GeeksforGeeksIcon />,
      url: 'https://www.geeksforgeeks.org/user/gnanapprakash/',
      bgColor: 'hover:border-emerald-500/20',
      stats: [
        { label: 'Problems Solved', value: '100+', icon: <Award className="w-4 h-4 text-emerald-500" /> }
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 90, damping: 14 }
    }
  };

  return (
    <section id="profiles" className="relative py-24 border-t border-gray-900 bg-gray-950/40 overflow-hidden">
      {/* Background orbs */}
      <div className="absolute right-0 bottom-0 w-80 h-80 rounded-full bg-indigo-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Section Title */}
        <div className="flex flex-col mb-16 items-center text-center">
          <span className="text-xs font-semibold text-emerald-400 uppercase tracking-widest mb-2">
            Competitive Coding
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">
            Coding Profiles
          </h2>
          <div className="w-12 h-1 bg-indigo-500 mt-3 rounded-full"></div>
        </div>

        {/* Profiles Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {profiles.map((profile, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className={`p-6 rounded-2xl glass glass-hover flex flex-col justify-between border border-gray-900 ${profile.bgColor} group h-full`}
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between mb-6 border-b border-gray-900/60 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-gray-900 border border-gray-800 group-hover:border-gray-700 transition-colors">
                      {profile.icon}
                    </div>
                    <h3 className="font-display font-semibold text-lg text-gray-100">
                      {profile.name}
                    </h3>
                  </div>
                  
                  {/* Link Icon */}
                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-lg bg-gray-900 border border-gray-800 hover:border-indigo-500/30 text-gray-400 hover:text-indigo-400 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

                {/* Stats list */}
                <div className="space-y-4">
                  {profile.stats.map((stat, sIdx) => (
                    <div key={sIdx} className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs text-gray-400 font-light">
                        {stat.icon}
                        {stat.label}
                      </div>
                      <div className="text-sm font-semibold text-gray-100">
                        {stat.isRating ? (
                          <span>{stat.value}</span>
                        ) : (
                          <AnimatedCounter value={stat.value} />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom tag */}
              <div className="mt-8 pt-4 border-t border-gray-900/40 flex items-center justify-between text-[11px] text-indigo-400 font-medium">
                <span>View platform stats</span>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CodingProfiles;
