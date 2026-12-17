import { useState } from 'react';
import { BarChart3 } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-navy-900 via-navy-800 to-slate-900 p-6 text-center text-slate-200 ${className}`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-white/15 bg-white/5">
          <BarChart3 className="h-6 w-6 text-emerald-400" aria-hidden="true" />
        </div>
        {fallbackTitle && (
          <p className="font-display text-sm font-semibold text-white">{fallbackTitle}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
