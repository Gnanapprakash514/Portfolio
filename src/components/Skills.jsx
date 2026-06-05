import { motion } from 'framer-motion';
import { Code2, BrainCircuit, Server, Layout, Database, Wrench } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: <Code2 className="w-5 h-5 text-indigo-400" />,
      skills: ['C', 'C++', 'Python', 'SQL'],
      color: 'group-hover:border-indigo-500/30'
    },
    {
      title: 'Machine Learning',
      icon: <BrainCircuit className="w-5 h-5 text-emerald-400" />,
      skills: ['Pandas', 'NumPy', 'Matplotlib', 'Scikit-learn', 'XGBoost'],
      color: 'group-hover:border-emerald-500/30'
    },
    {
      title: 'Backend Development',
      icon: <Server className="w-5 h-5 text-indigo-400" />,
      skills: ['FastAPI', 'Flask', 'Node.js', 'Express.js'],
      color: 'group-hover:border-indigo-500/30'
    },
    {
      title: 'Frontend Development',
      icon: <Layout className="w-5 h-5 text-emerald-400" />,
      skills: ['HTML', 'CSS', 'JavaScript', 'ReactJS'],
      color: 'group-hover:border-emerald-500/30'
    },
    {
      title: 'Databases',
      icon: <Database className="w-5 h-5 text-amber-400" />,
      skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Supabase'],
      color: 'group-hover:border-amber-500/30'
    },
    {
      title: 'Tools & Platforms',
      icon: <Wrench className="w-5 h-5 text-indigo-400" />,
      skills: ['GitHub', 'Power BI', 'Tableau', 'Docker', 'Render', 'Vercel'],
      color: 'group-hover:border-indigo-500/30'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 90, damping: 14 }
    }
  };

  return (
    <section id="skills" className="relative py-24 border-t border-gray-900 bg-gray-950/20 overflow-hidden">
      {/* Background glow orbs */}
      <div className="absolute left-0 bottom-0 w-96 h-96 rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Section Title */}
        <div className="flex flex-col mb-16 items-center text-center">
          <span className="text-xs font-semibold text-emerald-400 uppercase tracking-widest mb-2">
            My Toolbox
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">
            Technical Expertise
          </h2>
          <div className="w-12 h-1 bg-indigo-500 mt-3 rounded-full"></div>
        </div>

        {/* Skills Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className={`p-6 rounded-2xl glass glass-hover group flex flex-col h-full border border-gray-900 ${category.color}`}
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-xl bg-gray-900 border border-gray-800 group-hover:border-gray-700 transition-colors">
                  {category.icon}
                </div>
                <h3 className="font-display font-semibold text-lg text-gray-100">
                  {category.title}
                </h3>
              </div>

              {/* Skills Tags */}
              <div className="flex flex-wrap gap-2 mt-auto">
                {category.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium bg-gray-900/60 text-gray-300 border border-gray-800/80 hover:text-white hover:border-gray-700 hover:bg-gray-900 transition-all duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
