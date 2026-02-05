import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { generateWhatsAppLink } from '../constants';
import { LucideIcon } from 'lucide-react';

interface ServiceCardProps {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  highlight: string;
  whatsappMsg: string;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ name, description, icon: Icon, highlight, whatsappMsg }) => {
  return (
    <div className="group relative bg-millennium-card border border-white/5 rounded-2xl p-8 hover:border-millennium-red/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_40px_-10px_rgba(196,30,58,0.2)] flex flex-col h-full overflow-hidden">
      
      {/* Decorative gradient blob */}
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-millennium-red/20 blur-3xl rounded-full group-hover:bg-millennium-red/30 transition-all duration-500" />

      <div className="mb-6 relative">
        <div className="w-14 h-14 bg-millennium-dark border border-white/10 rounded-xl flex items-center justify-center group-hover:bg-millennium-red group-hover:text-white transition-colors duration-300">
          <Icon size={28} className="text-millennium-red group-hover:text-white transition-colors duration-300" />
        </div>
      </div>

      <div className="mb-4">
        <span className="text-xs font-bold text-millennium-red tracking-wider uppercase mb-2 block">
          {highlight}
        </span>
        <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-millennium-red transition-colors">
          {name}
        </h3>
        <p className="text-gray-400 leading-relaxed text-sm">
          {description}
        </p>
      </div>

      <div className="mt-auto pt-6 border-t border-white/5">
        <a
          href={generateWhatsAppLink(whatsappMsg)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-millennium-red transition-colors"
        >
          Saiba Mais
          <ArrowUpRight size={16} />
        </a>
      </div>
    </div>
  );
};