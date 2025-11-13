
import React, { useState, useEffect } from 'react';
import { GITHUB_ICON, LINKEDIN_ICON } from '../constants';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isMenuOpen]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <>
      <header className="sticky top-0 z-50 bg-dark-bg/80 backdrop-blur-sm">
        <div className="container mx-auto px-6 md:px-12">
          <nav className="flex items-center justify-between h-20">
            <a href="#" className="font-mono text-xl font-bold text-accent">Tan G.J.</a>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="font-mono text-medium-text hover:text-accent transition-colors duration-300"
                >
                  <span className="text-accent">/</span>{link.name.toLowerCase()}
                </a>
              ))}
            </div>

            {/* Mobile Nav Toggle */}
            <div className="md:hidden">
              <button onClick={toggleMenu} className="text-accent" aria-label="Toggle menu">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {isMenuOpen ? <line x1="18" y1="6" x2="6" y2="18"></line> : <line x1="3" y1="12" x2="21" y2="12"></line>}
                  {isMenuOpen ? <line x1="6" y1="6" x2="18" y2="18"></line> : <line x1="3" y1="6" x2="21" y2="6"></line>}
                  {isMenuOpen ? null : <line x1="3" y1="18" x2="21" y2="18"></line>}
                </svg>
              </button>
            </div>
          </nav>
        </div>
        
        <div className="container mx-auto px-6 md:px-12 py-24 md:py-32">
          <div className="max-w-3xl">
            <h1 className="font-mono text-4xl md:text-6xl font-bold text-light-text mb-4">
              Tan Guo Jing
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-medium-text mb-6">
              Backend Developer
            </h2>
            <p className="text-lg text-medium-text max-w-xl mb-8">
              Crafting secure, scalable, and robust backend systems.
            </p>
            <div className="flex items-center space-x-6">
              <a href="#contact" className="bg-accent text-dark-bg font-bold py-3 px-6 rounded hover:bg-accent-hover transition-all duration-300 transform hover:-translate-y-1">
                Contact Me
              </a>
              <a href="https://github.com/DIVlNE" target="_blank" rel="noopener noreferrer" className="text-medium-text hover:text-accent transition-colors duration-300" aria-label="View my GitHub profile">
                {GITHUB_ICON}
              </a>
              <a href="https://sg.linkedin.com/in/tan-guo-jing" target="_blank" rel="noopener noreferrer" className="text-medium-text hover:text-accent transition-colors duration-300" aria-label="View my LinkedIn profile">
                {LINKEDIN_ICON}
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-40 bg-dark-bg flex flex-col items-center justify-center transition-opacity duration-300 md:hidden ${isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <nav className="flex flex-col items-center space-y-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="font-mono text-2xl text-medium-text hover:text-accent transition-colors duration-300"
              onClick={toggleMenu} // Close menu on click
            >
              <span className="text-accent">/</span>{link.name.toLowerCase()}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
};

export default Header;
