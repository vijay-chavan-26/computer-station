import type { Service } from '@/types';

export const services: Service[] = [
  {
    id: 'laptop-repair',
    code: 'CS-01',
    title: 'Laptop Repair',
    description:
      'Screen, keyboard, battery, motherboard and chip-level repair for every major brand — diagnosed for free, fixed fast.',
    icon: 'Laptop',
    image: 'laptopRepairHero',
    bullets: ['Screen & hinge replacement', 'Battery & charging port fix', 'Chip-level motherboard repair', 'Data recovery'],
  },
  {
    id: 'desktop-repair',
    code: 'CS-02',
    title: 'Desktop Repair',
    description:
      'From a dead PSU to a noisy fan, we troubleshoot and repair desktops for homes and offices on-site or at the bench.',
    icon: 'Cpu',
    image: 'desktopTower',
    bullets: ['Hardware diagnostics', 'Component replacement', 'OS reinstall & tuning', 'Office AMC support'],
  },
  {
    id: 'cctv',
    code: 'CS-03',
    title: 'CCTV Installation',
    description:
      'Camera setup, DVR/NVR configuration, and remote viewing for shops, offices and homes across Pune.',
    icon: 'Camera',
    image: 'cctvCamera',
    bullets: ['Site survey & camera planning', 'DVR/NVR setup', 'Mobile remote access', 'Annual maintenance'],
  },
  {
    id: 'printer',
    code: 'CS-04',
    title: 'Printer Repair',
    description:
      'Inkjet, laser and multi-function printer servicing — print head cleaning, cartridge issues, and network setup.',
    icon: 'Printer',
    image: 'printer',
    bullets: ['Print head & roller service', 'Cartridge & toner issues', 'Network/Wi-Fi printer setup', 'AMC for offices'],
  },
  {
    id: 'software',
    code: 'CS-05',
    title: 'Software Support',
    description:
      'OS installation, virus removal, driver issues, licensing and performance tuning for Windows and beyond.',
    icon: 'TerminalSquare',
    image: 'womanOnLaptop',
    bullets: ['Windows/OS installation', 'Virus & malware removal', 'Driver & update fixes', 'Performance tuning'],
  },
  {
    id: 'refurbished',
    code: 'CS-06',
    title: 'Refurbished Systems',
    description:
      'Every refurbished laptop and PC is stripped down, tested part-by-part, and rebuilt to a like-new standard before sale.',
    icon: 'RefreshCcw',
    image: 'laptopOnDesk',
    bullets: ['Full diagnostic pass', 'Genuine replacement parts', 'Fresh OS & warranty', 'Budget to performance tiers'],
  },
  {
    id: 'buy-sell',
    code: 'CS-07',
    title: 'Sell & Purchase / E-Waste',
    description:
      'We buy old laptops, desktops and bulk IT scrap from individuals and companies across Pune — and sell quality assembled systems.',
    icon: 'Recycle',
    image: 'hardDrive',
    bullets: ['Fair valuation on the spot', 'Bulk corporate scrap pickup', 'Old-for-new exchange', 'Responsible e-waste handling'],
  },
  {
    id: 'accessories',
    code: 'CS-08',
    title: 'Computer Accessories',
    description:
      'RAM, SSDs, keyboards, mice, cables and peripherals in stock — genuine parts at fair, transparent pricing.',
    icon: 'Keyboard',
    image: 'ramAndCooling',
    bullets: ['RAM, SSD & HDD upgrades', 'Keyboards, mice & cables', 'Cooling & cabinets', 'Genuine warranty parts'],
  },
  {
    id: 'mobile-accessories',
    code: 'CS-09',
    title: 'Mobile Accessories',
    description:
      'Chargers, cables, cases and small mobile accessories — a quick stop alongside your computer service visit.',
    icon: 'Smartphone',
    image: 'phoneRepair',
    bullets: ['Chargers & cables', 'Cases & screen guards', 'Power banks', 'Quick walk-in service'],
  },
  {
    id: 'assembly',
    code: 'CS-10',
    title: 'Custom PC Assembly',
    description:
      'Gaming, editing or office workstations built to your budget — components sourced, assembled and stress-tested.',
    icon: 'Settings2',
    image: 'circuitBoardBlue',
    bullets: ['Build consultation', 'Sourced & benchmarked parts', 'Cable management', 'Burn-in stress testing'],
  },
];