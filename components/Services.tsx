import React from 'react';
import { SERVICES } from '../constants';
import { ServiceCard } from './ServiceCard';

export const Services: React.FC = () => {
  return (
    <section id="servicos" className="py-24 bg-millennium-dark relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 md:text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Soluções <span className="text-millennium-red">Especializadas</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Nossa suíte de produtos foi desenhada para cobrir todas as necessidades operacionais e estratégicas do seu negócio.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <ServiceCard
              key={service.id}
              id={service.id}
              name={service.name}
              description={service.shortDescription}
              icon={service.icon}
              highlight={service.highlight}
              whatsappMsg={service.whatsappMsg}
            />
          ))}
        </div>
      </div>
    </section>
  );
};