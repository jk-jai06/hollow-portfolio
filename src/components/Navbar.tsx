import { motion } from 'framer-motion'

export default function Navbar() {
  const links = [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="fixed top-0 w-full py-4 px-10 flex justify-between items-center z-50 bg-black/80 backdrop-blur-sm border-b border-white/10"
    >
      <span style={{ fontFamily: "'Cinzel', serif" }} className="text-xl font-bold tracking-widest uppercase">JK</span>
      <ul className="flex gap-8">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} style={{ fontFamily: "'Cinzel', serif" }} className="text-sm tracking-widest uppercase text-white/70 hover:text-white transition-colors duration-300">{link.label}</a>
          </li>
        ))}
      </ul>
    </motion.nav>
  )
}