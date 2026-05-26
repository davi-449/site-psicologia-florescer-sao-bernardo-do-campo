import React from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Ana Paula M.",
    text: "O atendimento na Florescer mudou minha perspectiva de vida. Sinto-me muito mais segura e confiante para lidar com meus desafios.",
    stars: 5
  },
  {
    name: "Ricardo S.",
    text: "Excelente profissional. O ambiente é muito tranquilo e passa uma paz incrível. Recomendo a todos em SBC.",
    stars: 5
  },
  {
    name: "Juliana F.",
    text: "Encontrei aqui o apoio que precisava para tratar minha ansiedade. A abordagem é muito humana e cuidadosa.",
    stars: 5
  }
];

const SocialProof: React.FC = () => {
  return (
    <section className="section-padding bg-white overflow-hidden">
      <div className="container-custom">
        <div className="text-center mb-16">
          <div className="flex justify-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={28} className="fill-yellow-400 text-yellow-400" />
            ))}
          </div>
          <h2 className="text-4xl font-serif font-bold text-secondary-900 mb-4">
            145 avaliações 5 estrelas
          </h2>
          <p className="text-lg text-secondary-600">A satisfação dos nossos pacientes é o nosso maior orgulho.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <div key={index} className="bg-secondary-50 p-8 rounded-2xl relative">
              <Quote className="absolute top-4 right-4 text-primary-200" size={48} />
              <div className="flex gap-1 mb-4">
                {[...Array(t.stars)].map((_, i) => (
                  <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-secondary-800 italic mb-6 leading-relaxed">"{t.text}"</p>
              <p className="font-bold text-secondary-900">— {t.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
