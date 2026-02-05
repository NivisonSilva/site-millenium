import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY_INFO, generateWhatsAppLink } from '../constants';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#' },
    { name: 'Serviços', href: '#servicos' },
    { name: 'Contato', href: '#contato' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-millennium-black/90 backdrop-blur-lg shadow-lg py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <img
            src={COMPANY_INFO.logoIcon}
            alt={COMPANY_INFO.name}
            className="h-10 w-auto group-hover:scale-105 transition-transform duration-300"
          />
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight text-white leading-none">
              {COMPANY_INFO.name}
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-millennium-red font-semibold">
              {COMPANY_INFO.slogan}
            </span>
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex gap-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-gray-300 hover:text-white relative group py-2"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-millennium-red transition-all duration-300 group-hover:w-full"></span>
                </a>
              </li>
            ))}
          </ul>
          <a
            href={generateWhatsAppLink("Olá! Gostaria de saber mais sobre seus serviços.")}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2 bg-millennium-red text-white text-sm font-bold rounded-full hover:bg-white hover:text-millennium-black transition-all duration-300 shadow-[0_0_15px_rgba(196,30,58,0.3)] hover:shadow-[0_0_20px_rgba(255,255,255,0.4)]"
          >
            Fale Conosco
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 bg-millennium-black/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center gap-8 transition-transform duration-300 md:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <button
          className="absolute top-6 right-6 text-white"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <X size={32} />
        </button>
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-2xl font-bold text-white hover:text-millennium-red transition-colors"
          >
            {link.name}
          </a>
        ))}
        <a
          href={generateWhatsAppLink("Olá! Gostaria de saber mais sobre seus serviços.")}
          target="_blank"
          rel="noopener noreferrer"
          className="px-8 py-3 bg-millennium-red text-white text-lg font-bold rounded-full mt-4"
        >
          WhatsApp
        </a>
      </div>
    </nav>
  );
};