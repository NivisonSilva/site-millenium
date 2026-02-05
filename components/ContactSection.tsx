import React, { useState } from 'react';
import { Send, Phone, MapPin, Clock, MessageCircle } from 'lucide-react';
import { COMPANY_INFO, generateWhatsAppLink } from '../constants';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Olá! Me chamo *${formData.name}*.\nEmail: ${formData.email}\n\nMensagem: ${formData.message}`;
    const link = generateWhatsAppLink(text);
    window.open(link, '_blank');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contato" className="py-24 bg-millennium-black relative overflow-hidden">
      <div className="absolute left-0 top-0 w-full h-px bg-gradient-to-r from-transparent via-millennium-red to-transparent opacity-50" />
      
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Vamos Impulsionar o Seu Negócio?
          </h2>
          <p className="text-gray-400 mb-12 text-lg">
            Nossa equipe está pronta para entender sua necessidade e apresentar a melhor solução tecnológica.
          </p>

          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-millennium-red shrink-0">
                <MessageCircle size={24} />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">WhatsApp Oficial</h4>
                <p className="text-gray-400 text-sm mb-2">Atendimento rápido e direto.</p>
                <a href={generateWhatsAppLink("Olá!")} className="text-white hover:text-millennium-red font-semibold transition-colors">
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-millennium-red shrink-0">
                <Clock size={24} />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">Horário de Atendimento</h4>
                <p className="text-gray-400 text-sm">Segunda a Sexta: 8h às 18h</p>
                <p className="text-gray-400 text-sm">Sábado: 9h às 12h</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-millennium-red shrink-0">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">Localização</h4>
                <p className="text-gray-400 text-sm">{COMPANY_INFO.location}</p>
                <p className="text-gray-500 text-xs mt-1">Atendemos todo o Brasil remotamente.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-millennium-card p-8 md:p-10 rounded-3xl border border-white/5 shadow-2xl">
          <h3 className="text-2xl font-bold mb-6">Envie uma mensagem</h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">Nome Completo</label>
              <input
                type="text"
                id="name"
                required
                className="w-full bg-millennium-black border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-millennium-red transition-colors"
                placeholder="Seu nome"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">E-mail Corporativo</label>
              <input
                type="email"
                id="email"
                required
                className="w-full bg-millennium-black border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-millennium-red transition-colors"
                placeholder="seu@email.com"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">Como podemos ajudar?</label>
              <textarea
                id="message"
                required
                rows={4}
                className="w-full bg-millennium-black border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-millennium-red transition-colors resize-none"
                placeholder="Descreva sua necessidade..."
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-millennium-red hover:bg-red-700 text-white font-bold py-4 rounded-lg flex items-center justify-center gap-2 transition-all hover:shadow-lg hover:shadow-red-900/20"
            >
              Iniciar Conversa no WhatsApp
              <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};