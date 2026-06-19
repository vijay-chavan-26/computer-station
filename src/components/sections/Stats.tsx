import { stats } from '@/data/content';

export default function Stats() {
  return (
    <section className="bg-brand-900 py-14">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((s) => (
          <div key={s.id} className="text-center">
            <p className="font-display text-3xl font-extrabold text-white sm:text-4xl">
              {s.value}
              {s.suffix && <span className="text-brand-300">{s.suffix}</span>}
            </p>
            <p className="mt-2 text-xs font-medium uppercase tracking-wide text-brand-200">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
