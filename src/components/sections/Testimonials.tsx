import { Star } from 'lucide-react';
import { reviews, ratingSummary } from '@/data/reviews';
import SectionHeading from '@/components/ui/SectionHeading';
import Card from '@/components/ui/Card';

export default function Testimonials() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Customer Log"
            title="What people say after they pick up their device"
          />
          <div className="flex items-center gap-3 rounded-xl border border-cloud-400 bg-cloud-200 px-5 py-3">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} className="fill-amber-500 text-amber-500" />
              ))}
            </div>
            <span className="font-display text-lg font-bold text-ink-700">{ratingSummary.average}</span>
            <span className="text-xs text-ink-400">/ {ratingSummary.total} Google reviews</span>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {reviews.map((review) => (
            <Card key={review.id} className="flex flex-col justify-between">
              <div>
                <div className="flex">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} size={14} className="fill-amber-500 text-amber-500" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink-500">&ldquo;{review.text}&rdquo;</p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-cloud-400 pt-4">
                <div>
                  <p className="font-display text-sm font-bold text-ink-700">{review.name}</p>
                  <p className="text-[11px] text-ink-400">{review.timeframe}</p>
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-wide text-ink-300">via {review.source}</span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
