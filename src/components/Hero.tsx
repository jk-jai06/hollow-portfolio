import { motion } from 'framer-motion'
import gothicBg from '../assets/10423.jpg'
import ornament from '../assets/43445.jpg'

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex flex-col items-center justify-center text-center px-4 relative overflow-hidden">

      <div className="absolute inset-0 pointer-events-none">
        <img src={gothicBg} alt="" className="w-full h-full object-cover opacity-25" style={{ mixBlendMode: 'luminosity' }} />
      </div>

      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(100,140,255,0.07) 0%, transparent 70%)'
      }}></div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-xs tracking-[0.5em] uppercase text-white/30"
        style={{ marginBottom: '16px' }}
      >
        Welcome to my world
      </motion.p>

      <motion.h1
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1, delay: 0.4 }}
  style={{ fontFamily: "'Cinzel', serif", fontSize: 'clamp(2.5rem, 6vw, 6rem)', marginBottom: '16px', width: '100%', maxWidth: '90vw' }}
  className="font-black tracking-widest uppercase glow-text leading-none text-center"
>
  Jaisnav Krishna
</motion.h1>

      <motion.div
        initial={{ opacity: 0, scaleX: 0.5 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="pointer-events-none"
        style={{ width: 'min(900px, 85vw)', height: '90px', overflow: 'hidden', position: 'relative', marginBottom: '24px' }}
      >
        <img src={ornament} alt="" style={{
          position: 'absolute',
          width: 'min(2700px, 255vw)',
          top: '-18px',
          left: '50%',
          transform: 'translateX(-50%)',
          filter: 'invert(1) brightness(0.8)',
          mixBlendMode: 'screen',
        }} />
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.0 }}
        style={{ fontFamily: "'Cinzel', serif", marginBottom: '16px' }}
        className="text-sm tracking-[0.3em] uppercase text-white/50"
      >
        Full Stack Developer & CSE Student
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="max-w-lg text-white/40 text-sm leading-relaxed"
        style={{ marginBottom: '40px' }}
      >
        Crafting digital experiences from the depths of code.
        Passionate about Data Structures, Machine Learning, and AI.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.4 }}
        className="flex gap-6"
      >
        <a href="#projects" style={{ fontFamily: "'Cinzel', serif" }} className="px-6 py-3 border border-white/30 text-xs tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-300">View Projects</a>
        <a href="#contact" style={{ fontFamily: "'Cinzel', serif" }} className="px-6 py-3 text-xs tracking-widest uppercase text-white/40 hover:text-white transition-colors duration-300">Contact Me</a>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none" style={{
        background: 'linear-gradient(to bottom, transparent, #050508)'
      }}></div>

    </section>
  )
}