import type { BusinessConfig } from '../types';

export const businessConfig: BusinessConfig = {
  name: "Bella Napoli",
  tagline: "Prove o Coração de Nápoles em Cada Mordida",
  type: "restaurante",
  accentColor: "#c4502a",
  description: "Trattoria familiar servindo autêntica culinária napolitana desde 2010. Pizzas no forno a lenha, massas artesanais e os melhores vinhos italianos em um ambiente acolhedor e rústico.",
  shortDesc: "Culinária napolitana autêntica desde 2010",
  heroImage: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&q=80",
  heroImageWide: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&q=80",
  phone: "+1 (555) 123-4567",
  email: "hello@bellanapoli.com",
  address: "42 Mulberry Street, New York, NY 10013",
  mapsUrl: "https://maps.google.com/?q=42+Mulberry+Street+New+York",
  hours: [
    { day: "Seg–Qui", hours: "11:30 – 22:00" },
    { day: "Sex–Sáb", hours: "11:30 – 23:30" },
    { day: "Domingo", hours: "10:00 – 21:00" }
  ],
  rating: 4.9,
  reviewCount: 1200,
  established: 2010,
  stats: [
    { value: 14, suffix: "+", label: "Anos de Tradição" },
    { value: 80, suffix: "+", label: "Pratos Artesanais" },
    { value: 12, suffix: "K+", label: "Clientes Satisfeitos" }
  ],
  features: [
    { icon: "flame", title: "Perfeição no Forno a Lenha", desc: "Pizza napolitana autêntica assada a 480°C em nosso forno de tijolos artesanal" },
    { icon: "leaf", title: "Ingredientes Frescos", desc: "Produtos diários de fazendas locais e especialidades italianas importadas" },
    { icon: "heart", title: "Receita de Família", desc: "O molho secreto da Nonna Rosa, passado por três gerações" },
    { icon: "clock", title: "Aberto até Tarde", desc: "Jantar nos fins de semana até as 23:30" }
  ],
  menuCategories: [
    { id: "all", label: "Todos" },
    { id: "starters", label: "Entradas" },
    { id: "mains", label: "Principais" },
    { id: "desserts", label: "Sobremesas" },
    { id: "drinks", label: "Bebidas" }
  ],
  menuItems: [
    { id: 1, category: "starters", name: "Bruschetta al Pomodoro", desc: "Ciabatta tostada com tomates maduros, manjericão e azeite de oliva extravirgem", price: "$14", image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=300&h=300&fit=crop&q=80", badge: "Popular" },
    { id: 2, category: "starters", name: "Calamari Fritti", desc: "Lulas levemente empanadas com molho de limão e marinara", price: "$16", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=300&h=300&fit=crop&q=80" },
    { id: 3, category: "starters", name: "Salada Caprese", desc: "Mussarela de búfala fresca, tomates heirloom, manjericão e redução de balsâmico", price: "$15", image: "https://images.unsplash.com/photo-1608032077018-c9aad9565e2e?w=300&h=300&fit=crop&q=80", badge: "Sem Glúten" },
    { id: 4, category: "mains", name: "Pizza Margherita D.O.C.", desc: "Tomates San Marzano, mussarela de búfala e manjericão fresco", price: "$22", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300&h=300&fit=crop&q=80", badge: "Destaque" },
    { id: 5, category: "mains", name: "Tagliatelle al Ragu", desc: "Massa de ovo artesanal com ragu de boi e porco cozido lentamente", price: "$26", image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=300&h=300&fit=crop&q=80" },
    { id: 6, category: "mains", name: "Risotto ai Funghi", desc: "Arroz arbóreo com cogumelos selvagens, óleo de trufa e parmesão envelhecido", price: "$24", image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=300&h=300&fit=crop&q=80", badge: "Vegetariano" },
    { id: 7, category: "mains", name: "Branzino al Forno", desc: "Robalo mediterrâneo assado com limão, alcaparras e batatas com alecrim", price: "$32", image: "https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?w=300&h=300&fit=crop&q=80" },
    { id: 8, category: "desserts", name: "Tiramisu Classico", desc: "Biscoitos champagne embebidos em café, creme de mascarpone e cacau", price: "$13", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=300&h=300&fit=crop&q=80", badge: "Escolha do Chef" },
    { id: 9, category: "desserts", name: "Panna Cotta", desc: "Panna cotta de baunilha com compota de frutas vermelhas", price: "$12", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=300&h=300&fit=crop&q=80" },
    { id: 10, category: "desserts", name: "Seleção de Gelatos", desc: "Escolha três bolas: pistache, stracciatella, limão", price: "$11", image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=300&h=300&fit=crop&q=80" },
    { id: 11, category: "drinks", name: "Negroni", desc: "Campari, vermute doce, gin — mexido, servido com gelo", price: "$16", image: "https://images.unsplash.com/photo-1551751299-1b51cab2694c?w=300&h=300&fit=crop&q=80" },
    { id: 12, category: "drinks", name: "Chianti Classico", desc: "Castello di Verrazzano 2020 — Sangiovese encorpado", price: "$14", image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=300&h=300&fit=crop&q=80", badge: "Vinho da Casa" }
  ],
  testimonials: [
    { name: "Sophie L.", avatar: "SL", text: "A melhor comida italiana que já comi fora da Itália. O Tagliatelle al Ragu é simplesmente divino — você sente o amor em cada garfada.", rating: 5, source: "Google" },
    { name: "James R.", avatar: "JR", text: "Ambiente incrível e atendimento ainda melhor. Reservamos para o nosso aniversário e eles tornaram a noite verdadeiramente especial.", rating: 5, source: "TripAdvisor" },
    { name: "Maria K.", avatar: "MK", text: "Esse lugar é um achado! A pizza no forno a lenha é perfeita — crocante, macia, autêntica.", rating: 5, source: "Yelp" },
    { name: "David C.", avatar: "DC", text: "Finalmente, culinária napolitana autêntica na cidade. Parece uma viagem para a Itália.", rating: 5, source: "Google" },
    { name: "Elena V.", avatar: "EV", text: "O Bella Napoli nunca decepciona. A equipe lembra do seu nome e do seu pedido favorito.", rating: 5, source: "TripAdvisor" }
  ],
  galleryImages: [
    { src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=600&fit=crop&q=80", alt: "Interior do restaurante", span: "row-span-2" },
    { src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop&q=80", alt: "Pizza no forno a lenha" },
    { src: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600&h=400&fit=crop&q=80", alt: "Prato de massa" },
    { src: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=600&h=600&fit=crop&q=80", alt: "Bar do restaurante", span: "row-span-2" },
    { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&h=300&fit=crop&q=80", alt: "Sala de jantar" },
    { src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=300&fit=crop&q=80", alt: "Sobremesa decorada" },
    { src: "https://images.unsplash.com/photo-1552611052-33e04de1b100?w=600&h=300&fit=crop&q=80", alt: "Chef trabalhando" }
  ],
  socialLinks: {
    instagram: "https://instagram.com/bellanapoli",
    facebook: "https://facebook.com/bellanapoli",
    tripadvisor: "https://tripadvisor.com/bellanapoli",
    google: "https://google.com/maps?cid=bellanapoli"
  },
  parkingInfo: "Estacionamento na rua disponível. Garagem mais próxima: Mulberry Street Garage. A 2 quadras do metrô Spring St (linha 6)."
};
