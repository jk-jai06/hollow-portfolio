import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import LoadingScreen from './components/LoadingScreen'

function App() {
  return (
    <>
      <LoadingScreen />
      <div style={{ fontFamily: "'Crimson Text', serif" }} className="bg-[#050508] text-[#e8e0d0] min-h-screen">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Contact />
        </main>
      </div>
    </>
  )
}

export default App