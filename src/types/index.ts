export interface Service {
  id: string;
  code: string;
  title: string;
  description: string;
  icon: string;
  image: string;
  bullets: string[];
}

export interface Review {
  id: string;
  name: string;
  role?: string;
  rating: number;
  text: string;
  timeframe: string;
  source: 'Google';
}

export interface ProcessStep {
  id: string;
  label: string;
  detail: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  suffix?: string;
}

export interface GalleryItem {
  id: string;
  category: 'Repair Bench' | 'Scrap Intake' | 'Refurbished Stock' | 'Assembly' | 'Storefront';
  title: string;
  caption: string;
}
