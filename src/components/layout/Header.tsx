import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Flower2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Início', href: '/' },
    { name: 'Sobre', href: '/sobre' },
    { name: 'Abordagens', href: '/abordagens' },
    { name: 'Contato', href: '/contato' },
  ];

  return (
    <header className="bg-white/90 backdrop-blur-md sticky top-0 z-40 shadow-sm">
      <div className="container-custom">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-2 text-primary-600 font-serif font-bold text-2xl">
            <Flower2 size={32} />
            <span>Florescer</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "text-secondary-700 hover:text-primary-600 font-medium transition-colors",
                  location.pathname === link.href && "text-primary-600 border-b-2 border-primary-600"
                )}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <a href="https://wa.me/5511958466983" target="_blank" className="btn-primary py-2 px-6 text-base">
              Agendar Consulta
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-secondary-900 focus:outline-none"
              aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-secondary-100 animate-in slide-in-from-top duration-300">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "block px-3 py-4 text-base font-medium text-secondary-700 hover:text-primary-600 hover:bg-secondary-50",
                  location.pathname === link.href && "text-primary-600 bg-secondary-50"
                )}
              >
                {link.name}
              </Link>
            ))}
            <div className="px-3 py-4">
              <a 
                href="https://wa.me/5511958466983" 
                target="_blank" 
                className="w-full btn-primary"
              >
                Agendar Consulta
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
