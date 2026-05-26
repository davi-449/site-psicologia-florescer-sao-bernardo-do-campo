import React, { useEffect } from 'react';
import Location from '../components/sections/Location';
import { Mail, Phone, MessageSquare } from 'lucide-react';

const Contact: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-20">
      <div className="bg-primary-900 text-white py-20 text-center">
        <h1 className="text-5xl font-serif font-bold mb-4">Fale Conosco</h1>
        <p className="text-primary-100 max-w-2xl mx-auto px-4">
          Estamos aqui para ouvir você. Tire suas dúvidas ou agende sua consulta através dos nossos canais oficiais.
        </p>
      </div>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-10 bg-secondary-50 rounded-2xl border border-secondary-100 hover:shadow-lg transition-all">
              <div className="w-16 h-16 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Phone size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">Telefone</h3>
              <p className="text-secondary-600">(11) 95846-6983</p>
            </div>

            <div className="text-center p-10 bg-primary-50 rounded-2xl border border-primary-100 hover:shadow-lg transition-all transform scale-105">
              <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-6">
                <MessageSquare size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">WhatsApp</h3>
              <p className="text-primary-700 font-bold mb-6">Atendimento Imediato</p>
              <a href="https://wa.me/5511958466983" target="_blank" className="btn-primary w-full">
                Iniciar Conversa
              </a>
            </div>

            <div className="text-center p-10 bg-secondary-50 rounded-2xl border border-secondary-100 hover:shadow-lg transition-all">
              <div className="w-16 h-16 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Mail size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">E-mail</h3>
              <p className="text-secondary-600">contato@psicologiaflorescer.com.br</p>
            </div>
          </div>
        </div>
      </section>

      <Location />
    </div>
  );
};

export default Contact;
