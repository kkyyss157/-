import { useState } from 'react';
import { Building2 } from 'lucide-react';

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
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const isError = !src || failedSrc === src;

  if (isError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0e0c18] via-[#17122a] to-[#08070c] text-center p-6 ${className}`}
      >
        <Building2
          className="w-9 h-9 opacity-70"
          style={{ color: 'var(--accent-primary)' }}
          aria-hidden="true"
        />
        <span className="text-xs tracking-wide text-[var(--text-secondary)]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailedSrc(src)}
      className={className}
    />
  );
}
