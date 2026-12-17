import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Mail } from 'lucide-react';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const STORAGE_KEY = 'company-x-newsletter-email';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalized = email.trim();

    if (!normalized) {
      setError('يرجى إدخال عنوان بريدك الإلكتروني للمتابعة.');
      return;
    }

    if (!EMAIL_REGEX.test(normalized)) {
      setError('صيغة البريد الإلكتروني غير صحيحة، يرجى التحقق والمحاولة مجدداً.');
      return;
    }

    try {
      localStorage.setItem(STORAGE_KEY, normalized);
    } catch {
      // Ignore storage errors
    }

    setError(null);
    setSubscribedEmail(normalized);
    setEmail('');
  };

  const handleReset = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setSubscribedEmail(null);
    setError(null);
  };

  return (
    <section
      id="newsletter"
      className="scroll-mt-20 bg-navy-900 py-16 text-white dark:border-t dark:border-slate-800 dark:bg-navy-900 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-emerald-400">
              الاشتراك البريدي · نشرة Company X الأسبوعية
            </p>
            <h2
              className="mt-2 font-display text-2xl font-extrabold leading-tight text-white sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              احصل على ملخص أسعار الصرف وأهم الأحداث الاقتصادية كل أسبوع
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              نرسل لك تقريراً تحليلياً موجزاً حول حركة العملات الرئيسية، قرارات البنوك المركزية،
              ومواعيد الدفعات الجديدة من الكورسات التدريبية — دون رسائل مزعجة.
            </p>
          </div>

          <div className="lg:col-span-6">
            {subscribedEmail ? (
              <div
                role="status"
                className="rounded-xl border border-emerald-500/40 bg-navy-950/60 p-6"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-base font-bold text-white">
                      تم تفعيل اشتراكك بنجاح
                    </h3>
                    <p className="mt-1 text-sm text-slate-300">
                      ستصلك النشرة المالية الأسبوعية على البريد{' '}
                      <span className="font-mono text-emerald-300" dir="ltr">
                        {subscribedEmail}
                      </span>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-3 text-xs font-semibold text-slate-300 underline underline-offset-4 transition-colors hover:text-white"
                    >
                      تغيير البريد الإلكتروني
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-xl border border-white/10 bg-navy-950/50 p-5 sm:p-6"
              >
                <label
                  htmlFor="newsletter-email"
                  className="mb-2 block text-xs font-semibold text-slate-200"
                >
                  البريد الإلكتروني
                </label>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <div className="relative flex-1">
                    <Mail
                      className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      id="newsletter-email"
                      type="email"
                      dir="ltr"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="you@domain.com"
                      aria-invalid={Boolean(error)}
                      aria-describedby={error ? 'newsletter-error' : undefined}
                      className="h-12 w-full rounded-lg border border-slate-700 bg-navy-900 pl-4 pr-10 text-left text-sm text-white placeholder:text-slate-400 transition-colors focus:border-emerald-400 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="h-12 shrink-0 whitespace-nowrap rounded-lg bg-emerald-600 px-6 text-sm font-bold text-white transition-colors duration-150 hover:bg-emerald-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                  >
                    اشترك الآن
                  </button>
                </div>

                {error ? (
                  <div
                    id="newsletter-error"
                    role="alert"
                    className="mt-3 flex items-center gap-2 text-xs font-medium text-rose-300"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{error}</span>
                  </div>
                ) : (
                  <p className="mt-3 text-xs text-slate-400">
                    يمكنك إلغاء الاشتراك في أي وقت بنقرة واحدة. نحترم خصوصية بياناتك بالكامل.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
