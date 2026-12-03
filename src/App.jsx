import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Orbit from './components/Orbit'
import Reveal from './components/Reveal'
import BackToTop from './components/BackToTop'
import ChatWidget from './components/ChatWidget'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Reveal><About /></Reveal>
         <Reveal><Orbit /></Reveal>
        <Reveal><Experience /></Reveal>
        <Reveal><Projects /></Reveal>
        <Reveal><Skills /></Reveal>
        <Reveal><Contact /></Reveal>
        </main>
            <BackToTop />
      <ChatWidget />
    </>
  )
}

export default App