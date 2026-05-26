import React from 'react';
import { Brain, Heart, Users, Sparkles } from 'lucide-react';

const approaches = [
  {
    title: "TCC",
    description: "A Terapia Cognitivo-Comportamental foca na relação entre pensamentos, sentimentos e comportamentos para resolver problemas atuais.",
    icon: Brain,
    color: "bg-blue-100 text-blue-600"
  },
  {
    title: "Psicanálise",
    description: "Explora o inconsciente e as raízes profundas dos comportamentos e sentimentos, buscando a compreensão da própria história.",
    icon: Heart,
    color: "bg-red-100 text-red-600"
  },
  {
    title: "Terapia de Casal",
    description: "Focada na melhoria da comunicação e na resolução de conflitos, ajudando a fortalecer os vínculos afetivos.",
    icon: Users,
    color: "bg-purple-100 text-purple-600"
  },
  {
    title: "Fenomenologia",
    description: "Busca compreender a experiência vivida pelo indivíduo em seu mundo, priorizando o sentido que as coisas têm para ele.",
    icon: Sparkles,
    color: "bg-amber-100 text-amber-600"
  }
];

const ApproachesSection: React.FC = () => {
  return (
    <section className="section-padding bg-secondary-50">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-serif font-bold text-secondary-900 mb-6">
            Nossas Abordagens Terapêuticas
          </h2>
          <p className="text-lg text-secondary-700">
            Utilizamos diferentes linhas teóricas para garantir que cada paciente receba o suporte mais adequado às suas necessidades específicas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {approaches.map((approach, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-secondary-100 group"
            >
              <div className={`w-14 h-14 ${approach.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <approach.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-secondary-900 mb-4">{approach.title}</h3>
              <p className="text-secondary-600 leading-relaxed">
                {approach.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ApproachesSection;
