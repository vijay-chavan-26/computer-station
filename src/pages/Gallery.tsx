import { useState } from 'react';
import Seo from '@/components/Seo';
import SectionHeading from '@/components/ui/SectionHeading';
import { galleryItems } from '@/data/content';
import type { GalleryItem } from '@/types';
import { GalleryTile } from '@/components/sections/GalleryPreview';

const categories: Array<GalleryItem['category'] | 'All'> = [
  'All',
  'Repair Bench',
  'Scrap Intake',
  'Refurbished Stock',
  'Assembly',
  'Storefront',
];

export default function Gallery() {
  const [active, setActive] = useState<(typeof categories)[number]>('All');
  const filtered = active === 'All' ? galleryItems : galleryItems.filter((g) => g.category === active);

  return (
    <>
      <Seo
        title="Gallery | Computer Station Pune"
        description="A look inside the Computer Station bench — repair, refurbished stock, custom builds and scrap intake, serving customers across Pune."
        path="/gallery"
      />
      <section className="bg-cloud-200 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Inside The Shop"
            title="Gallery"
            description="Snapshots from the bench — tiles marked “Add a real photo here” are ready slots for your own shop, repair and scrap-intake photos."
          />
          <div className="mt-8 flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wide transition-colors ${
                  active === c
                    ? 'border-brand-500 bg-brand-50 text-brand-600'
                    : 'border-cloud-400 bg-white text-ink-400 hover:border-brand-300'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((item) => (
              <GalleryTile key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
