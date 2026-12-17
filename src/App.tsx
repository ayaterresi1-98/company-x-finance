import { useMemo, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CourseRegistrationModal } from './components/CourseRegistrationModal';
import { CoursesSection } from './components/CoursesSection';
import { ExchangeRatesSection } from './components/ExchangeRatesSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { NewsletterSection } from './components/NewsletterSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { useExchangeRates } from './hooks/useExchangeRates';
import { useTheme } from './hooks/useTheme';
import type { Course, CourseRegistration } from './types';

const REGISTRATIONS_STORAGE_KEY = 'company-x-course-registrations';

function loadStoredRegistrations(): Record<string, CourseRegistration> {
  try {
    const raw = localStorage.getItem(REGISTRATIONS_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, CourseRegistration>;
  } catch {
    return {};
  }
}

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const exchangeRates = useExchangeRates();

  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [registrations, setRegistrations] = useState<Record<string, CourseRegistration>>(
    loadStoredRegistrations
  );

  const enrolledCourseIds = useMemo(() => Object.keys(registrations), [registrations]);

  const handleRegisterCourse = (registration: CourseRegistration) => {
    setRegistrations((prev) => {
      const next = { ...prev, [registration.courseId]: registration };
      try {
        localStorage.setItem(REGISTRATIONS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-navy-950 dark:text-slate-100">
      <Navbar isDark={isDark} onToggleTheme={toggleTheme} />

      <main>
        <HeroSection
          rates={exchangeRates.rates}
          isLoading={exchangeRates.isLoading}
          lastUpdatedFormatted={exchangeRates.lastUpdatedFormatted}
        />

        <ExchangeRatesSection
          rates={exchangeRates.rates}
          isLoading={exchangeRates.isLoading}
          isRefreshing={exchangeRates.isRefreshing}
          isFallback={exchangeRates.isFallback}
          errorMessage={exchangeRates.errorMessage}
          lastUpdatedFormatted={exchangeRates.lastUpdatedFormatted}
          onRefresh={exchangeRates.refresh}
        />

        <AboutSection />

        <CoursesSection
          enrolledCourseIds={enrolledCourseIds}
          onSelectCourse={setSelectedCourse}
        />

        <TestimonialsSection />

        <NewsletterSection />
      </main>

      <Footer />

      <CourseRegistrationModal
        course={selectedCourse}
        existingRegistration={
          selectedCourse ? registrations[selectedCourse.id] : undefined
        }
        onClose={() => setSelectedCourse(null)}
        onRegister={handleRegisterCourse}
      />
    </div>
  );
}
