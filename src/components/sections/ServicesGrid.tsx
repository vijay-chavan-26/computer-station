import * as Icons from 'lucide-react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Image as ImageIcon } from 'lucide-react';
import { services } from '@/data/services';
import { stockImages } from '@/data/images';
import SectionHeading from '@/components/ui/SectionHeading';

interface ServicesGridProps {
  limit?: number;
  showHeading?: boolean;
}

export default function ServicesGrid({ limit, showHeading = true }: ServicesGridProps) {
  const list = limit ? services.slice(0, limit) : services;

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeading && (
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Service Index"
              title="Everything that comes across our bench"
              description="Ten services, one shop — from a quick accessory purchase to a full bulk e-waste pickup."
            />
            {limit && (
              <Link to="/services" className="text-sm font-semibold text-brand-600 hover:text-brand-700">
                View all services →
              </Link>
            )}
          </div>
        )}

        <Link  to="/contact" className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((service) => {
            const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[service.icon] ?? Icons.Cpu;
            const hasPhoto = service.image !== 'placeholder';
            return (
              <div key={service.id} className="group overflow-hidden rounded-xl border border-cloud-400 bg-white shadow-card transition-shadow hover:shadow-soft">
                <div className="relative h-44 w-full overflow-hidden bg-cloud-300">
                  {hasPhoto ? (
                    <img
                      src={stockImages[service.image as keyof typeof stockImages]}
                      alt={service.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-brand-50 to-cloud-300 text-brand-400">
                      <ImageIcon size={28} />
                      <span className="text-[11px] font-medium">Add a {service.title.toLowerCase()} photo</span>
                    </div>
                  )}
                  <span className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg bg-white/95 text-brand-600 shadow-card">
                    <Icon size={18} />
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-bold text-ink-700">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-400">{service.description}</p>
                  <ul className="mt-4 space-y-1.5">
                    {service.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-xs text-ink-500">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-400" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/contact"
                    className="mt-5 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-brand-600 hover:text-brand-700"
                  >
                    Request this service <ArrowUpRight size={13} />
                  </Link>
                </div>
              </div>
            );
          })}
        </Link>
      </div>
    </section>
  );
}
