import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const AboutSection: React.FC = () => {
  return (
    <section id="sobre" className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary-100 rounded-full z-0"></div>
            <img
              src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e"
              alt="Profissional de psicologia em atendimento"
              className="rounded-2xl shadow-2xl relative z-10 w-full"
            />
            <div className="absolute -bottom-6 -right-6 bg-primary-600 text-white p-6 rounded-2xl shadow-xl z-20">
              <p className="font-serif text-3xl font-bold">10+</p>
              <p className="text-sm">Anos de Experiência</p>
            </div>
          </div>

          <div>
            <h2 className="text-4xl font-serif font-bold text-secondary-900 mb-6">
              Abordagem Empática e Profissional
            </h2>
            <p className="text-lg text-secondary-700 mb-6 leading-relaxed">
              No Consultório de Psicologia Florescer, acreditamos que cada indivíduo é único e merece um tratamento 
              personalizado, baseado na ética, no respeito e na empatia.
            </p>
            <p className="text-lg text-secondary-700 mb-8 leading-relaxed">
              Nossa missão é proporcionar um ambiente onde você se sinta seguro para falar sobre suas dores, 
              anseios e sonhos, utilizando técnicas comprovadas pela ciência para auxiliar no seu processo de autoconhecimento.
            </p>

            <ul className="space-y-4">
              {[
                "Atendimento Humanizado",
                "Sigilo e Ética Profissional",
                "Espaço Acolhedor e Confortável",
                "Foco no Bem-Estar Integral"
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-3 text-secondary-800 font-medium">
                  <CheckCircle2 className="text-primary-500" size={24} />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <a href="https://wa.me/5511958466983" target="_blank" className="btn-primary">
                Falar com Especialista
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
