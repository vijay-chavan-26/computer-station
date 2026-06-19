import { Award, Users, Recycle, Wrench } from 'lucide-react';
import Seo from '@/components/Seo';
import SectionHeading from '@/components/ui/SectionHeading';
import Stats from '@/components/sections/Stats';
import Testimonials from '@/components/sections/Testimonials';
import AreasServed from '@/components/sections/AreasServed';
import CTASection from '@/components/sections/CTASection';
import Card from '@/components/ui/Card';
import { stockImages } from '@/data/images';

const values = [
  { icon: Wrench, title: 'Bench-first', text: 'We diagnose before we quote — no guesswork, no unnecessary parts.' },
  { icon: Recycle, title: 'Circular by design', text: 'Scrap and refurbishment aren\u2019t an afterthought; they\u2019re half of what we do daily.' },
  { icon: Users, title: 'Personal service', text: 'A small, local team that remembers repeat customers and their machines.' },
  { icon: Award, title: 'Earned reputation', text: '4.9★ across every public review, built one honest repair at a time.' },
];

export default function About() {
  return (
    <>
      <Seo
        title="About Us | Computer Station Pune"
        description="Computer Station is a local repair, refurbishment and IT scrap business serving customers across Pune, run by Govind Bharati and team."
        path="/about"
      />

      <section className="bg-cloud-200 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Our Story"
              title="A trusted name in Pune's repair and refurb scene"
              description="Computer Station started as a small repair counter and grew through word of mouth — one fixed laptop, one fair scrap deal, one referral at a time. Today the shop runs three interlinked businesses under one roof: repair, refurbishment and resale, and corporate IT scrap collection — each feeding the others so nothing capable of a second life goes to waste."
            />
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl shadow-soft">
              <img
                src={stockImages.motherboardRepair}
                alt="Computer Station repair work"
                className="h-72 w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <Card key={v.title}>
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                  <v.icon size={20} />
                </span>
                <h3 className="mt-5 font-display text-base font-bold text-ink-700">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-400">{v.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Stats />
      <Testimonials />
      <AreasServed />
      <CTASection />
    </>
  );
}
