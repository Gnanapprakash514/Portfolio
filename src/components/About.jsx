import { motion } from 'framer-motion';
import { GraduationCap, Award, School, Calendar } from 'lucide-react';

const About = () => {
  const stats = [
    {
      icon: <Award className="w-6 h-6 text-indigo-400" />,
      label: 'CGPA',
      value: '8.07 / 10',
      description: 'Current Academic Standing'
    },
    {
      icon: <GraduationCap className="w-6 h-6 text-emerald-400" />,
      label: 'Degree',
      value: 'B.Tech AI & DS',
      description: 'Artificial Intelligence & Data Science'
    },
    {
      icon: <School className="w-6 h-6 text-amber-400" />,
      label: 'College',
      value: 'Sri Eshwar',
      description: 'Sri Eshwar College of Engineering'
    },
    {
      icon: <Calendar className="w-6 h-6 text-indigo-400" />,
      label: 'Graduation',
      value: 'Year 2028',
      description: 'Expected Graduation'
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
      transition: { type: 'spring', stiffness: 80, damping: 15 }
    }
  };

  return (
    <section id="about" className="relative py-24 border-t border-gray-900 bg-gray-950/40 overflow-hidden">
      {/* Background glow orb */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-indigo-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Section Title */}
        <div className="flex flex-col mb-12">
          <span className="text-xs font-semibold text-emerald-400 uppercase tracking-widest mb-2">
            Get To Know Me
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">
            About Me
          </h2>
          <div className="w-12 h-1 bg-indigo-500 mt-3 rounded-full"></div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Column */}
          <motion.div 
            className="lg:col-span-7 space-y-6 text-gray-400 leading-relaxed font-light text-base md:text-lg"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <p>
              I am an <strong className="text-gray-200 font-medium">AI & Data Science undergraduate</strong> at Sri Eshwar College of Engineering with a strong passion for software engineering, artificial intelligence, product development, and data analytics.
            </p>
            <p>
              I enjoy building intelligent systems that solve real-world problems and have experience developing AI-powered applications, full-stack web platforms, and data analytics solutions.
            </p>
            <p>
              My journey combines strong problem-solving skills, product thinking, and technical expertise. I aim to build customer-centric products that transform data into actionable value.
            </p>
          </motion.div>

          {/* Right Metrics Grid */}
          <motion.div 
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="p-5 rounded-2xl glass glass-hover relative overflow-hidden group"
              >
                {/* Radial Glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="flex flex-col space-y-3 relative z-10">
                  <div className="p-2.5 w-fit rounded-xl bg-gray-900 border border-gray-800 group-hover:border-indigo-500/25 transition-colors">
                    {stat.icon}
                  </div>
                  <div>
                    <span className="text-xs text-gray-500 uppercase tracking-wider block font-medium">
                      {stat.label}
                    </span>
                    <span className="text-lg font-bold text-gray-100 mt-1 block">
                      {stat.value}
                    </span>
                    <span className="text-xs text-gray-400 mt-1 block">
                      {stat.description}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
