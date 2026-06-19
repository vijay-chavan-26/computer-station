import { MapPin } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { areasServed } from '@/data/content';

export default function AreasServed() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Service Area"
          title="Serving customers across Pune"
          description="Walk in to our shop, or get repair pickup and bulk scrap collection arranged at your location in these areas — and beyond."
          align="center"
        />
        <div className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-3">
          {areasServed.map((area) => (
            <span
              key={area}
              className="inline-flex items-center gap-2 rounded-full border border-cloud-400 bg-cloud-200 px-4 py-2 text-sm font-medium text-ink-600"
            >
              <MapPin size={14} className="text-brand-500" />
              {area}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
