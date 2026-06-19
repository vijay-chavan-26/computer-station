import { Building2, Laptop2, IndianRupee, Truck, ShieldCheck } from 'lucide-react';
import Seo from '@/components/Seo';
import SectionHeading from '@/components/ui/SectionHeading';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import ProcessTrace from '@/components/sections/ProcessTrace';
import Pillars from '@/components/sections/Pillars';
import GalleryPreview from '@/components/sections/GalleryPreview';
import CTASection from '@/components/sections/CTASection';

const sellPoints = [
  { icon: Building2, title: 'Corporate bulk pickup', text: 'Office shutdowns, upgrades or AMC clearances — we collect and log bulk IT scrap on-site, anywhere in Pune.' },
  { icon: Laptop2, title: 'Individual devices', text: 'Old laptops, desktops, monitors and peripherals — bring them in or arrange a pickup.' },
  { icon: IndianRupee, title: 'Fair, on-the-spot valuation', text: 'Transparent pricing based on condition and working parts, no haggling games.' },
  { icon: Truck, title: 'We handle logistics', text: 'For larger lots, our team arranges collection so you don\u2019t have to transport anything.' },
];

const tiers = [
  { name: 'Essential', desc: 'Browsing, documents, basic office work.', specs: ['Intel i3 / Ryzen 3 class', '4–8GB RAM', '128–256GB SSD'] },
  { name: 'Performance', desc: 'Multitasking, light design work, study.', specs: ['Intel i5 / Ryzen 5 class', '8–16GB RAM', '256–512GB SSD'] },
  { name: 'Power', desc: 'Editing, dev work, heavier workloads.', specs: ['Intel i7 / Ryzen 7 class', '16GB+ RAM', '512GB+ SSD'] },
];

export default function ScrapAndRefurbished() {
  return (
    <>
      <Seo
        title="Sell IT Scrap & Buy Refurbished PCs | Computer Station Pune"
        description="Sell old laptops, desktops and bulk office e-waste anywhere in Pune. Buy fully tested, warrantied refurbished laptops and desktops at honest prices."
        path="/scrap-and-refurbished"
      />

      <section className="bg-cloud-200 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Core Loop"
            title="We buy what you're done with. We sell what we've rebuilt."
            description="Scrap collection and refurbished sales aren't a side business here — they're the same loop. Every device we take in either gets repaired and returned, or stripped, refurbished and given a second owner."
          />
        </div>
      </section>

      <Pillars />
      <ProcessTrace />

      {/* Sell to us */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Selling To Us" title="Clearing out old IT equipment? Start here." />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {sellPoints.map((p) => (
              <Card key={p.title}>
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                  <p.icon size={20} />
                </span>
                <h3 className="mt-5 font-display text-base font-bold text-ink-700">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-400">{p.text}</p>
              </Card>
            ))}
          </div>
          <div className="mt-10">
            <Button to="/contact" variant="secondary">Request a Scrap Valuation</Button>
          </div>
        </div>
      </section>

      {/* Refurbished tiers */}
      <section className="bg-cloud-200 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Buying Refurbished"
            title="Tested, rebuilt, warrantied — at a fraction of retail"
            description="Every refurbished unit passes the full five-step process above before it's listed. Pick a tier based on what you'll actually use it for."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {tiers.map((tier) => (
              <Card key={tier.name} className="flex flex-col">
                <ShieldCheck size={20} className="text-brand-500" />
                <h3 className="mt-4 font-display text-xl font-bold text-ink-700">{tier.name}</h3>
                <p className="mt-2 text-sm text-ink-400">{tier.desc}</p>
                <ul className="mt-5 space-y-2 border-t border-cloud-400 pt-4">
                  {tier.specs.map((s) => (
                    <li key={s} className="flex items-center gap-2 text-sm text-ink-500">
                      <span className="h-1 w-1 rounded-full bg-brand-500" /> {s}
                    </li>
                  ))}
                </ul>
                <Button to="/contact" variant="ghost" className="mt-6 w-full justify-center">
                  Ask About Stock
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <GalleryPreview limit={4} />
      <CTASection />
    </>
  );
}
