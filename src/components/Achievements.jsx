import { motion } from 'framer-motion';
import { Award, Trophy, Medal } from 'lucide-react';

const Achievements = () => {
  const achievements = [
    {
      icon: <Award className="w-5 h-5 text-indigo-400" />,
      title: 'PayPal Career Academy Scholar',
      sub: 'Top 51 Selected from 17,000+ Applicants',
      desc: 'Selected for a selective industry mentorship program, receiving hands-on training in product management, backend architectures, scaling systems, and software strategy directly from PayPal executives.',
      badgeColor: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20'
    },
    {
      icon: <Trophy className="w-5 h-5 text-emerald-400" />,
      title: 'Semi-Finalist',
      sub: 'Economic Times Gen AI Hackathon',
      desc: 'Pitched an innovative GenAI application and finished as a semi-finalist among thousands of student and professional teams nationwide.',
      badgeColor: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20'
    },
    {
      icon: <Medal className="w-5 h-5 text-amber-400" />,
      title: 'Runners-Up',
      sub: 'Creatathon 2024 (Intra College)',
      desc: 'Secured 2nd place in an intensive college hackathon by rapidly prototyping and developing a full-stack web application within the given 24-hour limit.',
      badgeColor: 'bg-amber-500/10 text-amber-300 border-amber-500/20'
    }
  ];

  return (
    <section id="achievements" className="relative py-24 border-t border-gray-900 bg-gray-950/20 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute right-1/4 top-1/4 w-[350px] h-[350px] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 md:px-8">
        {/* Section Title */}
        <div className="flex flex-col mb-16 items-center text-center">
          <span className="text-xs font-semibold text-emerald-400 uppercase tracking-widest mb-2">
            Milestones
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">
            Key Achievements
          </h2>
          <div className="w-12 h-1 bg-indigo-500 mt-3 rounded-full"></div>
        </div>

        {/* Timeline container */}
        <div className="relative border-l border-gray-800 ml-4 md:ml-6 space-y-12">
          {achievements.map((ach, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative pl-8 md:pl-10"
            >
              {/* Node Icon */}
              <div className="absolute -left-[17px] top-0 w-8 h-8 rounded-full bg-gray-950 border border-gray-800 flex items-center justify-center shadow-md shadow-black/80 z-10 group-hover:border-indigo-500/30">
                {ach.icon}
              </div>

              {/* Achievement Content Card */}
              <div className="p-6 rounded-2xl glass hover:border-gray-800 transition-all duration-300 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-indigo-500/5 to-transparent blur-md rounded-full pointer-events-none" />
                
                <span className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest mb-3 border ${ach.badgeColor}`}>
                  {idx === 0 ? 'Scholarship' : idx === 1 ? 'National Hackathon' : 'College Hackathon'}
                </span>
                
                <h3 className="font-display text-lg md:text-xl font-bold text-gray-100 group-hover:text-indigo-300 transition-colors">
                  {ach.title}
                </h3>
                
                <h4 className="text-sm text-gray-400 font-medium mt-1">
                  {ach.sub}
                </h4>
                
                <p className="text-gray-400 text-xs md:text-sm font-light leading-relaxed mt-4">
                  {ach.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
