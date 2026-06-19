import Seo from '@/components/Seo';
import ServicesGrid from '@/components/sections/ServicesGrid';
import AreasServed from '@/components/sections/AreasServed';
import CTASection from '@/components/sections/CTASection';
import SectionHeading from '@/components/ui/SectionHeading';

export default function Services() {
  return (
    <>
      <Seo
        title="Our Services | Computer Station Pune"
        description="Laptop repair, desktop repair, CCTV installation, printer repair, software support, refurbished systems, accessories and custom PC assembly across Pune."
        path="/services"
      />
      <section className="bg-cloud-200 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Full Service Index"
            title="Ten services. One bench in Pune."
            description="Whether it's a single laptop or a bulk office IT clearance, here's everything Computer Station handles in-house."
          />
        </div>
      </section>
      <ServicesGrid showHeading={false} />
      <AreasServed />
      <CTASection />
    </>
  );
}
