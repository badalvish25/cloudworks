import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  containerClassName?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  className = 'w-full h-full object-cover',
  containerClassName = '',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-zinc-100 via-zinc-50 to-zinc-200 p-6 text-center text-zinc-600 ${containerClassName}`}
      >
        <ImageIcon className="h-7 w-7 text-zinc-400" aria-hidden="true" />
        <span className="text-sm font-medium text-zinc-700">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-zinc-100 ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
      />
    </div>
  );
}
