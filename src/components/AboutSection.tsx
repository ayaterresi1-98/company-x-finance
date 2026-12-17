import { COMPANY_STATS } from '../data/content';

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-y border-slate-200/80 bg-white py-16 dark:border-slate-800/80 dark:bg-navy-950 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Intro Column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              عن Company X
            </p>
            <h2
              className="mt-2 font-display text-2xl font-extrabold leading-tight text-navy-900 dark:text-white sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              مؤسسة مالية تجمع بين دقة البيانات والتدريب المنهجي
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              تأسست Company X لتوفير مرجع عربي موثوق لأسعار العملات الأجنبية وبناء ثقافة
              استثمارية منضبطة بعيداً عن التوقعات العشوائية، مع أدوات عملية ومحتوى تدريبي
              يُقدَّم بلغة واضحة ومباشرة.
            </p>
          </div>

          {/* Mission & Vision Separated by Clean Hairline Rules */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-7">
            <div className="border-t border-slate-200 pt-5 dark:border-slate-800">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                01. رسالتنا
              </p>
              <h3 className="mt-2 font-display text-lg font-bold text-navy-900 dark:text-white">
                تبسيط الأسواق العالمية بأدوات دقيقة
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                تمكين المتداولين والمستثمرين في العالم العربي من قراءة حركة العملات والمؤشرات
                الاقتصادية بشفافية كاملة، وتزويدهم بمنهجيات مدروسة لإدارة المخاطر وحماية رأس
                المال في مختلف ظروف السوق.
              </p>
            </div>

            <div className="border-t border-slate-200 pt-5 dark:border-slate-800">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                02. رؤيتنا
              </p>
              <h3 className="mt-2 font-display text-lg font-bold text-navy-900 dark:text-white">
                المرجع الأول للثقافة المالية الرصينة
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                أن نكون الشريك المعرفي والتقني الأكثر موثوقية للمستثمر العربي، عبر دمج البيانات
                اللحظية الموثقة مع التعليم المالي التطبيقي لبناء محافظ مستدامة طويلة الأجل.
              </p>
            </div>
          </div>
        </div>

        {/* 3 Key Stat Counters Strip */}
        <div className="mt-14 grid grid-cols-1 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800 md:grid-cols-3 md:divide-x md:divide-y-0 md:divide-x-reverse">
          {COMPANY_STATS.map((stat) => (
            <div key={stat.label} className="px-2 py-7 md:px-8 first:md:pr-0 last:md:pl-0">
              <p
                className="font-mono text-4xl font-bold tracking-tight text-navy-900 tabular-nums dark:text-emerald-400"
                dir="ltr"
              >
                {stat.value}
              </p>
              <p className="mt-2 font-display text-base font-bold text-navy-900 dark:text-white">
                {stat.label}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
