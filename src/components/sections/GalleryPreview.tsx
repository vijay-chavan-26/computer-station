import { Wrench, Boxes, PackageCheck, Cpu, Store } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { GalleryItem } from '@/types';
import { galleryItems } from '@/data/content';
import { stockImages } from '@/data/images';
import SectionHeading from '@/components/ui/SectionHeading';

// Real, free-license stock photos used where genuinely representative.
// Categories specific to this shop's actual premises use a styled
// placeholder card instead — swap in real photos when you have them.
const categoryConfig: Record<
  GalleryItem['category'],
  { icon: LucideIcon; photo: string | null }
> = {
  'Repair Bench': { icon: Wrench, photo: stockImages.motherboardRepair },
  'Scrap Intake': { icon: Boxes, photo: null },
  'Refurbished Stock': { icon: PackageCheck, photo: stockImages.twoLaptopsDesk },
  Assembly: { icon: Cpu, photo: stockImages.ramAndCooling },
  Storefront: { icon: Store, photo: null },
};

export function GalleryTile({ item }: { item: GalleryItem }) {
  const config = categoryConfig[item.category];
  const Icon = config.icon;
  return (
    <figure className="group overflow-hidden rounded-xl border border-cloud-400 bg-white shadow-card">
      <div className="h-48 w-full overflow-hidden bg-cloud-300">
        {config.photo ? (
          <img
            src={config.photo}
            alt={item.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-brand-50 to-cloud-300 text-brand-400">
            <Icon size={28} />
            <span className="text-[11px] font-medium">Add a real photo here</span>
          </div>
        )}
      </div>
      <figcaption className="border-t border-cloud-400 p-4">
        <span className="text-[11px] font-semibold uppercase tracking-wide text-brand-600">{item.category}</span>
        <p className="mt-1 font-display text-sm font-bold text-ink-700">{item.title}</p>
        <p className="mt-1 text-xs text-ink-400">{item.caption}</p>
      </figcaption>
    </figure>
  );
}

export default function GalleryPreview({ limit }: { limit?: number }) {
  const items = limit ? galleryItems.slice(0, limit) : galleryItems;
  return (
    <section className="bg-cloud-200 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="On The Floor"
          title="Scrap intake, repair bench and refurbished stock"
          description="A look at how devices move through the shop. Photos marked “Add a real photo here” are ready slots for your own shop, intake counter and storefront shots."
        />
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <GalleryTile key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
