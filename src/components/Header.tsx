import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';
import logo from '../images/logo.svg';

const Header = () =>
{
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // Scroll progress is written straight to the DOM so scrolling never re-renders the header.
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() =>
  {
    let frame = 0;
    const update = () =>
    {
      frame = 0;
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalScroll > 0 ? (window.scrollY / totalScroll) * 100 : 0;
      if (progressRef.current) progressRef.current.style.width = `${progress}%`;
    };
    const handleScroll = () =>
    {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () =>
    {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95">
      <div className="h-1 bg-gray-100">
        <div
          ref={progressRef}
          className="h-full bg-blue-500"
          style={ { width: '0%' } }
        />
      </div>
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <a href="#home" className="text-2xl font-bold text-gray-800 flex items-center">
            <img
              src={ logo }
              alt=""
              width={ 32 }
              height={ 32 }
              className="w-8 h-8 mr-2 inline rounded-md"
            />
            <span className="inline">Aquib Ahmed</span>
          </a>

          {/* Desktop Navigation */ }
          <div className="hidden md:flex items-center space-x-8">
            { navItems.map((item) => (
              <a
                key={ item.label }
                href={ item.href }
                className="text-gray-600 hover:text-blue-500 transition-colors"
              >
                { item.label }
              </a>
            )) }
            <div className="flex items-center space-x-4">
              <a href="https://github.com/aquibahmed21" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-blue-500">
                <Github size={ 20 } />
              </a>
              <a href="https://www.linkedin.com/in/aquibahmed21/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-blue-500">
                <Linkedin size={ 20 } />
              </a>
              <a href="mailto:aquibahmed21@gmail.com" className="text-gray-600 hover:text-blue-500">
                <Mail size={ 20 } />
              </a>
            </div>
          </div>

          {/* Mobile Menu Button */ }
          <button
            className="md:hidden text-gray-600"
            onClick={ () => setIsMenuOpen(!isMenuOpen) }
          >
            { isMenuOpen ? <X size={ 24 } /> : <Menu size={ 24 } /> }
          </button>
        </div>

        {/* Mobile Navigation */ }
        { isMenuOpen && (
          <div className="md:hidden mt-4 pb-4">
            { navItems.map((item) => (
              <a
                key={ item.label }
                href={ item.href }
                className="block py-2 text-gray-600 hover:text-blue-500"
                onClick={ () => setIsMenuOpen(false) }
              >
                { item.label }
              </a>
            )) }
            <div className="flex items-center space-x-4 mt-4">
              <a href="https://github.com/aquibahmed21" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-blue-500">
                <Github size={ 20 } />
              </a>
              <a href="https://www.linkedin.com/in/aquibahmed21/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-blue-500">
                <Linkedin size={ 20 } />
              </a>
              <a href="mailto:aquibahmed21@gmail.com" className="text-gray-600 hover:text-blue-500">
                <Mail size={ 20 } />
              </a>
            </div>
          </div>
        ) }
      </nav>
    </header>
  );
};

export default Header;