import { useState, FormEvent } from 'react';
import { Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import Seo from '@/components/Seo';
import SectionHeading from '@/components/ui/SectionHeading';

const serviceOptions = [
  'Laptop Repair',
  'Desktop Repair',
  'CCTV Installation',
  'Printer Repair',
  'Software Support',
  'Buy Refurbished System',
  'Sell My Device / Scrap',
  'Custom PC Assembly',
  'Other',
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get('name');
    const service = data.get('service');
    const message = data.get('message');
    const body = encodeURIComponent(
      `Hi Computer Station, I'm ${name}. I'm enquiring about: ${service}.\n\n${message}`
    );
    window.open(`https://wa.me/919511628350?text=${body}`, '_blank');
    setSubmitted(true);
    form.reset();
  }

  return (
    <>
      <Seo
        title="Contact Us | Computer Station Pune"
        description="Get in touch with Computer Station — call, WhatsApp or visit the shop for laptop repair, refurbished PCs and IT scrap pickup anywhere in Pune."
        path="/contact"
      />

      <section className="bg-cloud-200 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Get In Touch"
            title="Tell us what's broken — or what you're clearing out"
            description="Send a quick enquiry and we'll reply on WhatsApp, or just call or walk in during shop hours."
          />
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-5 rounded-xl border border-cloud-400 bg-cloud-200 p-6 shadow-card sm:p-8">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wide text-ink-500">Name</label>
                  <input
                    id="name"
                    name="name"
                    required
                    type="text"
                    className="mt-2 w-full rounded-lg border border-cloud-400 bg-white px-4 py-3 text-sm text-ink-700 outline-none focus:border-brand-500"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="text-xs font-semibold uppercase tracking-wide text-ink-500">Phone</label>
                  <input
                    id="phone"
                    name="phone"
                    required
                    type="tel"
                    className="mt-2 w-full rounded-lg border border-cloud-400 bg-white px-4 py-3 text-sm text-ink-700 outline-none focus:border-brand-500"
                    placeholder="98xxxxxxxx"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="service" className="text-xs font-semibold uppercase tracking-wide text-ink-500">What do you need?</label>
                <select
                  id="service"
                  name="service"
                  className="mt-2 w-full rounded-lg border border-cloud-400 bg-white px-4 py-3 text-sm text-ink-700 outline-none focus:border-brand-500"
                >
                  {serviceOptions.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wide text-ink-500">Details</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="mt-2 w-full rounded-lg border border-cloud-400 bg-white px-4 py-3 text-sm text-ink-700 outline-none focus:border-brand-500"
                  placeholder="Brand, model, the issue, or what you'd like to sell..."
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-6 py-3 font-display text-sm font-semibold text-white shadow-card transition-colors hover:bg-brand-600"
              >
                Send via WhatsApp <Send size={16} />
              </button>

              {submitted && (
                <p className="flex items-center gap-2 text-sm font-medium text-emerald-600">
                  <CheckCircle2 size={16} /> Opening WhatsApp with your details — see you there!
                </p>
              )}
            </form>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-cloud-400 bg-cloud-200 p-6 shadow-card">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-ink-700">Shop Details</h3>
              <ul className="mt-4 space-y-4 text-sm text-ink-500">
                <li className="flex gap-3">
                  <MapPin size={18} className="mt-0.5 shrink-0 text-brand-500" />
                  Shop No.2, Sr. No. 14, Amar Medical Lane, opp. Shree Clinic & SMK Balloon, Jai Jawan Nagar,
                  Salwe Nagar, Pune, Maharashtra 411006
                </li>
                <li className="flex gap-3">
                  <Phone size={18} className="mt-0.5 shrink-0 text-brand-500" />
                  <a href="tel:+919511628350" className="hover:text-brand-600">095116 28350</a>
                </li>
                <li className="flex gap-3">
                  <Clock size={18} className="mt-0.5 shrink-0 text-brand-500" />
                  Open daily, 10:00 AM – 8:00 PM
                </li>
              </ul>
            </div>

            <div className="overflow-hidden rounded-xl border border-cloud-400 shadow-card">
              <iframe
                title="Computer Station location map"
                src="https://www.google.com/maps?q=18.5474114,73.8783849&z=16&output=embed"
                className="h-64 w-full"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
