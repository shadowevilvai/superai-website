import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Terminal, Zap, Menu, X } from 'lucide-react';

export default function Navbar({ isScrolledDown, theme, setTheme }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { to: '/', label: 'HOME' },
    { to: '/about', label: 'ABOUT US' },
    { to: '/team', label: 'TEAM' },
    { to: '/events', label: 'EVENTS' },
    { to: '/projects', label: 'PROJECTS' },
    { to: '/contact', label: 'CONTACT' },
  ];

  const handleThemeToggle = () => {
    setTheme(theme === 'cyber' ? 'hacker' : 'cyber');
    import('../utils/audio').then((m) => m.playSwitchSound());
  };

  return (
    <nav className={`fixed w-full z-50 top-0 backdrop-blur-xl border-b transition-all duration-300 ${
      isScrolledDown && !mobileMenuOpen ? '-translate-y-full' : 'translate-y-0'
    } ${
      theme === 'hacker' ? 'bg-black/80 border-[#00ff41]/20' : 'bg-[#020205]/70 border-white/5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 h-20 md:h-24 flex justify-between items-center">
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-3 md:gap-4 cursor-pointer hover:opacity-90 transition-opacity"
        >
          <img
            src="/team/SuperAI Logo 5 El.png"
            alt="SuperAI Club Logo"
            className="h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 rounded-xl object-contain bg-white p-0.5 shadow-[0_0_15px_rgba(0,240,255,0.15)]"
          />
          <span className={`font-bold text-base sm:text-lg tracking-[0.2em] ${theme === 'hacker' ? 'font-mono text-[#00ff41]' : 'font-orbitron'}`}>
            SUPER<span className={theme === 'hacker' ? 'text-[#008f11]' : 'text-gray-500'}>AI</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8 lg:space-x-10 text-xs font-semibold tracking-[0.15em] text-gray-400">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              data-text={link.label}
              className={`glitch-hover transition-colors duration-300 ${theme === 'hacker' ? 'hover:text-[#00ff41]' : 'hover:text-white'}`}
            >
              {link.label}
            </Link>
          ))}
          
          <a href="https://forms.gle/Eewu8oQ3kkMEt5ka7" target="_blank" rel="noreferrer" className="px-5 py-2 bg-cyber-blue text-black font-bold tracking-widest text-xs rounded-full hover:scale-105 transition-transform duration-300">
            JOIN US
          </a>
          
          {/* Theme Toggle */}
          <button 
            onClick={handleThemeToggle}
            className={`p-2 rounded-full border transition-all duration-300 flex items-center justify-center ${
              theme === 'hacker' 
                ? 'bg-[#00ff41]/10 border-[#00ff41] text-[#00ff41] shadow-[0_0_10px_#00ff41]' 
                : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
            }`}
            title="Toggle Vibe"
            aria-label="Toggle theme"
          >
            {theme === 'cyber' ? <Terminal size={16} /> : <Zap size={16} />}
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2.5">
          <button
            onClick={handleThemeToggle}
            className={`p-2 rounded-full border transition-all duration-300 flex items-center justify-center ${
              theme === 'hacker'
                ? 'bg-[#00ff41]/10 border-[#00ff41] text-[#00ff41] shadow-[0_0_10px_#00ff41]'
                : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
            }`}
            title="Toggle Vibe"
            aria-label="Toggle theme"
          >
            {theme === 'cyber' ? <Terminal size={16} /> : <Zap size={16} />}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="p-2 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className={`md:hidden border-t backdrop-blur-2xl px-6 py-6 flex flex-col gap-4 ${
          theme === 'hacker' ? 'bg-black/95 border-[#00ff41]/20' : 'bg-[#020205]/95 border-white/10'
        }`}>
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMobileMenuOpen(false)}
              className={`py-2 text-sm font-semibold tracking-[0.2em] border-b border-white/5 transition-colors ${
                theme === 'hacker' ? 'text-[#00ff41]/80 hover:text-[#00ff41]' : 'text-gray-300 hover:text-cyber-blue'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://forms.gle/Eewu8oQ3kkMEt5ka7"
            target="_blank"
            rel="noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-2 py-3 bg-cyber-blue text-black font-bold tracking-widest text-xs rounded-full text-center hover:opacity-90 transition-opacity"
          >
            JOIN US
          </a>
        </div>
      )}
    </nav>
  );
}
