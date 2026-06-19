import type { ProcessStep, StatItem, GalleryItem } from '@/types';

export const processSteps: ProcessStep[] = [
  { id: 'collect', label: 'Scrap Collected', detail: 'Old PCs, laptops & bulk office e-waste picked up and logged in.' },
  { id: 'diagnose', label: 'Diagnosed', detail: 'Every unit stripped down and tested component by component.' },
  { id: 'repair', label: 'Repaired', detail: 'Faulty parts fixed or swapped using genuine, tested components.' },
  { id: 'refurbish', label: 'Refurbished', detail: 'Cleaned, reassembled, fresh OS installed, stress-tested for stability.' },
  { id: 'resell', label: 'Resold', detail: 'Listed with warranty — a second life at a fraction of retail price.' },
];

export const stats: StatItem[] = [
  { id: 'rating', value: '4.9', label: 'Average Google rating', suffix: '/5' },
  { id: 'reviews', value: '15+', label: 'Five-star reviews' },
  { id: 'years', value: '10+', label: 'Years repairing & rebuilding' },
  { id: 'units', value: '2,000+', label: 'Devices repaired or refurbished' },
];

export const galleryItems: GalleryItem[] = [
  { id: 'g1', category: 'Repair Bench', title: 'Chip-level diagnostics', caption: 'Motherboard testing under the bench scope before any part is replaced.' },
  { id: 'g2', category: 'Scrap Intake', title: 'Bulk corporate pickup', caption: 'Logging a bulk office e-waste collection for sorting.' },
  { id: 'g3', category: 'Refurbished Stock', title: 'Ready-to-sell laptops', caption: 'Refurbished laptops staged after a full diagnostic and OS refresh.' },
  { id: 'g4', category: 'Assembly', title: 'Custom build in progress', caption: 'Cable-managed custom desktop build before stress-testing.' },
  { id: 'g5', category: 'Storefront', title: 'Computer Station, Yerawada', caption: 'Our shop on Amar Medical Lane, Yerawada, Pune.' },
  { id: 'g6', category: 'Repair Bench', title: 'Laptop screen replacement', caption: 'Panel swap and hinge repair on a customer laptop.' },
  { id: 'g7', category: 'Scrap Intake', title: 'Sorted components', caption: 'RAM, drives and boards sorted for repair or recycling.' },
  { id: 'g8', category: 'Refurbished Stock', title: 'Tested desktop units', caption: 'Desktops post stress-test, tagged and warrantied.' },
];

export const areasServed = [
  'Viman Nagar',
  'Kalyani Nagar',
  'Koregaon Park',
  'Dhanori',
  'Kharadi',
  'Hinjewadi',
];

export const pillars = [
  {
    id: 'assembly',
    title: 'Assembling PCs & Laptops',
    text: 'Custom-built desktops and laptop builds assembled to spec, benchmarked and stress-tested before handover.',
    image: 'ramAndCooling',
  },
  {
    id: 'refurbished',
    title: 'Refurbished Laptops & Desktops',
    text: 'Every unit is stripped down, repaired with genuine parts, reassembled and sold with a fresh OS and warranty.',
    image: 'laptopOnDesk',
  },
  {
    id: 'scrap',
    title: 'Corporate E-Waste & Scrap Collection',
    text: 'We collect old IT equipment and bulk e-waste directly from companies across Pune — logged, sorted and responsibly recycled or refurbished.',
    image: 'hardDrive',
  },
];
