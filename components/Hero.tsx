import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { COMPANY_INFO, generateWhatsAppLink } from '../constants';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-millennium-red/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-blue-900/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div className="flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full w-fit backdrop-blur-sm">
            <span className="w-2 h-2 bg-millennium-red rounded-full animate-pulse" />
            <span className="text-xs font-semibold tracking-wider uppercase text-gray-300">
              Inovação & Tecnologia
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
            Transforme seu <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
              Futuro Digital
            </span>
          </h1>
          
          <p className="text-lg text-gray-400 max-w-lg leading-relaxed border-l-2 border-millennium-red pl-4">
            {COMPANY_INFO.description} Soluções robustas para alavancar seus resultados com a segurança e a velocidade que o mercado exige.
          </p>

          <div className="flex flex-wrap gap-4 mt-4">
            <a
              href="#servicos"
              className="px-8 py-4 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2 group"
            >
              Nossos Serviços
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>

        <div className="relative hidden md:flex justify-center items-center">
            {/* Abstract visual representation of tech/structure */}
            <div className="relative w-full aspect-square max-w-md">
                <div className="absolute inset-0 border border-white/10 rounded-full animate-[spin_10s_linear_infinite]" />
                <div className="absolute inset-4 border border-white/5 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-64 h-64 bg-gradient-to-br from-millennium-red to-black rounded-2xl rotate-12 flex items-center justify-center shadow-[0_0_50px_rgba(196,30,58,0.4)] border border-white/10 relative overflow-hidden group">
                        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-overlay group-hover:scale-110 transition-transform duration-700"></div>
                        <img 
                            src={COMPANY_INFO.logoIcon} 
                            alt="Millennium Logo" 
                            className="w-32 h-32 relative z-10 drop-shadow-2xl"
                        />
                    </div>
                </div>
                
                {/* Floating Elements */}
                <div className="absolute top-10 right-10 p-4 bg-millennium-card border border-white/10 rounded-xl shadow-xl animate-bounce backdrop-blur-md">
                    <div className="flex items-center gap-3">
                        <div className="w-3 h-3 bg-green-500 rounded-full" />
                        <span className="text-sm font-mono text-gray-300">System Online</span>
                    </div>
                </div>
            </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-gray-500">
        <a href="#servicos" aria-label="Scroll down">
            <ChevronDown size={32} />
        </a>
      </div>
    </section>
  );
};