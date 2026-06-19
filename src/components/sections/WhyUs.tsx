import { ShieldCheck, Wallet, Clock3, Leaf } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';

const points = [
  { icon: ShieldCheck, title: 'Genuine parts, real warranty', text: 'Every repair and refurbished unit ships with a warranty backed by parts we trust.' },
  { icon: Wallet, title: 'Fair, transparent pricing', text: 'Diagnosis is free. You approve the quote before any work or part swap begins.' },
  { icon: Clock3, title: 'Most repairs same-day', text: 'A fully equipped bench means common faults are fixed within hours, not weeks.' },
  { icon: Leaf, title: 'Responsible e-waste handling', text: 'Scrap that can\u2019t be refurbished is recycled responsibly, not dumped.' },
];

export default function WhyUs() {
  return (
    <section className="bg-cloud-200 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Why Customers Come Back" title="Built on trust, not just transactions" align="center" />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((p) => (
            <div key={p.title} className="rounded-xl bg-white p-6 text-center shadow-card">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                <p.icon size={22} />
              </span>
              <h3 className="mt-4 font-display text-base font-bold text-ink-700">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-400">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
