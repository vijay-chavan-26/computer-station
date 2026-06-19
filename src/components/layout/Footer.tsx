import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock, Cpu, Globe } from 'lucide-react';
import { areasServed } from '@/data/content';

export default function Footer() {
  return (
    <footer className="border-t border-cloud-400 bg-cloud-200">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                <Cpu size={20} />
              </span>
              <span className="font-display text-lg font-bold text-ink-700">
                Computer<span className="text-brand-500">Station</span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ink-400">
              Pune's bench for laptops, desktops, CCTV, printers and IT scrap — repair, refurbish and resell,
              trusted with a 4.9-star reputation.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-ink-700">Quick Links</h3>
            <ul className="mt-4 space-y-2 text-sm text-ink-400">
              <li><Link to="/services" className="hover:text-brand-600">Services</Link></li>
              <li><Link to="/scrap-and-refurbished" className="hover:text-brand-600">Scrap & Refurbished</Link></li>
              <li><Link to="/gallery" className="hover:text-brand-600">Gallery</Link></li>
              <li><Link to="/about" className="hover:text-brand-600">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-brand-600">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-ink-700">Areas We Serve</h3>
            <ul className="mt-4 grid grid-cols-2 gap-y-2 text-sm text-ink-400">
              <li>Pune (all areas)</li>
              {areasServed.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-ink-700">Visit Us</h3>
            <ul className="mt-4 space-y-3 text-sm text-ink-400">
              <li className="flex gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0 text-brand-500" />
                Shop No.2, Sr. No. 14, Amar Medical Lane, Jai Jawan Nagar, Pune 411006
              </li>
              <li className="flex gap-2">
                <Phone size={16} className="mt-0.5 shrink-0 text-brand-500" />
                <a href="tel:+919511628350" className="hover:text-brand-600">095116 28350</a>
              </li>
              <li className="flex gap-2">
                <Clock size={16} className="mt-0.5 shrink-0 text-brand-500" />
                Open daily · 10:00 AM – 8:00 PM
              </li>
              <li className="flex gap-2">
                <Globe size={16} className="mt-0.5 shrink-0 text-brand-500" />
                <a href="https://computerstations.in" target="_blank" rel="noreferrer" className="hover:text-brand-600">
                  computerstations.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-cloud-400 pt-6 text-xs text-ink-400 sm:flex-row">
          <p>© {new Date().getFullYear()} Computer Station, Pune. All rights reserved.</p>
          <p className="font-semibold text-ink-500">4.9 ★ on Google · 15 reviews</p>
        </div>
      </div>
    </footer>
  );
}
