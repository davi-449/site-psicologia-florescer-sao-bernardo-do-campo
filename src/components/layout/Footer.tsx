import React from 'react';
import { Link } from 'react-router-dom';
import { Flower2, Mail, Phone, MapPin, Instagram, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary-900 text-secondary-100">
      <div className="container-custom py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 text-white font-serif font-bold text-2xl mb-6">
              <Flower2 size={32} className="text-primary-400" />
              <span>Florescer</span>
            </Link>
            <p className="text-secondary-400 mb-6">
              Apoio profissional e humanizado para o seu desenvolvimento emocional e saúde mental.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-primary-400 transition-colors"><Instagram size={24} /></a>
              <a href="#" className="hover:text-primary-400 transition-colors"><Facebook size={24} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Links Rápidos</h3>
            <ul className="space-y-4">
              <li><Link to="/" className="hover:text-primary-400 transition-colors">Início</Link></li>
              <li><Link to="/sobre" className="hover:text-primary-400 transition-colors">Sobre Nós</Link></li>
              <li><Link to="/abordagens" className="hover:text-primary-400 transition-colors">Abordagens</Link></li>
              <li><Link to="/contato" className="hover:text-primary-400 transition-colors">Contato</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-2">
            <h3 className="text-white font-bold text-lg mb-6">Contato & Localização</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="text-primary-400 shrink-0" size={20} />
                <span>Rua Municipal, 259 - Centro, São Bernardo do Campo - SP</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="text-primary-400 shrink-0" size={20} />
                <span>(11) 95846-6983</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="text-primary-400 shrink-0" size={20} />
                <span>contato@psicologiaflorescer.com.br</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-secondary-500 text-sm">
          <p>© {new Date().getFullYear()} Consultório de Psicologia Florescer. Todos os direitos reservados.</p>
          <p className="mt-4 md:mt-0">Desenvolvido com carinho por David Code.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
