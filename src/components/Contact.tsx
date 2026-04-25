import { motion } from 'framer-motion'
import gothicBg from '../assets/10423.jpg'

export default function Contact() {
  const links = [
    { label: 'GitHub', href: 'https://github.com/jk-jai06', value: 'github.com/jk-jai06' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/jaisnav-krishna-hs-50b37b313', value: 'linkedin.com/in/jaisnav-krishna-hs-50b37b313' },
    { label: 'LeetCode', href: 'https://leetcode.com/u/Jaisnav_Krishna_06/', value: 'leetcode.com/u/Jaisnav_Krishna_06' },
    { label: 'Email', href: 'mailto:jaisnavkrishna@email.com', value: 'jaisnavkrishna@email.com' },
  ]

  return (
    <section id="contact" className="min-h-screen flex items-center justify-center px-6 py-24 relative overflow-hidden">

      <div className="absolute inset-0 pointer-events-none">
        <img src={gothicBg} alt="" className="w-full h-full object-cover opacity-15" style={{ mixBlendMode: 'luminosity' }} />
      </div>

      <div className="max-w-2xl w-full text-center relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-xs tracking-[0.4em] uppercase text-white/30 mb-6">Get in touch</p>
          <h2 style={{ fontFamily: "'Cinzel', serif" }} className="text-6xl font-bold uppercase tracking-wider mb-6 glow-soft">Contact</h2>
          <div className="w-16 h-px bg-white/20 mx-auto mb-12"></div>
          <p className="text-white/50 text-lg leading-relaxed mb-16">
            I'm currently open to internships, collaborations, and interesting projects.
            Feel free to reach out through any of the links below.
          </p>
        </motion.div>

        <div className="flex flex-col gap-6 items-center mb-4">
          {links.map((item, index) => (
            <motion.a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-8 border border-white/10 px-8 py-6 w-full max-w-lg hover:border-white/40 transition-all duration-300 group"
            >
              <span style={{ fontFamily: "'Cinzel', serif" }} className="text-sm tracking-widest uppercase text-white/30 w-24 text-left group-hover:text-white/60 transition-colors duration-300">{item.label}</span>
              <span className="text-base text-white/60 group-hover:text-white transition-colors duration-300">{item.value}</span>
            </motion.a>
          ))}
        </div>

        <motion.a
          href="/resume.pdf"
          target="_blank"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.03 }}
          style={{ fontFamily: "'Cinzel', serif", marginTop: '48px', display: 'inline-block' }}
          className="px-10 py-5 border border-white/30 text-base tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-300"
        >Download Resume</motion.a>

        <p style={{ fontFamily: "'Cinzel', serif" }} className="text-white/20 text-xs tracking-widest uppercase mt-20">Built with React & Tailwind — Jaisnav Krishna © 2025</p>

      </div>
    </section>
  )
}