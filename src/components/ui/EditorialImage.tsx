import { useState } from 'react';
import { resolveMediaUrl } from '../../lib/media.ts';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  eager?: boolean;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  aspectClassName = 'aspect-[4/3]',
  eager = false,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);
  const resolved = resolveMediaUrl(src);

  return (
    <div
      className={`relative overflow-hidden bg-[#D8D0C3]/40 ${aspectClassName} ${className}`}
    >
      {failed ? (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[#D8D0C3]/55 px-6 text-center">
          <span className="font-editorial text-xl tracking-wide text-[#292925]/70">
            MAKON
          </span>
          <span className="mt-2 max-w-[24ch] text-xs text-[#292925]/55">
            {alt}
          </span>
        </div>
      ) : (
        <img
          src={resolved}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={eager ? 'eager' : 'lazy'}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
        />
      )}
    </div>
  );
}
