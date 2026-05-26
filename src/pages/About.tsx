import React, { useEffect } from 'react';
import AboutSection from '../components/sections/AboutSection';
import SocialProof from '../components/sections/SocialProof';

const About: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-20">
      <div className="bg-primary-900 text-white py-20 text-center">
        <h1 className="text-5xl font-serif font-bold mb-4">Sobre a Clínica</h1>
        <p className="text-primary-100 max-w-2xl mx-auto px-4">
          Conheça nossa história, nossos valores e o compromisso que temos com a sua saúde mental e bem-estar.
        </p>
      </div>
      <AboutSection />
      <section className="section-padding bg-secondary-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-serif font-bold text-secondary-900 mb-6">Nossos Valores</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="p-6 bg-white rounded-xl shadow-sm">
                <h3 className="font-bold text-primary-600 mb-2">Empatia</h3>
                <p className="text-secondary-600 text-sm">Compreensão profunda da dor e da jornada do outro.</p>
              </div>
              <div className="p-6 bg-white rounded-xl shadow-sm">
                <h3 className="font-bold text-primary-600 mb-2">Ética</h3>
                <p className="text-secondary-600 text-sm">Respeito absoluto ao sigilo e às normas profissionais.</p>
              </div>
              <div className="p-6 bg-white rounded-xl shadow-sm">
                <h3 className="font-bold text-primary-600 mb-2">Excelência</h3>
                <p className="text-secondary-600 text-sm">Busca constante por atualização e melhores práticas.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <SocialProof />
    </div>
  );
};

export default About;
