import { Phone, MapPin, Star, CheckCircle2 } from 'lucide-react';
import Button from '@/components/ui/Button';
import { stockImages } from '@/data/images';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-cloud-200">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
        <div className="lg:col-span-6">
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Pune · Open Today till 8 PM
          </span>

          <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.12] text-ink-700 sm:text-5xl">
            Laptop & PC repair, refurbished systems and IT scrap pickup —
            <span className="text-brand-500"> all across Pune.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-400">
            Computer Station repairs, assembles, refurbishes and resells — and collects IT scrap directly from
            companies. Rated 4.9★ by 15 customers, serving Viman Nagar, Kalyani Nagar, Koregaon Park, Dhanori,
            Kharadi and Hinjewadi.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button to="/contact" icon={<Phone size={16} />}>
              Get a Free Diagnosis
            </Button>
            <Button to="/scrap-and-refurbished" variant="ghost">
              Sell Your Old PC / Scrap
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-ink-500">
            <div className="flex items-center gap-1.5">
              <Star size={16} className="fill-amber-500 text-amber-500" />
              <span className="font-semibold text-ink-700">4.9</span> · 15 Google reviews
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin size={16} className="text-brand-500" />
              Pune, Maharashtra
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative">
            <div className="overflow-hidden rounded-2xl shadow-lift">
              <img
                src={stockImages.laptopRepairHero}
                alt="Technician repairing a laptop at Computer Station, Pune"
                className="h-[420px] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden w-56 rounded-xl bg-white p-4 shadow-soft sm:block">
              <div className="flex items-center gap-2 text-emerald-600">
                <CheckCircle2 size={18} />
                <span className="text-sm font-semibold">90-day warranty</span>
              </div>
              <p className="mt-1 text-xs text-ink-400">on every repair & refurbished unit</p>
            </div>
            <div className="absolute -top-5 -right-5 hidden rounded-xl bg-brand-500 px-4 py-3 text-white shadow-lift sm:block">
              <p className="text-2xl font-bold leading-none">4.9★</p>
              <p className="mt-1 text-[11px] text-brand-100">15 Google reviews</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
