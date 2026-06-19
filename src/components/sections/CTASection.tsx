import { Phone, MessageCircle } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function CTASection() {
  return (
    <section className="bg-gradient-to-br from-brand-500 to-brand-700 py-20">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-100">
          Talk To The Bench
        </span>
        <h2 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl">
          Got a device that needs fixing, or scrap to clear out?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-brand-100">
          Walk in, call, or send a message — most repairs are diagnosed the same day, and we'll quote scrap pickups
          on the spot, anywhere in Pune.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button href="tel:+919511628350" icon={<Phone size={16} />} className="bg-white !text-brand-700 hover:bg-cloud-200">
            Call 095116 28350
          </Button>
          <Button to="/contact" variant="ghost" icon={<MessageCircle size={16} />} className="!border-white/40 !bg-transparent !text-white hover:!border-white">
            Send an Enquiry
          </Button>
        </div>
      </div>
    </section>
  );
}
