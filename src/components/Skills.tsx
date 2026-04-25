import { motion } from 'framer-motion'
import gothicBg from '../assets/10423.jpg'

const skills = [
  { category: 'Languages', items: ['Python', 'JavaScript', 'TypeScript', 'C', 'Java'] },
  { category: 'Frontend', items: ['React', 'Tailwind CSS', 'HTML', 'CSS', 'Framer Motion'] },
  { category: 'Backend', items: ['Node.js', 'Express', 'REST APIs'] },
  { category: 'Tools & Others', items: ['Git', 'GitHub', 'VS Code', 'Linux', 'MongoDB'] },
  { category: 'AI & ML', items: ['Scikit-learn', 'TensorFlow', 'Keras', 'Pandas', 'NumPy'] },
]

export default function Skills() {
  return (
    <section id="skills" className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">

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
          <p className="text-xs tracking-[0.4em] uppercase text-white/30 mb-4">What I work with</p>
          <h2 style={{ fontFamily: "'Cinzel', serif" }} className="text-6xl font-bold uppercase tracking-wider mb-4 glow-soft">Skills</h2>
          <div className="w-16 h-px bg-white/20 mb-16"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {skills.map((group, groupIndex) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: groupIndex * 0.1 }}
              viewport={{ once: true }}
            >
              <h3 style={{ fontFamily: "'Cinzel', serif" }} className="text-sm tracking-[0.3em] uppercase text-white/40 mb-5">{group.category}</h3>
              <div className="flex flex-wrap gap-3">
                {group.items.map((skill, skillIndex) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: groupIndex * 0.1 + skillIndex * 0.05 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05 }}
                    className="px-4 py-2 border border-white/10 text-base text-white/60 tracking-wider hover:border-white/40 hover:text-white transition-colors duration-300 cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}