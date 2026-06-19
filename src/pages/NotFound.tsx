import { Link } from 'react-router-dom';
import { Cpu } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center bg-white px-4 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-brand-500">
        <Cpu size={32} />
      </span>
      <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-ink-300">Error 404</p>
      <h1 className="mt-3 font-display text-3xl font-extrabold text-ink-700">This page isn't on the bench</h1>
      <p className="mt-3 max-w-sm text-ink-400">The page you're looking for has been moved, repaired elsewhere, or never existed.</p>
      <Button to="/" className="mt-6">Back to Home</Button>
      <p className="mt-6 text-xs text-ink-400">
        Looking for something specific? <Link to="/contact" className="font-semibold text-brand-600 hover:underline">Contact us</Link>.
      </p>
    </section>
  );
}
