import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import type { Course, CourseRegistration } from '../types';

interface CourseRegistrationModalProps {
  course: Course | null;
  existingRegistration?: CourseRegistration;
  onClose: () => void;
  onRegister: (registration: CourseRegistration) => void;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function CourseRegistrationModal({
  course,
  existingRegistration,
  onClose,
  onRegister,
}: CourseRegistrationModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [experience, setExperience] = useState('مبتدئ في الأسواق المالية');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [completedRegistration, setCompletedRegistration] =
    useState<CourseRegistration | null>(null);

  useEffect(() => {
    if (!course) return;
    setFullName('');
    setEmail('');
    setPhone('');
    setExperience('مبتدئ في الأسواق المالية');
    setErrors({});
    setCompletedRegistration(existingRegistration ?? null);
  }, [course, existingRegistration]);

  useEffect(() => {
    if (!course) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [course, onClose]);

  if (!course) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (fullName.trim().length < 3) {
      nextErrors.fullName = 'يرجى إدخال الاسم الكامل (3 أحرف على الأقل).';
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = 'يرجى إدخال بريد إلكتروني صحيح.';
    }
    if (phone.trim().replace(/\D/g, '').length < 8) {
      nextErrors.phone = 'يرجى إدخال رقم هاتف صحيح للتواصل.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const referenceCode = `CX-${Math.floor(100000 + Math.random() * 900000)}`;
    const registration: CourseRegistration = {
      courseId: course.id,
      courseTitle: course.title,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      experience,
      referenceCode,
      submittedAt: new Date().toISOString(),
    };

    onRegister(registration);
    setCompletedRegistration(registration);
    setErrors({});
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/75 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-navy-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-5 dark:border-slate-800">
          <div>
            <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              التسجيل في البرنامج التدريبي
            </p>
            <h3
              id="course-modal-title"
              className="mt-1 font-display text-lg font-bold text-navy-900 dark:text-white"
            >
              {course.title}
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <span>المستوى: {course.level}</span>
              <span aria-hidden="true"> · </span>
              <span>المدة: {course.duration}</span>
              <span aria-hidden="true"> · </span>
              <span className="font-mono font-semibold text-navy-900 dark:text-slate-200" dir="ltr">
                ${course.priceUsd} USD
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق نافذة التسجيل"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-navy-900 dark:text-slate-400 dark:hover:bg-navy-800 dark:hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="px-6 py-6">
          {completedRegistration ? (
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <h4 className="mt-4 font-display text-xl font-bold text-navy-900 dark:text-white">
                تم استلام طلب تسجيلك بنجاح
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                شكراً لك يا <span className="font-semibold text-navy-900 dark:text-white">{completedRegistration.fullName}</span>.
                سيتواصل معك فريق القبول في Company X عبر البريد الإلكتروني{' '}
                <span className="font-mono text-xs" dir="ltr">
                  {completedRegistration.email}
                </span>{' '}
                لإتمام إجراءات الانضمام وجدول الجلسات.
              </p>

              <div className="mt-5 flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm dark:border-slate-800 dark:bg-navy-950">
                <span className="text-slate-600 dark:text-slate-400">رقم المرجع</span>
                <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400" dir="ltr">
                  {completedRegistration.referenceCode}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="mt-6 h-11 w-full rounded-lg bg-navy-900 text-sm font-bold text-white transition-colors hover:bg-navy-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
              >
                إغلاق والعودة للمنصة
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="reg-name"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  الاسم الكامل
                </label>
                <input
                  id="reg-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="مثال: أحمد عبد الله"
                  className="h-11 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-navy-950 dark:text-white"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="reg-email"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  البريد الإلكتروني
                </label>
                <input
                  id="reg-email"
                  type="email"
                  dir="ltr"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="h-11 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 text-left text-sm text-navy-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-navy-950 dark:text-white"
                />
                {errors.email && (
                  <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="reg-phone"
                    className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    رقم الهاتف / واتساب
                  </label>
                  <input
                    id="reg-phone"
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+966 5X XXX XXXX"
                    className="h-11 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 text-left font-mono text-sm text-navy-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-navy-950 dark:text-white"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="reg-exp"
                    className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    خبرتك الحالية
                  </label>
                  <select
                    id="reg-exp"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className="h-11 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 text-sm text-navy-900 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-navy-950 dark:text-white"
                  >
                    <option value="مبتدئ في الأسواق المالية">مبتدئ في الأسواق المالية</option>
                    <option value="خبرة أقل من سنة">خبرة أقل من سنة</option>
                    <option value="خبرة 1 إلى 3 سنوات">خبرة 1 إلى 3 سنوات</option>
                    <option value="مستثمر / متداول متمرس">مستثمر / متداول متمرس</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
                <button
                  type="button"
                  onClick={onClose}
                  className="h-11 rounded-lg border border-slate-300 px-4 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-navy-800"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="h-11 rounded-lg bg-navy-900 px-6 text-sm font-bold text-white transition-colors hover:bg-navy-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
                >
                  تأكيد التسجيل
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
