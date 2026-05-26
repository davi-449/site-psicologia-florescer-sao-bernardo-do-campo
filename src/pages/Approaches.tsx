import React, { useEffect } from 'react';
import ApproachesSection from '../components/sections/ApproachesSection';
import WhoIsItFor from '../components/sections/WhoIsItFor';

const Approaches: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-20">
      <div className="bg-primary-900 text-white py-20 text-center">
        <h1 className="text-5xl font-serif font-bold mb-4">Abordagens Terapêuticas</h1>
        <p className="text-primary-100 max-w-2xl mx-auto px-4">
          Conheça os métodos que utilizamos para auxiliar você no seu processo de cura e desenvolvimento.
        </p>
      </div>
      <ApproachesSection />
      <WhoIsItFor />
      <section className="section-padding bg-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-serif font-bold text-secondary-900 mb-8">Dúvidas sobre qual abordagem escolher?</h2>
          <p className="text-lg text-secondary-700 mb-10 max-w-2xl mx-auto">
            Não se preocupe com termos técnicos. Na primeira sessão, faremos uma avaliação para entender qual 
            caminho melhor se adapta ao seu perfil e necessidades.
          </p>
          <a href="https://wa.me/5511958466983" target="_blank" className="btn-primary">
            Agendar Avaliação
          </a>
        </div>
      </section>
    </div>
  );
};

export default Approaches;
