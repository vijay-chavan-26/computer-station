import Seo from '@/components/Seo';
import Hero from '@/components/sections/Hero';
import Stats from '@/components/sections/Stats';
import Pillars from '@/components/sections/Pillars';
import ProcessTrace from '@/components/sections/ProcessTrace';
import ServicesGrid from '@/components/sections/ServicesGrid';
import WhyUs from '@/components/sections/WhyUs';
import GalleryPreview from '@/components/sections/GalleryPreview';
import Testimonials from '@/components/sections/Testimonials';
import AreasServed from '@/components/sections/AreasServed';
import CTASection from '@/components/sections/CTASection';

export default function Home() {
  return (
    <>
      <Seo
        title="Computer Station Pune | Laptop & Desktop Repair, Refurbished PCs, IT Scrap"
        description="Laptop & desktop repair, custom PC assembly, refurbished laptops and corporate IT scrap collection across Pune — Viman Nagar, Kalyani Nagar, Koregaon Park, Dhanori, Kharadi & Hinjewadi. Rated 4.9★."
        path="/"
      />
      <Hero />
      <Stats />
      <Pillars />
      <ProcessTrace />
      <ServicesGrid limit={6} />
      <WhyUs />
      <GalleryPreview limit={4} />
      <Testimonials />
      <AreasServed />
      <CTASection />
    </>
  );
}
