import { Utensils, CalendarCheck, Trello, Package, ShoppingCart } from 'lucide-react';

export const COMPANY_INFO = {
  name: 'Millennium ST',
  slogan: 'Serviços e Tecnologia',
  description: 'Desenvolvendo o futuro digital do seu negócio com tecnologia de ponta e soluções personalizadas.',
  whatsapp: '5581989470383',
  phoneDisplay: '(81) 98947-0383',
  email: 'contato@millenniumst.com.br',
  location: 'Recife, PE - Brasil',
  logoIcon: 'https://i.postimg.cc/KYqGc4hN/logo-millenium.png',
  logoFull: 'https://i.postimg.cc/wj9ghD6v/logo-millenium-com-nome.png',
};

export const SERVICES = [
  {
    id: 'easymenu',
    name: 'EasyMenu',
    icon: Utensils,
    description: 'Sistema completo de gestão para restaurantes, bares, quiosques e food trucks.',
    shortDescription: 'Cardápio digital com QR code, controle de pedidos e análise de vendas.',
    highlight: 'Ideal para food service',
    whatsappMsg: 'Olá! Gostaria de saber mais sobre o EasyMenu para meu restaurante/bar.'
  },
  {
    id: 'marca-ae',
    name: 'Marca AE',
    icon: CalendarCheck,
    description: 'Sistema de agendamento e gestão financeira para serviços personalizados.',
    shortDescription: 'Agendamento online, controle financeiro e lembretes automáticos.',
    highlight: 'Perfeito para serviços personalizados',
    whatsappMsg: 'Olá! Tenho interesse em conhecer o Marca AE para meu negócio de serviços.'
  },
  {
    id: 'taskflow',
    name: 'TaskFlow',
    icon: Trello,
    description: 'Plataforma de gestão de projetos com IA integrada para equipes de alta performance.',
    shortDescription: 'Quadros Kanban, IA, chat por equipe e análise de produtividade.',
    highlight: 'Trello com IA integrada',
    whatsappMsg: 'Olá! Gostaria de conhecer o TaskFlow para gerenciar minha equipe.'
  },
  {
    id: 'mcontrol',
    name: 'M_Control',
    icon: Package,
    description: 'Sistema avançado de controle de estoque e patrimônio para organizações.',
    shortDescription: 'Controle de estoque em tempo real, gestão de patrimônio com QR code.',
    highlight: 'Controle absoluto do patrimônio',
    whatsappMsg: 'Olá! Tenho interesse no M_Control para controlar o estoque da minha empresa.'
  },
  {
    id: 'vitrineon',
    name: 'VitrineOn',
    icon: ShoppingCart,
    description: 'Loja virtual completa e intuitiva para e-commerce. Venda seus produtos online com segurança.',
    shortDescription: 'Plataforma e-commerce com catálogo, carrinho, pagamento e gestão de pedidos.',
    highlight: 'Sua loja virtual profissional',
    whatsappMsg: 'Olá! Gostaria de saber mais sobre o VitrineOn para criar minha loja virtual.'
  }
];

export const generateWhatsAppLink = (message: string) => {
  return `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(message)}`;
};