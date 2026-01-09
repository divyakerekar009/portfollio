import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  const navItems = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Education', href: '#education', id: 'education' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Contact', href: '#contact', id: 'contact' }
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navHeight = 64; // Account for fixed navigation height
      const offsetTop = element.offsetTop - navHeight;

      // Close menu first, then scroll
      setIsOpen(false);

      // Small delay to ensure menu closes before scrolling
      setTimeout(() => {
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }, 150);
    } else {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;

      // Update navbar background based on scroll position
      setIsScrolled(scrollPosition > 50);

      // Update active section
      const sections = navItems.map(item => document.getElementById(item.id));
      const currentPosition = scrollPosition + 100;

      sections.forEach((section, index) => {
        if (section) {
          const { offsetTop, offsetHeight } = section;
          if (currentPosition >= offsetTop && currentPosition < offsetTop + offsetHeight) {
            setActiveSection(navItems[index].id);
          }
        }
      });
    };

    // Prevent body scroll when mobile menu is open
    if (isOpen) {
      // Store current scroll position
      const scrollY = window.scrollY;
      document.body.style.top = `-${scrollY}px`;
      document.body.classList.add('menu-open');
    } else {
      // Restore scroll position
      const scrollY = document.body.style.top;
      document.body.style.top = '';
      document.body.classList.remove('menu-open');
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY || '0', 10) * -1);
      }
    }

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      // Clean up on unmount
      document.body.classList.remove('menu-open');
      document.body.style.top = '';
    };
  }, [isOpen]);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 overflow-hidden ${
        isScrolled
          ? 'bg-slate-950/95 backdrop-blur-md shadow-2xl border-b border-cyan-500/30'
          : 'bg-slate-950/80 backdrop-blur-sm border-b border-white/10'
      }`}>
      <div className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-2xl xl:max-w-4xl 2xl:max-w-6xl mx-auto px-2 sm:px-3 md:px-4 lg:px-6 xl:px-8 overflow-hidden">
        <div className="flex items-center justify-between h-16 min-w-0">
          {/* Logo */}
          <div className="flex items-center flex-shrink-0 min-w-0">
            <button
              onClick={() => scrollToSection('home')}
              className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent hover:scale-105 transition-transform duration-200 truncate"
            >
              Divya
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1 xl:space-x-2 flex-shrink-0 min-w-0">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-4 py-2 text-sm font-medium transition-all duration-200 rounded-lg hover:scale-105 touch-manipulation ${
                  activeSection === item.id
                    ? 'text-cyan-300 bg-cyan-500/10 border border-cyan-400/50 shadow-lg'
                    : 'text-white/90 hover:text-cyan-300 hover:bg-white/10'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex-shrink-0">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="relative p-2 sm:p-3 text-white/90 hover:text-cyan-300 transition-all duration-200 rounded-lg hover:bg-white/10 touch-manipulation min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
            >
              <div className="relative w-6 h-6">
                <Menu className={`absolute inset-0 h-6 w-6 transition-all duration-300 ${
                  isOpen ? 'rotate-180 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'
                }`} />
                <X className={`absolute inset-0 h-6 w-6 transition-all duration-300 ${
                  isOpen ? 'rotate-0 scale-100 opacity-100' : '-rotate-180 scale-0 opacity-0'
                }`} />
              </div>
            </button>
          </div>
        </div>
      </div>
    </nav>

      {/* Mobile Menu Overlay */}
      <div className={`lg:hidden fixed inset-0 z-30 transition-opacity duration-300 ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}>
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />

        {/* Menu Panel */}
        <div className={`absolute top-0 right-0 w-full max-w-sm h-full bg-slate-950/95 backdrop-blur-md border-l border-cyan-500/30 shadow-2xl transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <div className="flex flex-col h-screen min-h-screen max-h-screen">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10 flex-shrink-0">
              <h3 className="text-xl font-bold text-white">Menu</h3>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 text-white/70 hover:text-cyan-300 hover:bg-white/10 rounded-lg transition-all duration-200"
                aria-label="Close menu"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Navigation Items */}
            <nav className="flex-1 px-6 py-6 overflow-y-auto">
              <div className="space-y-3">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`w-full p-4 text-left text-lg font-medium rounded-xl transition-all duration-200 touch-manipulation ${
                      activeSection === item.id
                        ? 'text-cyan-300 bg-cyan-500/10 border border-cyan-400/50 shadow-lg'
                        : 'text-white/90 hover:text-cyan-300 hover:bg-white/10 border border-transparent hover:border-cyan-300/50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{item.name}</span>
                      {activeSection === item.id && (
                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </nav>

            {/* Footer */}
            <div className="p-6 border-t border-white/10 flex-shrink-0">
              <div className="flex justify-center space-x-4 mb-4">
                <a href="mailto:divya@example.com" className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center text-white hover:scale-110 transition-transform duration-200">
                  📧
                </a>
                <a href="https://linkedin.com" className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white hover:scale-110 transition-transform duration-200">
                  💼
                </a>
                <a href="https://github.com" className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-white hover:scale-110 transition-transform duration-200">
                  💻
                </a>
              </div>
              <p className="text-center text-white/60 text-sm">
                Let's connect!
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigation;
