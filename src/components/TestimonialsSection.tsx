import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/content';

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="scroll-mt-20 border-t border-slate-200/80 bg-white py-16 dark:border-slate-800/80 dark:bg-navy-950 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
            قصص نجاح وتقييم عملاء
          </p>
          <h2
            className="mt-1.5 font-display text-2xl font-extrabold text-navy-900 dark:text-white sm:text-3xl"
            style={{ textWrap: 'balance' }}
          >
            نتائج ملموسة يرويها خريجو برامج Company X
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            تجارب حقيقية لمتداولين ومستثمرين اعتمدوا على بياناتنا وبرامجنا التدريبية في تطوير
            أدائهم المالي.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-6 dark:border-slate-800 dark:bg-navy-900/70"
            >
              <div>
                {/* Star Rating */}
                <div
                  className="flex items-center gap-1"
                  aria-label={`التقييم ${item.rating} من 5 نجوم`}
                >
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-amber-500 text-amber-500"
                      aria-hidden="true"
                    />
                  ))}
                  <span className="mr-2 font-mono text-xs font-semibold text-slate-600 tabular-nums dark:text-slate-400">
                    {item.rating}.0
                  </span>
                </div>

                {/* Concrete Outcome Highlight */}
                <p className="mt-4 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  {item.outcome}
                </p>

                {/* Quote */}
                <blockquote className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  «{item.quote}»
                </blockquote>
              </div>

              {/* Client Attribution */}
              <div className="mt-6 flex items-center gap-3.5 border-t border-slate-200 pt-4 dark:border-slate-800">
                <div
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy-900 font-display text-sm font-bold text-white dark:bg-navy-800 dark:text-emerald-400"
                >
                  {item.initials}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-bold text-navy-900 dark:text-white">
                    {item.name}
                  </p>
                  <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                    {item.role} · {item.location}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
