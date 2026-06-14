import type { BusinessConfig } from '../types';

export const businessConfig: BusinessConfig = {
  name: "La Napoli",
  tagline: "O sabor autêntico de Nápoles",
  type: "restaurante",
  accentColor: "#C0392B",
  description: "Restaurante italiano tradicional no coração da cidade. Massas artesanais, pizzas no forno a lenha e os melhores vinhos italianos em um ambiente acolhedor.",
  shortDesc: "Italiano autêntico desde 2014",
  heroImage: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&q=80",
  heroImageWide: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&q=80",
  phone: "(11) 99999-8888",
  whatsapp: "5511999998888",
  email: "contato@lanapoli.com.br",
  address: "Rua das Flores, 123 — Centro, São Paulo — SP",
  mapsUrl: "https://maps.google.com/?q=Rua+das+Flores+123+Centro+Sao+Paulo",
  hours: [
    { day: "Seg–Sex", hours: "12:00 – 23:00" },
    { day: "Sáb–Dom", hours: "11:00 – 00:00" },
    { day: "Feriados", hours: "12:00 – 22:00" }
  ],
  rating: 4.9,
  reviewCount: 500,
  established: 2014,
  stats: [
    { value: 10, suffix: "+", label: "Anos de Experiência" },
    { value: 50, suffix: "+", label: "Pratos no Cardápio" },
    { value: 10, suffix: "K+", label: "Clientes Felizes" }
  ],
  features: [
    { icon: "chef-hat", title: "Receita Original", desc: "Massa artesanal feita todo dia" },
    { icon: "leaf", title: "Ingredientes Frescos", desc: "Direto da feira toda manhã" },
    { icon: "zap", title: "Entrega Rápida", desc: "Em até 30 minutos na sua porta" },
    { icon: "star", title: "5 Estrelas", desc: "Melhor avaliado da região" }
  ],
  menuCategories: [
    { id: "all", label: "Todos" },
    { id: "starters", label: "Entradas" },
    { id: "pizzas", label: "Pizzas" },
    { id: "pasta", label: "Massas" },
    { id: "desserts", label: "Sobremesas" },
    { id: "drinks", label: "Bebidas" }
  ],
  menuItems: [
    { id: 1, category: "starters", name: "Bruschetta ao Tomate", desc: "Ciabatta tostada com tomates confit, manjericão fresco e azeite extravirgem", price: "R$ 28,00", image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=300&h=300&fit=crop&q=80", badge: "🌿 Vegano" },
    { id: 2, category: "starters", name: "Carpaccio de Salmão", desc: "Salmão defumado com alcaparras, rúcula e lascas de parmesão", price: "R$ 38,00", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=300&h=300&fit=crop&q=80", badge: "Chef" },
    { id: 3, category: "starters", name: "Polvo à Grega", desc: "Polvo grelhado com legumes assados e molho de limão siciliano", price: "R$ 42,00", image: "https://images.unsplash.com/photo-1608032077018-c9aad9565e2e?w=300&h=300&fit=crop&q=80" },
    { id: 4, category: "pizzas", name: "Pizza Margherita", desc: "Molho de tomate San Marzano, mussarela de búfala e manjericão fresco", price: "R$ 45,90", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300&h=300&fit=crop&q=80", badge: "⭐ Mais Pedida" },
    { id: 5, category: "pizzas", name: "Pizza Pepperoni", desc: "Pepperoni crocante, mussarela dupla e orégano fresco", price: "R$ 49,90", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300&h=300&fit=crop&q=80" },
    { id: 6, category: "pizzas", name: "Pizza Quattro Formaggi", desc: "Mussarela, gorgonzola, parmesão e provola defumada", price: "R$ 54,90", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&h=300&fit=crop&q=80", badge: "🧀 Especial" },
    { id: 7, category: "pasta", name: "Lasagna della Nonna", desc: "Camadas de massa artesanal com ragu de cordeiro e molho bechamel", price: "R$ 52,00", image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=300&h=300&fit=crop&q=80", badge: "Chef" },
    { id: 8, category: "pasta", name: "Tagliatelle ao Pesto", desc: "Massa de ovo artesanal com pesto de manjericão e pinoli", price: "R$ 44,00", image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=300&h=300&fit=crop&q=80", badge: "🌿 Vegano" },
    { id: 9, category: "pasta", name: "Risotto ai Funghi", desc: "Arroz arbóreo com cogumelos selvagens, trufa e parmesão", price: "R$ 56,00", image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=300&h=300&fit=crop&q=80" },
    { id: 10, category: "desserts", name: "Tiramisu", desc: "Biscoitos champagne, café espresso, creme de mascarpone e cacau", price: "R$ 22,00", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=300&h=300&fit=crop&q=80", badge: "🍫 Favorito" },
    { id: 11, category: "desserts", name: "Panna Cotta", desc: "Baunilha natural com compota de frutas vermelhas", price: "R$ 20,00", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=300&h=300&fit=crop&q=80" },
    { id: 12, category: "desserts", name: "Cannoli Siciliano", desc: "Massa crocante com recheio de ricota, pistache e chocolate", price: "R$ 18,00", image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=300&h=300&fit=crop&q=80", isNew: true },
    { id: 13, category: "drinks", name: "Negroni", desc: "Campari, vermute doce, gin — mexido, servido com gelo", price: "R$ 26,00", image: "https://images.unsplash.com/photo-1551751299-1b51cab2694c?w=300&h=300&fit=crop&q=80" },
    { id: 14, category: "drinks", name: "Chianti Classico", desc: "Castello di Verrazzano 2020 — Sangiovese encorpado", price: "R$ 68,00", image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=300&h=300&fit=crop&q=80", badge: "🍷 Vinho da Casa" },
    { id: 15, category: "drinks", name: "Limoncello", desc: "Licor artesanal de limão siciliano, servido gelado", price: "R$ 16,00", image: "https://images.unsplash.com/photo-1514361892635-6b07e31e75f9?w=300&h=300&fit=crop&q=80" }
  ],
  testimonials: [
    { name: "Maria Silva", avatar: "MS", text: "A melhor pizza que já comi! O ambiente é incrível e o atendimento impecável. Virei cliente fiel!", rating: 5, source: "Google", date: "há 2 dias" },
    { name: "João Santos", avatar: "JS", text: "A Lasagna della Nonna me lembrou a comida da minha avó. Simplesmente divina. Recomendo de olhos fechados.", rating: 5, source: "TripAdvisor", date: "há 1 semana" },
    { name: "Ana Costa", avatar: "AC", text: "Fizemos nossa festa de casamento aqui e foi perfeito. O Chef Marco cuidou de cada detalhe do menu.", rating: 5, source: "Google", date: "há 2 semanas" },
    { name: "Pedro Oliveira", avatar: "PO", text: "O Tiramisu é o melhor de São Paulo. Sem exagero. Vou toda semana só por ele.", rating: 5, source: "iFood", date: "há 3 dias" },
    { name: "Luciana Mendes", avatar: "LM", text: "Atendimento nota 10, comida nota 10, ambiente nota 10. Se pudesse dava 6 estrelas.", rating: 5, source: "Google", date: "há 5 dias" },
    { name: "Carlos Alberto", avatar: "CA", text: "O chefs table é uma experiência única. Ver o preparo dos pratos ao vivo é espetacular.", rating: 5, source: "TripAdvisor", date: "há 1 mês" },
    { name: "Fernanda Lima", avatar: "FL", text: "A massa artesanal faz toda a diferença. O Tagliatelle ao Pesto é de outro mundo.", rating: 5, source: "Google", date: "há 1 semana" },
    { name: "Roberto Castro", avatar: "RC", text: "Melhor happy hour da região! O Negroni deles é simplesmente perfeito.", rating: 4, source: "TripAdvisor", date: "há 2 semanas" }
  ],
  galleryImages: [
    { src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=600&fit=crop&q=80", alt: "Interior do restaurante", span: "col-span-2 row-span-2" },
    { src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop&q=80", alt: "Pizza no forno a lenha" },
    { src: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600&h=400&fit=crop&q=80", alt: "Prato de massa" },
    { src: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=600&h=600&fit=crop&q=80", alt: "Bar do restaurante" },
    { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&h=300&fit=crop&q=80", alt: "Sala de jantar" },
    { src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=300&fit=crop&q=80", alt: "Sobremesa decorada" }
  ],
  socialLinks: {
    instagram: "https://instagram.com/lanapoli",
    facebook: "https://facebook.com/lanapoli",
    tripadvisor: "https://tripadvisor.com/lanapoli",
    google: "https://google.com/maps?cid=lanapoli"
  },
  parkingInfo: "Estacionamento gratuito disponível. Também aceitamos valet de R$ 20,00."
};
