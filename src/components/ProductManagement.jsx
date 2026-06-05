import { motion } from 'framer-motion';
import { Search, Compass, BarChart3, HelpCircle, LineChart, Award } from 'lucide-react';

const ProductManagement = () => {
  const pmSkills = [
    {
      icon: <Search className="w-5 h-5 text-emerald-400" />,
      title: 'User Research',
      desc: 'Conducting user interviews, building personas, and extracting pain points to understand what users actually experience.'
    },
    {
      icon: <Compass className="w-5 h-5 text-indigo-400" />,
      title: 'Product Thinking',
      desc: 'Translating problem statements into strategic roadmaps, identifying value propositions, and aligning technology with user needs.'
    },
    {
      icon: <BarChart3 className="w-5 h-5 text-amber-400" />,
      title: 'Market Analysis',
      desc: 'Sizing market opportunities, conducting competitor benchmarks, and finding product-market fit parameters.'
    },
    {
      icon: <HelpCircle className="w-5 h-5 text-emerald-400" />,
      title: 'Problem Discovery',
      desc: 'Defining core customer problems, mapping user journeys, and separating actual user issues from secondary symptoms.'
    },
    {
      icon: <LineChart className="w-5 h-5 text-indigo-400" />,
      title: 'Data-Driven Decisions',
      desc: 'Formulating hypotheses, setting product success metrics (KPIs), and tracking experiments to guide iterative releases.'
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
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 90 }
    }
  };

  return (
    <section id="product-management" className="relative py-24 border-t border-gray-900 bg-gray-950/40 overflow-hidden">
      {/* Ambient decorative blob */}
      <div className="absolute top-1/2 left-10 -translate-y-1/2 w-80 h-80 rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Section Title */}
        <div className="flex flex-col mb-16">
          <span className="text-xs font-semibold text-indigo-400 uppercase tracking-widest mb-2">
            Scholar & Strategist
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">
            Product Management Journey
          </h2>
          <div className="w-12 h-1 bg-indigo-500 mt-3 rounded-full"></div>
        </div>

        {/* Top Banner - PayPal Academy Scholar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="p-6 md:p-8 rounded-2xl border border-indigo-500/20 bg-indigo-500/5 backdrop-blur-md mb-12 flex flex-col md:flex-row gap-6 items-center"
        >
          <div className="p-4 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 shrink-0">
            <Award className="w-10 h-10" />
          </div>
          <div>
            <div className="inline-block px-3 py-1 rounded bg-indigo-500/20 text-indigo-300 text-[10px] font-bold uppercase tracking-widest mb-3">
              PayPal Career Academy Scholar
            </div>
            <h3 className="font-display text-xl md:text-2xl font-bold text-gray-100 mb-2">
              Selected Top 51 Among 17,000+ Applicants
            </h3>
            <p className="text-gray-400 text-sm md:text-base font-light leading-relaxed">
              Actively learning product strategy, user research, problem discovery, product thinking, business metrics, experimentation, and customer-centric product development from leading industry managers.
            </p>
          </div>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {pmSkills.map((skill, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="p-6 rounded-2xl glass glass-hover border border-gray-900/60 flex flex-col h-full group"
            >
              <div className="flex items-center gap-3.5 mb-4">
                <div className="p-2.5 rounded-xl bg-gray-900 border border-gray-800 group-hover:border-indigo-500/20 transition-colors">
                  {skill.icon}
                </div>
                <h4 className="font-display font-semibold text-gray-100 group-hover:text-indigo-300 transition-colors">
                  {skill.title}
                </h4>
              </div>
              <p className="text-gray-400 text-xs md:text-sm font-light leading-relaxed mt-2">
                {skill.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProductManagement;
