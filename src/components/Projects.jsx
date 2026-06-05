import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Check, Layers } from 'lucide-react';

const GithubIcon = () => (
  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

const Projects = () => {
  const [filter, setFilter] = useState('all');

  const categories = [
    { name: 'All Projects', id: 'all' },
    { name: 'AI & ML', id: 'ai-ml' },
    { name: 'Full Stack', id: 'fullstack' },
  ];

  const projectsData = [
    {
      id: 1,
      title: 'AI-Based Dropout Prediction and Counselling System',
      category: 'ai-ml',
      description: 'An intelligent platform to identify students at risk of dropping out by analyzing academic and behavioral patterns, generating early warning insights and offering counseling recommendations.',
      features: [
        'Student risk prediction & profiling',
        'Academic performance tracking',
        'Behavioral pattern analysis',
        'Early intervention alerts',
        'Counselor guidance recommendations'
      ],
      techStack: ['PostgreSQL', 'Python', 'ReactJS', 'FastAPI', 'XGBoost', 'Render'],
      githubUrl: 'https://github.com/Gnanapprakash514/AI_Dropout_Prediction',
    },
    {
      id: 2,
      title: 'AI-Based Money Mentor',
      category: 'ai-ml',
      description: 'An intelligent automated financial advisor that tracks spending patterns, provides real-time budget forecasting, and outputs personalized savings recommendations using LLM agents.',
      features: [
        'Multi-agent expense analysis',
        'Automated budget analysis',
        'Personalized savings insights',
        'Financial behavior recommendations',
        'Smart interactive interface'
      ],
      techStack: ['CrewAI', 'Grok API', 'Python', 'FastAPI', 'ReactJS', 'Render'],
      githubUrl: 'https://github.com/Gnanapprakash514/AI_money_mentor',
    },
    {
      id: 3,
      title: 'Data Analysis Dashboard',
      category: 'fullstack',
      description: 'A comprehensive, web-based data workspace allowing users to upload CSVs/Excel files, automate cleaning, execute anomaly detection algorithms, and generate interactive visual reports.',
      features: [
        'Secure dataset upload pipeline',
        'Automated data cleaning & profiling',
        'Outlier & anomaly detection',
        'Dynamic visualization charts',
        'Automated reports exports'
      ],
      techStack: ['Streamlit', 'FastAPI', 'MySQL', 'Docker'],
      githubUrl: 'https://github.com/Gnanapprakash514/data-analysis-dashboard',
    }
  ];

  const filteredProjects = filter === 'all' 
    ? projectsData 
    : projectsData.filter(p => p.category === filter);

  return (
    <section id="projects" className="relative py-24 border-t border-gray-900 bg-gray-950/20 overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute left-1/3 top-1/4 w-[400px] h-[400px] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <span className="text-xs font-semibold text-emerald-400 uppercase tracking-widest mb-2 block">
              My Work
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">
              Featured Projects
            </h2>
            <div className="w-12 h-1 bg-indigo-500 mt-3 rounded-full"></div>
          </div>

          {/* Project Filters */}
          <div className="flex items-center gap-2 p-1.5 rounded-full bg-gray-900 border border-gray-800/80 w-fit self-start md:self-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 ${
                  filter === cat.id
                    ? 'bg-gradient-to-r from-indigo-600 to-emerald-600 text-white shadow-md'
                    : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="rounded-2xl glass p-6 md:p-8 flex flex-col justify-between border border-gray-900 hover:border-indigo-500/20 group relative overflow-hidden h-full"
              >
                {/* Accent glow corner */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 blur-2xl rounded-full" />
                
                <div>
                  {/* Category icon */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest flex items-center gap-1.5">
                      <Layers className="w-4.5 h-4.5 text-emerald-400" />
                      {project.category === 'ai-ml' ? 'AI / Machine Learning' : 'Full Stack & Analytics'}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-xl md:text-2xl font-bold text-gray-100 mb-4 group-hover:text-indigo-300 transition-colors">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 text-sm md:text-base mb-6 font-light leading-relaxed">
                    {project.description}
                  </p>

                  {/* Features Bullet List */}
                  <div className="space-y-2 mb-6">
                    {project.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2 text-xs text-gray-300">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span className="font-light">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack and CTAs Footer */}
                <div className="mt-8 pt-6 border-t border-gray-900">
                  {/* Tech stack labels */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded bg-gray-900 text-[10px] font-semibold text-gray-400 border border-gray-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full text-center px-4 py-2.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-indigo-600 to-emerald-600 text-white flex items-center justify-center gap-1.5 hover:shadow-lg hover:shadow-indigo-500/20 hover:scale-[1.01] active:scale-[0.99] transition-all duration-300"
                    >
                      <GithubIcon />
                      View Code Repository
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
