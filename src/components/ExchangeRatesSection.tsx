import { useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeftRight,
  Calculator,
  LayoutGrid,
  RefreshCw,
  Search,
  Table as TableIcon,
  X,
} from 'lucide-react';
import { TRACKED_CURRENCIES } from '../data/content';
import type { CurrencyCode } from '../types';

interface ExchangeRatesSectionProps {
  rates: Record<string, number>;
  isLoading: boolean;
  isRefreshing: boolean;
  isFallback: boolean;
  errorMessage: string | null;
  lastUpdatedFormatted: string;
  onRefresh: () => Promise<void>;
}

interface SelectableCurrency {
  code: CurrencyCode;
  nameAr: string;
  symbol: string;
  decimals: number;
}

const ALL_CONVERTER_CURRENCIES: SelectableCurrency[] = [
  { code: 'USD', nameAr: 'الدولار الأمريكي', symbol: '$', decimals: 2 },
  ...TRACKED_CURRENCIES.map((c) => ({
    code: c.code,
    nameAr: c.nameAr,
    symbol: c.symbol,
    decimals: c.decimals,
  })),
];

export function ExchangeRatesSection({
  rates,
  isLoading,
  isRefreshing,
  isFallback,
  errorMessage,
  lastUpdatedFormatted,
  onRefresh,
}: ExchangeRatesSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');

  // Currency converter state
  const [amountInput, setAmountInput] = useState('1000');
  const [fromCurrency, setFromCurrency] = useState<CurrencyCode>('USD');
  const [toCurrency, setToCurrency] = useState<CurrencyCode>('SAR');
  const converterRef = useRef<HTMLDivElement | null>(null);

  const parsedAmount = useMemo(() => {
    const cleaned = amountInput.replace(/,/g, '').trim();
    const num = Number(cleaned);
    return Number.isFinite(num) && num >= 0 ? num : 0;
  }, [amountInput]);

  const conversion = useMemo(() => {
    const fromRate = fromCurrency === 'USD' ? 1 : (rates[fromCurrency] ?? 1);
    const toRate = toCurrency === 'USD' ? 1 : (rates[toCurrency] ?? 1);
    const unitRate = toRate / fromRate;
    const result = parsedAmount * unitRate;
    return { unitRate, result };
  }, [fromCurrency, toCurrency, parsedAmount, rates]);

  const filteredCurrencies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return TRACKED_CURRENCIES;
    return TRACKED_CURRENCIES.filter(
      (c) =>
        c.code.toLowerCase().includes(q) ||
        c.nameAr.includes(searchQuery.trim()) ||
        c.countryAr.includes(searchQuery.trim())
    );
  }, [searchQuery]);

  const handleSwapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const handleSelectForConverter = (code: Exclude<CurrencyCode, 'USD'>) => {
    setFromCurrency('USD');
    setToCurrency(code);
    converterRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const toMeta = ALL_CONVERTER_CURRENCIES.find((c) => c.code === toCurrency);

  return (
    <section
      id="rates"
      className="scroll-mt-20 bg-slate-50 py-16 dark:bg-navy-950/60 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 dark:border-slate-800 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              أسعار الصرف المباشرة
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold text-navy-900 dark:text-white sm:text-3xl">
              مؤشر العملات الرئيسية مقابل الدولار الأمريكي
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
              <span>العملة الأساسية: USD</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                آخر تحديث: {isLoading ? 'جارٍ جلب الأسعار...' : lastUpdatedFormatted}
              </span>
              <span aria-hidden="true">·</span>
              <span
                className={
                  isFallback
                    ? 'font-medium text-amber-700 dark:text-amber-400'
                    : 'font-medium text-emerald-700 dark:text-emerald-400'
                }
              >
                {isFallback ? 'بيانات مرجعية احتياطية' : 'اتصال مباشر عبر open.er-api.com'}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => void onRefresh()}
            disabled={isLoading || isRefreshing}
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 self-start whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-navy-900 transition-colors duration-150 hover:border-navy-900 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-100 dark:hover:border-slate-500 dark:hover:bg-navy-800 md:self-auto"
          >
            <RefreshCw
              className={`h-4 w-4 ${isLoading || isRefreshing ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span>{isRefreshing ? 'جارٍ التحديث...' : 'تحديث الأسعار'}</span>
          </button>
        </div>

        {/* Fallback Notice Banner (Color + Icon + Clear Arabic Text) */}
        {isFallback && errorMessage && (
          <div
            role="status"
            className="mt-6 flex items-start gap-3 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950 dark:border-amber-800/80 dark:bg-amber-950/40 dark:text-amber-200"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
            <p className="leading-relaxed">{errorMessage}</p>
          </div>
        )}

        {/* Quick Currency Converter Calculator */}
        <div
          ref={converterRef}
          className="mt-8 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-navy-900 sm:p-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-5">
            <div className="flex items-center gap-2.5">
              <Calculator className="h-5 w-5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
              <h3 className="font-display text-lg font-bold text-navy-900 dark:text-white">
                محوّل العملات الفوري
              </h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              احسب قيمة أي مبلغ فورياً حسب أحدث سعر صرف
            </p>
          </div>

          <div className="grid grid-cols-1 items-end gap-4 lg:grid-cols-12">
            {/* Amount Input */}
            <div className="lg:col-span-3">
              <label
                htmlFor="fx-amount"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                المبلغ
              </label>
              <input
                id="fx-amount"
                type="number"
                min="0"
                step="any"
                inputMode="decimal"
                value={amountInput}
                onChange={(e) => setAmountInput(e.target.value)}
                dir="ltr"
                className="h-11 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 text-left font-mono text-base font-semibold text-navy-900 tabular-nums transition-colors focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-navy-950 dark:text-white dark:focus:border-emerald-500"
              />
            </div>

            {/* From Currency */}
            <div className="lg:col-span-3">
              <label
                htmlFor="fx-from"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                من عملة
              </label>
              <select
                id="fx-from"
                value={fromCurrency}
                onChange={(e) => setFromCurrency(e.target.value as CurrencyCode)}
                className="h-11 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 text-sm font-medium text-navy-900 transition-colors focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-navy-950 dark:text-white dark:focus:border-emerald-500"
              >
                {ALL_CONVERTER_CURRENCIES.map((cur) => (
                  <option key={cur.code} value={cur.code}>
                    {cur.code} — {cur.nameAr}
                  </option>
                ))}
              </select>
            </div>

            {/* Swap Button */}
            <div className="flex justify-center lg:col-span-1">
              <button
                type="button"
                onClick={handleSwapCurrencies}
                aria-label="تبديل العملتين"
                title="تبديل العملتين"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-300 bg-slate-50 text-navy-900 transition-colors duration-150 hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:border-slate-700 dark:bg-navy-950 dark:text-slate-200 dark:hover:border-emerald-500 dark:hover:text-emerald-400"
              >
                <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* To Currency */}
            <div className="lg:col-span-3">
              <label
                htmlFor="fx-to"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                إلى عملة
              </label>
              <select
                id="fx-to"
                value={toCurrency}
                onChange={(e) => setToCurrency(e.target.value as CurrencyCode)}
                className="h-11 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 text-sm font-medium text-navy-900 transition-colors focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-navy-950 dark:text-white dark:focus:border-emerald-500"
              >
                {ALL_CONVERTER_CURRENCIES.map((cur) => (
                  <option key={cur.code} value={cur.code}>
                    {cur.code} — {cur.nameAr}
                  </option>
                ))}
              </select>
            </div>

            {/* Quick Presets */}
            <div className="flex items-center gap-1.5 lg:col-span-2">
              {['100', '1000', '5000'].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAmountInput(preset)}
                  className={`h-11 flex-1 rounded-lg border text-xs font-mono font-medium transition-colors ${
                    amountInput === preset
                      ? 'border-navy-900 bg-navy-900 text-white dark:border-emerald-600 dark:bg-emerald-600'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-navy-950 dark:text-slate-300'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          {/* Conversion Result Summary Row */}
          <div className="mt-6 flex flex-col justify-between gap-3 border-t border-slate-200 pt-5 dark:border-slate-800 sm:flex-row sm:items-baseline">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                النتيجة المحسوبة
              </p>
              <div className="mt-1 flex flex-wrap items-baseline gap-2.5">
                <span
                  className="font-mono text-2xl font-bold text-emerald-700 tabular-nums dark:text-emerald-400 sm:text-3xl"
                  dir="ltr"
                >
                  {conversion.result.toLocaleString('en-US', {
                    minimumFractionDigits: Math.min(toMeta?.decimals ?? 2, 2),
                    maximumFractionDigits: toMeta?.decimals ?? 4,
                  })}
                </span>
                <span className="font-mono text-sm font-semibold text-navy-900 dark:text-slate-200">
                  {toCurrency}
                </span>
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  ({toMeta?.nameAr})
                </span>
              </div>
            </div>

            <div className="text-xs text-slate-500 dark:text-slate-400">
              <span>سعر الصرف المعتمد: </span>
              <span className="font-mono font-semibold text-navy-900 tabular-nums dark:text-slate-200" dir="ltr">
                1 {fromCurrency} = {conversion.unitRate.toFixed(4)} {toCurrency}
              </span>
            </div>
          </div>
        </div>

        {/* Search & View Toggle Controls */}
        <div className="mt-8 flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:max-w-sm">
            <Search
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث بالعملة أو الرمز (مثل EUR، ريال، مصر)..."
              aria-label="البحث في أسعار الصرف"
              className="h-10 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-10 text-sm text-navy-900 placeholder:text-slate-400 transition-colors focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-navy-900 dark:text-white dark:placeholder:text-slate-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="مسح البحث"
                className="absolute left-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Functional Segmented View Control */}
          <div
            role="group"
            aria-label="طريقة عرض أسعار الصرف"
            className="inline-flex self-start rounded-lg border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-navy-900 sm:self-auto"
          >
            <button
              type="button"
              onClick={() => setViewMode('cards')}
              className={`inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-md px-3 text-xs font-semibold transition-colors ${
                viewMode === 'cards'
                  ? 'bg-white text-navy-900 shadow-xs dark:bg-navy-800 dark:text-white'
                  : 'text-slate-600 hover:text-navy-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              <span>بطاقات</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-md px-3 text-xs font-semibold transition-colors ${
                viewMode === 'table'
                  ? 'bg-white text-navy-900 shadow-xs dark:bg-navy-800 dark:text-white'
                  : 'text-slate-600 hover:text-navy-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <TableIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>جدول</span>
            </button>
          </div>
        </div>

        {/* Empty Search State */}
        {filteredCurrencies.length === 0 ? (
          <div className="mt-6 rounded-xl border border-slate-200 bg-white px-6 py-12 text-center dark:border-slate-800 dark:bg-navy-900">
            <p className="text-base font-semibold text-navy-900 dark:text-white">
              لا توجد عملات مطابقة لـ «{searchQuery}»
            </p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              جرّب البحث برمز العملة مثل EUR أو SAR أو اسم الدولة.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="mt-4 inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 px-4 text-sm font-semibold text-navy-900 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-white dark:hover:bg-navy-800"
            >
              إعادة ضبط البحث
            </button>
          </div>
        ) : viewMode === 'cards' ? (
          /* Sleek Cards Grid */
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filteredCurrencies.map((currency) => {
              const rate = rates[currency.code] ?? currency.fallbackRate;
              const inverse = rate > 0 ? 1 / rate : 0;
              return (
                <article
                  key={currency.code}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors duration-150 hover:border-slate-300 dark:border-slate-800 dark:bg-navy-900 dark:hover:border-slate-700"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-base font-bold text-navy-900 dark:text-white">
                          {currency.nameAr}
                        </h3>
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                          {currency.countryAr}
                        </p>
                      </div>
                      <span
                        className="font-mono text-sm font-semibold text-navy-900 dark:text-emerald-400"
                        dir="ltr"
                      >
                        {currency.code}
                      </span>
                    </div>

                    <div className="mt-5">
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        1 دولار أمريكي يساوي
                      </p>
                      {isLoading ? (
                        <div className="mt-1.5 h-8 w-28 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                      ) : (
                        <div className="mt-1 flex items-baseline gap-2">
                          <span
                            className="font-mono text-2xl font-bold text-emerald-700 tabular-nums dark:text-emerald-400"
                            dir="ltr"
                          >
                            {rate.toFixed(currency.decimals)}
                          </span>
                          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                            {currency.symbol}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5 text-xs dark:border-slate-800">
                    <span className="font-mono text-slate-500 tabular-nums dark:text-slate-400" dir="ltr">
                      1 {currency.code} = ${inverse.toFixed(4)}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSelectForConverter(currency.code)}
                      className="whitespace-nowrap font-semibold text-navy-900 transition-colors hover:text-emerald-700 dark:text-slate-200 dark:hover:text-emerald-400"
                    >
                      تحويل
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* Precision Tabular View */
          <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-navy-900">
            <table className="w-full min-w-[640px] border-collapse text-right">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-navy-950/60 dark:text-slate-400">
                  <th className="px-5 py-3.5">العملة</th>
                  <th className="px-5 py-3.5">الرمز</th>
                  <th className="px-5 py-3.5">سعر الصرف (مقابل 1 USD)</th>
                  <th className="px-5 py-3.5">القيمة بالدولار (1 وحدة)</th>
                  <th className="px-5 py-3.5 text-left">إجراء</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm dark:divide-slate-800">
                {filteredCurrencies.map((currency) => {
                  const rate = rates[currency.code] ?? currency.fallbackRate;
                  const inverse = rate > 0 ? 1 / rate : 0;
                  return (
                    <tr
                      key={currency.code}
                      className="transition-colors hover:bg-slate-50/80 dark:hover:bg-navy-800/40"
                    >
                      <td className="px-5 py-4">
                        <div className="font-semibold text-navy-900 dark:text-white">
                          {currency.nameAr}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {currency.countryAr}
                        </div>
                      </td>
                      <td className="px-5 py-4 font-mono font-semibold text-slate-700 dark:text-slate-300" dir="ltr">
                        {currency.code}
                      </td>
                      <td className="px-5 py-4">
                        {isLoading ? (
                          <div className="h-5 w-20 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                        ) : (
                          <span
                            className="font-mono font-bold text-emerald-700 tabular-nums dark:text-emerald-400"
                            dir="ltr"
                          >
                            {rate.toFixed(currency.decimals)} {currency.code}
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-4 font-mono text-slate-600 tabular-nums dark:text-slate-300" dir="ltr">
                        ${inverse.toFixed(4)} USD
                      </td>
                      <td className="px-5 py-4 text-left">
                        <button
                          type="button"
                          onClick={() => handleSelectForConverter(currency.code)}
                          className="inline-flex h-8 items-center justify-center whitespace-nowrap rounded-md border border-slate-200 px-3 text-xs font-semibold text-navy-900 transition-colors hover:border-emerald-600 hover:text-emerald-700 dark:border-slate-700 dark:text-slate-200 dark:hover:border-emerald-500 dark:hover:text-emerald-400"
                        >
                          حساب في المحوّل
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
