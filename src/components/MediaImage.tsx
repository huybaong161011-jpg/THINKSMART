import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface MediaImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function MediaImage({ src, alt, className = '', fallbackTitle }: MediaImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-navy-900 via-navy-800 to-brand-800 text-white p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <BookOpen className="h-8 w-8 text-blue-200 mb-3" aria-hidden="true" />
        <p className="text-sm font-medium text-blue-50 max-w-xs">{fallbackTitle || alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
