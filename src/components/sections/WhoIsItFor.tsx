import React from 'react';
import { ShieldAlert, Moon, Zap, Smile } from 'lucide-react';

const issues = [
  {
    title: "Ansiedade",
    description: "Lidar com a preocupação excessiva, palpitações e o medo constante do futuro.",
    icon: Zap
  },
  {
    title: "Depressão",
    description: "Superar a tristeza profunda, a falta de ânimo e o desinteresse por atividades.",
    icon: ShieldAlert
  },
  {
    title: "Insônia e Estresse",
    description: "Encontrar equilíbrio para lidar com a rotina e melhorar a qualidade do sono.",
    icon: Moon
  },
  {
    title: "Autoconhecimento",
    description: "Entender seus padrões de comportamento e fortalecer sua autoestima.",
    icon: Smile
  }
];

const WhoIsItFor: React.FC = () => {
  return (
    <section className="section-padding bg-primary-900 text-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-serif font-bold mb-8">
              Para Quem é a Terapia?
            </h2>
            <p className="text-xl text-primary-100 mb-10 leading-relaxed">
              A terapia é um investimento em você mesmo. Não é preciso estar em crise para procurar ajuda; 
              ela é fundamental para quem deseja viver com mais leveza, consciência e equilíbrio emocional.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {issues.map((issue, index) => (
                <div key={index} className="flex gap-4">
                  <div className="shrink-0 w-12 h-12 bg-primary-800 rounded-lg flex items-center justify-center">
                    <issue.icon size={24} className="text-primary-300" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">{issue.title}</h3>
                    <p className="text-primary-200 text-sm leading-relaxed">{issue.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1527137342181-19aab11a8ee1" 
              alt="Pessoa meditando e encontrando paz" 
              className="rounded-2xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute inset-0 border-2 border-primary-500 rounded-2xl -translate-x-4 translate-y-4 -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoIsItFor;
