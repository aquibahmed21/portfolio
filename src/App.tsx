import { Suspense, lazy } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';

const Experience = lazy(() => import('./components/Experience'));
const Projects = lazy(() => import('./components/Projects'));
const Skills = lazy(() => import('./components/Skills'));
const Contact = lazy(() => import('./components/Contact'));

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <Suspense fallback={null}>
          <Experience />
          <Projects />
          <Skills />
          <Contact />
        </Suspense>
      </main>
      <footer className="border-t border-white/[0.06] py-8">
        <div className="container-x flex flex-col items-center justify-between gap-2 text-sm text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Aquib Ahmed.</p>
          <p>Bengaluru, India</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
