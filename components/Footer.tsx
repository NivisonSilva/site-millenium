import React from 'react';
import { COMPANY_INFO, generateWhatsAppLink } from '../constants';
import { Instagram, Linkedin, Facebook } from 'lucide-react';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <img src={COMPANY_INFO.logoFull} alt="Millennium Logo" className="h-12 w-auto mb-6 opacity-90" />
            <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
              {COMPANY_INFO.description}
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-millennium-red hover:text-white transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-millennium-red hover:text-white transition-all">
                <Linkedin size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-millennium-red hover:text-white transition-all">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Soluções</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#servicos" className="hover:text-millennium-red transition-colors">EasyMenu</a></li>
              <li><a href="#servicos" className="hover:text-millennium-red transition-colors">Marca AE</a></li>
              <li><a href="#servicos" className="hover:text-millennium-red transition-colors">TaskFlow</a></li>
              <li><a href="#servicos" className="hover:text-millennium-red transition-colors">M_Control</a></li>
              <li><a href="#servicos" className="hover:text-millennium-red transition-colors">VitrineOn</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Institucional</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-millennium-red transition-colors">Sobre Nós</a></li>
              <li><a href="#contato" className="hover:text-millennium-red transition-colors">Contato</a></li>
              <li><a href="#" className="hover:text-millennium-red transition-colors">Política de Privacidade</a></li>
              <li><a href={generateWhatsAppLink("Preciso de suporte.")} className="hover:text-millennium-red transition-colors">Suporte</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 text-center text-xs text-gray-600">
          <p>&copy; {year} {COMPANY_INFO.name}. Todos os direitos reservados. Design premium focado em experiência.</p>
        </div>
      </div>
    </footer>
  );
};