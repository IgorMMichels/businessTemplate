export interface HoursEntry {
  day: string;
  hours: string;
}

export interface StatEntry {
  value: number;
  suffix: string;
  label: string;
}

export interface FeatureEntry {
  icon: string;
  title: string;
  desc: string;
}

export interface MenuCategory {
  id: string;
  label: string;
}

export interface MenuItem {
  id: number;
  category: string;
  name: string;
  desc: string;
  price: string;
  image: string;
  badge?: string;
  isNew?: boolean;
}

export interface TestimonialEntry {
  name: string;
  avatar: string;
  text: string;
  rating: number;
  source: string;
  date?: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  span?: string;
}

export interface SocialLinks {
  instagram: string;
  facebook: string;
  tripadvisor?: string;
  google?: string;
}

export interface BusinessConfig {
  name: string;
  tagline: string;
  type: string;
  accentColor: string;
  description: string;
  shortDesc: string;
  heroImage: string;
  heroImageWide: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  mapsUrl: string;
  hours: HoursEntry[];
  rating: number;
  reviewCount: number;
  established: number;
  stats: StatEntry[];
  features: FeatureEntry[];
  menuCategories: MenuCategory[];
  menuItems: MenuItem[];
  testimonials: TestimonialEntry[];
  galleryImages: GalleryImage[];
  socialLinks: SocialLinks;
  parkingInfo: string;
}
