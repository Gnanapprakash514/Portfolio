import { motion } from 'framer-motion';
import { Calendar, Briefcase, CheckCircle2 } from 'lucide-react';

const Experience = () => {
  const highlights = [
    'Developed a MERN-based Book Tracking System, streamlining catalog management.',
    'Implemented secure user authentication (JWT) and full CRUD functionality.',
    'Designed scalable RESTful APIs following industry best practices.',
    'Built complex MongoDB schemas with optimized indexing and validation rules.',
    'Improved user experience through mobile-first responsive UI designs.'
  ];

  const techStack = ['MongoDB', 'Express.js', 'React.js', 'Node.js'];

  return (
    <section id="experience" className="relative py-24 border-t border-gray-900 bg-gray-950/40 overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute right-10 bottom-10 w-96 h-96 rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 md:px-8">
        {/* Section Title */}
        <div className="flex flex-col mb-16">
          <span className="text-xs font-semibold text-emerald-400 uppercase tracking-widest mb-2">
            My Journey
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">
            Professional Experience
          </h2>
          <div className="w-12 h-1 bg-indigo-500 mt-3 rounded-full"></div>
        </div>

        {/* Experience Timeline Item */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, type: 'spring', stiffness: 70 }}
          className="relative pl-0 md:pl-8 border-l-0 md:border-l border-gray-800"
        >
          {/* Timeline Node Icon (Desktop only) */}
          <div className="hidden md:flex absolute -left-[21px] top-0 w-10 h-10 rounded-full bg-gray-950 border-2 border-indigo-500 items-center justify-center shadow-lg shadow-indigo-500/10">
            <Briefcase className="w-4 h-4 text-indigo-400" />
          </div>

          {/* Experience Card */}
          <div className="p-6 md:p-8 rounded-2xl glass relative overflow-hidden group">
            {/* Hover subtle glow gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative z-10">
              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-display text-xl md:text-2xl font-bold text-gray-100">
                    MERN Intern
                  </h3>
                  <p className="text-emerald-400 font-semibold mt-1">
                    AlgoTutor
                  </p>
                </div>
                
                {/* Date / Location badge */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gray-900 border border-gray-800 text-xs font-medium text-gray-400 w-fit">
                  <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                  Remote Internship
                </div>
              </div>

              {/* Highlights List */}
              <div className="space-y-4 mb-8">
                {highlights.map((highlight, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
                    <p className="text-gray-400 text-sm md:text-base font-light leading-relaxed">
                      {highlight}
                    </p>
                  </div>
                ))}
              </div>

              {/* Tech Stack Footer */}
              <div className="border-t border-gray-900/60 pt-6">
                <span className="text-xs text-gray-500 uppercase tracking-wider block mb-3 font-semibold">
                  Technologies Utilized
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
