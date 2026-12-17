import { useMemo, useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import { COURSES } from '../data/content';
import type { Course, CourseLevel } from '../types';
import { ResilientImage } from './ResilientImage';

interface CoursesSectionProps {
  enrolledCourseIds: string[];
  onSelectCourse: (course: Course) => void;
}

type FilterOption = 'الكل' | CourseLevel;

const FILTER_OPTIONS: FilterOption[] = ['الكل', 'مبتدئ', 'متوسط', 'متقدم'];

export function CoursesSection({
  enrolledCourseIds,
  onSelectCourse,
}: CoursesSectionProps) {
  const [selectedLevel, setSelectedLevel] = useState<FilterOption>('الكل');

  const filteredCourses = useMemo(() => {
    if (selectedLevel === 'الكل') return COURSES;
    return COURSES.filter((course) => course.level === selectedLevel);
  }, [selectedLevel]);

  return (
    <section
      id="courses"
      className="scroll-mt-20 bg-slate-50 py-16 dark:bg-navy-950/60 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header + Interactive Level Filter */}
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-6 dark:border-slate-800 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              خدماتنا التعليمية · 4 برامج تدريبية مدفوعة
            </p>
            <h2
              className="mt-1.5 font-display text-2xl font-extrabold text-navy-900 dark:text-white sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              كورسات عملية متخصصة في التداول وبناء المحافظ المالية
            </h2>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="group"
            aria-label="تصفية الكورسات حسب المستوى"
            className="inline-flex self-start rounded-lg border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-navy-900 md:self-auto"
          >
            {FILTER_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setSelectedLevel(option)}
                className={`h-8 whitespace-nowrap rounded-md px-3.5 text-xs font-semibold transition-colors ${
                  selectedLevel === option
                    ? 'bg-white text-navy-900 shadow-xs dark:bg-navy-800 dark:text-white'
                    : 'text-slate-600 hover:text-navy-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Courses 2x2 Editorial Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredCourses.map((course) => {
            const isEnrolled = enrolledCourseIds.includes(course.id);

            return (
              <article
                key={course.id}
                className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors duration-150 hover:border-slate-300 dark:border-slate-800 dark:bg-navy-900 dark:hover:border-slate-700"
              >
                {/* 4:3 Editorial Course Photograph */}
                <div className="aspect-[16/9] w-full overflow-hidden border-b border-slate-100 bg-navy-900 dark:border-slate-800">
                  <ResilientImage
                    src={course.image}
                    alt={course.imageAlt}
                    fallbackTitle={course.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    {/* Quiet Unboxed Metadata Line (Zero Pills) */}
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                      <span className="font-mono text-navy-900 dark:text-emerald-400">
                        {course.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>المستوى: {course.level}</span>
                      <span aria-hidden="true">·</span>
                      <span>المدة: {course.duration}</span>
                      <span aria-hidden="true">·</span>
                      <span>{course.lessonsCount}</span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold leading-snug text-navy-900 dark:text-white">
                      {course.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {course.description}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700 dark:border-slate-800 dark:text-slate-300">
                      {course.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Price & Registration Action */}
                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-200/80 pt-5 dark:border-slate-800">
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">رسوم البرنامج</p>
                      <p
                        className="font-mono text-2xl font-bold text-navy-900 tabular-nums dark:text-white"
                        dir="ltr"
                      >
                        ${course.priceUsd}
                        <span className="mr-1 font-sans text-xs font-medium text-slate-500 dark:text-slate-400">
                          {' '}
                          USD
                        </span>
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectCourse(course)}
                      className={`inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-5 text-sm font-bold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
                        isEnrolled
                          ? 'border border-emerald-600 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-500/60 dark:bg-emerald-950/60 dark:text-emerald-300 dark:hover:bg-emerald-950'
                          : 'bg-navy-900 text-white hover:bg-navy-800 dark:bg-emerald-600 dark:hover:bg-emerald-500'
                      }`}
                    >
                      {isEnrolled ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          <span>تم التسجيل · تفاصيل</span>
                        </>
                      ) : (
                        <>
                          <span>سجّل الآن</span>
                          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
