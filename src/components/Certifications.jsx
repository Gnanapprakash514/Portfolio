import { motion } from 'framer-motion';
import { Award, ShieldCheck, Calendar } from 'lucide-react';

const Certifications = () => {
  const certs = [
    {
      title: 'Introduction to Model Context Protocol',
      provider: 'Anthropic',
      date: 'May 2026',
      skills: ['MCP Fundamentals', 'Context Sharing', 'Tool Integrations'],
      badge: 'Verified Course'
    },
    {
      title: 'Model Context Protocol: Advanced Topics',
      provider: 'Anthropic',
      date: 'June 2026',
      skills: ['Advanced Architectures', 'Custom Servers', 'Secure MCP Implementations'],
      badge: 'Advanced Credential'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 90 }
    }
  };

  return (
    <section id="certifications" className="relative py-24 border-t border-gray-900 bg-gray-950/20 overflow-hidden">
      {/* Decorative glow */}
      <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-emerald-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 md:px-8">
        {/* Section Title */}
        <div className="flex flex-col mb-16 items-center text-center">
          <span className="text-xs font-semibold text-indigo-400 uppercase tracking-widest mb-2">
            Credentials
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">
            Certifications
          </h2>
          <div className="w-12 h-1 bg-indigo-500 mt-3 rounded-full"></div>
        </div>

        {/* Certifications Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {certs.map((cert, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="p-6 md:p-8 rounded-2xl glass border border-gray-900 hover:border-indigo-500/20 flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Top border highlight line */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-indigo-500 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity" />

              <div>
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="p-3 rounded-xl bg-gray-900 border border-gray-800 text-indigo-400 group-hover:border-indigo-500/20 transition-colors">
                    <Award className="w-6 h-6" />
                  </div>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 text-[10px] font-semibold tracking-wide border border-emerald-500/20">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {cert.badge}
                  </span>
                </div>

                {/* Info */}
                <h3 className="font-display text-lg md:text-xl font-bold text-gray-100 mb-2 leading-snug group-hover:text-indigo-300 transition-colors">
                  {cert.title}
                </h3>
                <p className="text-emerald-400 text-sm font-semibold mb-4">
                  Provided by {cert.provider}
                </p>

                {/* Skills Learned Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded bg-gray-900/60 text-[10px] font-semibold text-gray-400 border border-gray-800/80"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Date Footer */}
              <div className="flex items-center gap-2 text-xs text-gray-500 border-t border-gray-900/60 pt-4 mt-4 font-light">
                <Calendar className="w-3.5 h-3.5" />
                <span>Issued {cert.date}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
