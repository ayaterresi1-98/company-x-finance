import { ArrowDownLeft, ArrowLeft } from 'lucide-react';
import { HERO_IMAGE, TRACKED_CURRENCIES } from '../data/content';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  rates: Record<string, number>;
  isLoading: boolean;
  lastUpdatedFormatted: string;
}

const FEATURED_CODES = ['EUR', 'GBP', 'SAR', 'AED'] as const;

export function HeroSection({
  rates,
  isLoading,
  lastUpdatedFormatted,
}: HeroSectionProps) {
  const featuredCurrencies = FEATURED_CODES.map((code) =>
    TRACKED_CURRENCIES.find((c) => c.code === code)
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <section className="border-b border-slate-200/80 bg-white dark:border-slate-800/80 dark:bg-navy-950">
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 lg:px-8 lg:pb-16 lg:pt-16">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Value Proposition */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              Company X للخدمات المالية والتدريب الاحترافي
            </p>

            <h1
              className="mt-4 font-display font-extrabold leading-[1.22] tracking-tight text-navy-900 dark:text-white"
              style={{
                fontSize: 'clamp(2.15rem, 3.8vw, 3.35rem)',
                textWrap: 'balance',
              }}
            >
              بيانات الصرف العالمية لحظة بلحظة، وقرارات مالية مبنية على المعرفة
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              نضع بين يديك مؤشرات أسعار الصرف المباشرة للعملات الرئيسية مقابل الدولار الأمريكي،
              إلى جانب برامج تدريبية متخصصة في التداول والتحليل المالي وبناء المحافظ الاستثمارية.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#rates"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-navy-900 px-6 py-3 text-sm font-bold text-white transition-colors duration-150 hover:bg-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-500"
              >
                <span>استعرض أسعار الصرف</span>
                <ArrowDownLeft className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#courses"
                className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap shrink-0 text-sm font-semibold text-navy-900 underline-offset-8 transition-colors duration-150 hover:text-emerald-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600 dark:text-slate-200 dark:hover:text-emerald-400"
              >
                <span>تصفح الكورسات التدريبية</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-200/80 pt-5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              <span>تحديث مباشر مقابل USD</span>
              <span aria-hidden="true">·</span>
              <span>محوّل عملات فوري</span>
              <span aria-hidden="true">·</span>
              <span>4 مسارات تدريبية معتمدة</span>
            </div>
          </div>

          {/* Architectural Fintech Focal Visual */}
          <div className="relative min-h-[280px] overflow-hidden rounded-xl border border-slate-200/90 bg-navy-900 dark:border-slate-800 lg:col-span-6 lg:min-h-[430px]">
            <ResilientImage
              src={HERO_IMAGE.src}
              alt={HERO_IMAGE.alt}
              fallbackTitle="Company X Financial Intelligence"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/90 via-navy-950/55 to-transparent p-5 sm:p-6">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-emerald-300">
                    مرصد العملات العالمية · USD Base
                  </p>
                  <p className="mt-1 font-display text-base font-bold text-white">
                    رؤية واضحة للأسواق دون ضجيج
                  </p>
                </div>
                <p className="text-xs text-slate-200 tabular-nums">
                  آخر تحديث: {isLoading ? 'جارٍ التحديث...' : lastUpdatedFormatted}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Quick Live USD Benchmark Strip */}
        <div className="mt-10 grid grid-cols-2 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800 sm:grid-cols-4 sm:divide-x sm:divide-y-0 sm:divide-x-reverse">
          {featuredCurrencies.map((currency) => {
            const value = rates[currency.code] ?? currency.fallbackRate;
            return (
              <a
                key={currency.code}
                href="#rates"
                className="group flex flex-col justify-between px-4 py-4 transition-colors duration-150 hover:bg-slate-50 dark:hover:bg-navy-900/70 sm:px-5"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="truncate font-medium">{currency.nameAr}</span>
                  <span className="font-mono font-semibold text-slate-700 dark:text-slate-300" dir="ltr">
                    USD/{currency.code}
                  </span>
                </div>
                <div className="mt-2 flex items-baseline justify-between gap-2">
                  {isLoading ? (
                    <div className="h-6 w-20 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                  ) : (
                    <span
                      className="font-mono text-xl font-semibold text-navy-900 tabular-nums dark:text-white"
                      dir="ltr"
                    >
                      {value.toFixed(currency.decimals)}
                    </span>
                  )}
                  <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    {currency.symbol}
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
