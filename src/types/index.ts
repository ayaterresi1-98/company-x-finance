export type CurrencyCode =
  | 'USD'
  | 'EUR'
  | 'GBP'
  | 'TRY'
  | 'SAR'
  | 'AED'
  | 'EGP'
  | 'JOD'
  | 'JPY';

export interface CurrencyMeta {
  code: Exclude<CurrencyCode, 'USD'>;
  nameAr: string;
  countryAr: string;
  symbol: string;
  decimals: number;
  fallbackRate: number;
}

export interface ExchangeRateApiResponse {
  result: 'success' | 'error';
  base_code: string;
  time_last_update_unix: number;
  time_last_update_utc: string;
  time_next_update_utc?: string;
  rates: Record<string, number>;
}

export type CourseLevel = 'مبتدئ' | 'متوسط' | 'متقدم';

export interface Course {
  id: string;
  number: string;
  title: string;
  priceUsd: number;
  duration: string;
  lessonsCount: string;
  level: CourseLevel;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface CourseRegistration {
  courseId: string;
  courseTitle: string;
  fullName: string;
  email: string;
  phone: string;
  experience: string;
  referenceCode: string;
  submittedAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  initials: string;
  rating: number;
  outcome: string;
  quote: string;
}

export interface CompanyStat {
  value: string;
  label: string;
  detail: string;
}
