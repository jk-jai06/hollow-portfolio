import { motion } from 'framer-motion'
import gothicBg from '../assets/10423.jpg'

export default function About() {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">

      <div className="absolute inset-0 pointer-events-none">
        <img src={gothicBg} alt="" className="w-full h-full object-cover opacity-15" style={{ mixBlendMode: 'luminosity' }} />
      </div>

      <div className="max-w-4xl w-full grid md:grid-cols-2 gap-16 items-center relative z-10">

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-xs tracking-[0.4em] uppercase text-white/30 mb-4">Who I am</p>
          <h2 style={{ fontFamily: "'Cinzel', serif" }} className="text-5xl font-bold uppercase tracking-wider mb-6 glow-soft">About Me</h2>
          <div className="w-16 h-px bg-white/20 mb-8"></div>
          <p className="text-white/60 leading-relaxed mb-4">I'm Jaisnav Krishna, a Computer Science student at Chennai Institute of Technology with a deep passion for building things — from clean web interfaces to intelligent systems.</p>
          <p className="text-white/60 leading-relaxed mb-4">Currently focused on full stack development, machine learning, and competitive programming. I love solving hard problems and turning ideas into real products.</p>
          <p className="text-white/60 leading-relaxed">When I'm not coding, I'm exploring game design, reading about AI research, or grinding LeetCode problems.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-col gap-6"
        >
          {[
            { label: 'Name', value: 'Jaisnav Krishna H S' },
            { label: 'Role', value: 'Full Stack Developer' },
            { label: 'Education', value: 'B.E Computer Science' },
            { label: 'Location', value: 'Coimbatore, India' },
            { label: 'Status', value: 'Open to Opportunities' },
          ].map((item) => (
            <div key={item.label} className="flex flex-col border-b border-white/10 pb-4">
              <span className="text-xs tracking-widest uppercase text-white/30 mb-1">{item.label}</span>
              <span style={{ fontFamily: "'Cinzel', serif" }} className="text-base text-white/80">{item.value}</span>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}