import { CheckCircle2 } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { pillars } from '@/data/content';
import { stockImages } from '@/data/images';

const pointsByPillar: Record<string, string[]> = {
  assembly: ['Built to your budget & use-case', 'Benchmarked before handover', 'Clean cable management'],
  refurbished: ['Full diagnostic on every unit', 'Genuine replacement parts only', 'Fresh OS + warranty included'],
  scrap: ['On-site pickup for bulk lots', 'Fair, transparent valuation', 'Responsible recycling, zero dumping'],
};

export default function Pillars() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What We Do"
          title="Three businesses, one bench"
          description="Assembling, refurbishing and collecting — these aren't side services, they're the heart of Computer Station."
          align="center"
        />

        <div className="mt-14 space-y-16">
          {pillars.map((pillar, i) => (
            <div
              key={pillar.id}
              className={`grid grid-cols-1 items-center gap-10 lg:grid-cols-12 ${
                i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
              }`}
            >
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-2xl shadow-soft">
                  <img
                    src={stockImages[pillar.image as keyof typeof stockImages]}
                    alt={pillar.title}
                    className="h-80 w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="lg:col-span-6">
                <span className="text-xs font-semibold uppercase tracking-wide text-brand-600">
                  {String(i + 1).padStart(2, '0')} / Core Business
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-ink-700 sm:text-3xl">{pillar.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-ink-400">{pillar.text}</p>
                <ul className="mt-5 space-y-2">
                  {pointsByPillar[pillar.id].map((p) => (
                    <li key={p} className="flex items-center gap-2 text-sm text-ink-600">
                      <CheckCircle2 size={16} className="shrink-0 text-emerald-500" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
