import React from 'react';
import { MapPin, Clock, Phone } from 'lucide-react';

const Location: React.FC = () => {
  return (
    <section className="section-padding bg-secondary-50">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-serif font-bold text-secondary-900 mb-8">
              Localização Privilegiada no Centro de SBC
            </h2>
            <div className="space-y-8">
              <div className="flex gap-4">
                <MapPin className="text-primary-600 shrink-0" size={28} />
                <div>
                  <h3 className="font-bold text-lg mb-1">Endereço</h3>
                  <p className="text-secondary-700">Rua Municipal, 259 - Centro, São Bernardo do Campo - SP, 09710-211</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock className="text-primary-600 shrink-0" size={28} />
                <div>
                  <h3 className="font-bold text-lg mb-1">Horário de Funcionamento</h3>
                  <p className="text-secondary-700">Segunda à Sexta: 08:00 – 21:00</p>
                  <p className="text-secondary-700">Sábado: 08:00 – 13:00</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone className="text-primary-600 shrink-0" size={28} />
                <div>
                  <h3 className="font-bold text-lg mb-1">Contato</h3>
                  <p className="text-secondary-700">(11) 95846-6983</p>
                </div>
              </div>
            </div>
            
            <div className="mt-10">
              <a 
                href="https://www.google.com/maps/dir/?api=1&destination=Rua+Municipal+259+Centro+Sao+Bernardo+do+Campo" 
                target="_blank" 
                className="btn-primary"
              >
                Como Chegar
              </a>
            </div>
          </div>

          <div className="relative h-[450px] rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
            {/* Placeholder de Imagem para o Mapa como solicitado no briefing */}
            <img 
              src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1" 
              alt="Mapa de localização em São Bernardo do Campo" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-secondary-900/10 hover:bg-transparent transition-colors"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-4 rounded-full shadow-2xl animate-pulse">
              <MapPin size={40} className="text-primary-600" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
