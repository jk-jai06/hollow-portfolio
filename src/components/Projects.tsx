import { motion } from 'framer-motion'
import gothicBg from '../assets/10423.jpg'

const projects = [
  {
    title: 'Landslide Prediction System',
    description: 'ML-based system to predict landslide risk using sensor data and terrain analysis. Built as part of my thesis research.',
    tags: ['Python', 'Machine Learning', 'IoT'],
    link: '#',
  },
  {
    title: 'Portfolio Website',
    description: 'This very website — a dark fantasy themed portfolio built with React, Tailwind and Framer Motion.',
    tags: ['React', 'TypeScript', 'Tailwind'],
    link: '#',
  },
  {
    title: 'DSA Visualizer',
    description: 'Interactive visualizer for common data structures and algorithms. Helps beginners understand sorting and graph traversal.',
    tags: ['JavaScript', 'Canvas API'],
    link: '#',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">

      <div className="absolute inset-0 pointer-events-none">
        <img src={gothicBg} alt="" className="w-full h-full object-cover opacity-15" style={{ mixBlendMode: 'luminosity' }} />
      </div>

      <div className="max-w-4xl w-full relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-xs tracking-[0.4em] uppercase text-white/30 mb-4">What I've built</p>
          <h2 style={{ fontFamily: "'Cinzel', serif" }} className="text-5xl font-bold uppercase tracking-wider mb-4 glow-soft">Projects</h2>
          <div className="w-16 h-px bg-white/20 mb-16"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ borderColor: 'rgba(255,255,255,0.3)' }}
              className="border border-white/10 p-8 flex flex-col gap-4"
            >
              <h3 style={{ fontFamily: "'Cinzel', serif" }} className="text-lg font-bold uppercase tracking-wider text-white/90">{project.title}</h3>
              <p className="text-white/50 leading-relaxed flex-1">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-xs px-3 py-1 border border-white/20 text-white/40 tracking-wider">{tag}</span>
                ))}
              </div>
              <a href={project.link} className="text-xs tracking-widest uppercase text-white/30 hover:text-white transition-colors duration-300">View Project →</a>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}