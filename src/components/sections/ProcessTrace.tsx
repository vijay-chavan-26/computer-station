import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { processSteps } from '@/data/content';
import SectionHeading from '@/components/ui/SectionHeading';

export default function ProcessTrace() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const timer = setInterval(() => {
      setProgress((p) => (p < 100 ? p + 2 : p));
    }, 24);
    return () => clearInterval(timer);
  }, [inView]);

  const stepCount = processSteps.length;
  // Centers of N equal grid columns sit at (2i+1)/(2N) of the row width.
  const firstCenterPct = (100 / stepCount) * 0.5;
  const lastCenterPct = 100 - firstCenterPct;

  return (
    <section className="bg-cloud-200 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How It Works"
          title="From scrap to second life, in five steps"
          description="This is our literal workflow — every laptop, desktop or bulk pickup follows this exact path before it leaves the shop again."
          align="center"
        />

        <div ref={ref} className="relative mt-16">
          <svg
            viewBox="0 0 1000 40"
            className="absolute left-0 top-6 z-0 hidden w-full -translate-y-1/2 lg:block"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <line
              x1={firstCenterPct * 10}
              y1="20"
              x2={lastCenterPct * 10}
              y2="20"
              stroke="#E3E8EF"
              strokeWidth="3"
            />
            <motion.line
              x1={firstCenterPct * 10}
              y1="20"
              x2={lastCenterPct * 10}
              y2="20"
              stroke="#1456D6"
              strokeWidth="3"
              initial={{ pathLength: 0 }}
              animate={inView ? { pathLength: progress / 100 } : { pathLength: 0 }}
              transition={{ ease: 'linear' }}
            />
          </svg>

          <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-5 lg:gap-6">
            {processSteps.map((step, i) => {
              const threshold = (i / (processSteps.length - 1)) * 100;
              const lit = progress >= threshold;
              return (
                <div key={step.id} className="relative flex flex-col items-start lg:items-center lg:text-center">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold transition-colors duration-300 ${
                      lit
                        ? 'border-brand-500 bg-brand-500 text-white shadow-card'
                        : 'border-cloud-400 bg-white text-ink-300'
                    }`}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <h3
                    className={`mt-4 font-display text-base font-bold transition-colors duration-300 ${
                      lit ? 'text-ink-700' : 'text-ink-300'
                    }`}
                  >
                    {step.label}
                  </h3>
                  <p className="mt-2 max-w-[200px] text-sm leading-relaxed text-ink-400">{step.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
