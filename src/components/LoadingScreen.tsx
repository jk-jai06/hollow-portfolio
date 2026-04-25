import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import knight from '../assets/knight.png'

export default function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(false), 4000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: '#050508',
            zIndex: 9999,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: 'clamp(1.5rem, 4vw, 3rem)',
              color: '#e8e0d0',
              letterSpacing: '0.4em',
              textTransform: 'uppercase',
              marginBottom: '60px',
              textShadow: '0 0 20px rgba(150,200,255,0.4), 0 0 40px rgba(150,200,255,0.2)',
            }}
          >
            Jaisnav Krishna
          </motion.h1>

          {/* Walking scene */}
          <div style={{
            position: 'relative',
            width: '100%',
            height: '140px',
            marginBottom: '40px',
          }}>

            {/* Ground line */}
            <div style={{
              position: 'absolute',
              bottom: '20px',
              left: 0,
              right: 0,
              height: '1px',
              background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.15), transparent)',
            }} />

            {/* Knight running across screen */}
            <motion.div
              initial={{ x: '-10vw' }}
              animate={{ x: '110vw' }}
              transition={{ duration: 3.5, ease: 'linear', delay: 0.3 }}
              style={{
                position: 'absolute',
                bottom: '21px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              {/* Bobbing + leg swing animation */}
              <motion.div
                animate={{ y: [0, -6, 0, -6, 0] }}
                transition={{ duration: 0.4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <img
                  src={knight}
                  alt="knight"
                  style={{
                    width: '60px',
                    height: 'auto',
                    filter: 'brightness(1.2) drop-shadow(0 0 8px rgba(150,200,255,0.6))',
                  }}
                />
              </motion.div>

              {/* Glow under feet */}
              <motion.div
                animate={{ opacity: [0.3, 0.7, 0.3], scaleX: [0.8, 1.2, 0.8] }}
                transition={{ duration: 0.4, repeat: Infinity }}
                style={{
                  width: '30px',
                  height: '6px',
                  background: 'rgba(150,200,255,0.4)',
                  borderRadius: '50%',
                  filter: 'blur(4px)',
                  marginTop: '-4px',
                }}
              />
            </motion.div>

          </div>

          {/* Progress bar */}
          <div style={{
            width: '200px',
            height: '1px',
            background: 'rgba(255,255,255,0.1)',
            position: 'relative',
            overflow: 'hidden',
          }}>
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 3.5, ease: 'easeInOut', delay: 0.3 }}
              style={{
                height: '100%',
                background: 'rgba(150,200,255,0.6)',
                boxShadow: '0 0 8px rgba(150,200,255,0.8)',
              }}
            />
          </div>

          {/* Loading text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: '10px',
              color: 'rgba(255,255,255,0.3)',
              letterSpacing: '0.4em',
              textTransform: 'uppercase',
              marginTop: '16px',
            }}
          >
            Entering the kingdom
          </motion.p>

        </motion.div>
      )}
    </AnimatePresence>
  )
}