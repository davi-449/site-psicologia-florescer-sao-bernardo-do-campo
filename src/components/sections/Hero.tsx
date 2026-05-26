import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-[90vh] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1557862921-3e14051b9de1"
          alt="Consultório aconchegante da Psicologia Florescer"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="max-w-2xl animate-in fade-in slide-in-from-left duration-1000">
          <span className="inline-block px-4 py-1 rounded-full bg-primary-100 text-primary-700 font-bold text-sm mb-6 uppercase tracking-wider">
            Bem-vindo à Psicologia Florescer
          </span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-secondary-900 leading-tight mb-6">
            Cuide da sua <span className="text-primary-600">saúde mental</span>
          </h1>
          <p className="text-xl text-secondary-700 mb-10 leading-relaxed">
            Encontre um espaço seguro e acolhedor para explorar suas emoções, 
            superar desafios e florescer na sua melhor versão. Atendimento especializado em São Bernardo do Campo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="https://wa.me/5511958466983" target="_blank" className="btn-primary flex items-center justify-center gap-2">
              Agende sua Consulta <ArrowRight size={20} />
            </a>
            <a href="#sobre" className="bg-white border-2 border-primary-500 text-primary-600 font-bold py-3 px-8 rounded-full transition-all duration-300 hover:bg-primary-50 inline-block text-center shadow-md">
              Saiba Mais
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
