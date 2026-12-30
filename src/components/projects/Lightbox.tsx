import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { resolveMediaUrl } from '../../lib/media.ts';
import { useI18n } from '../../i18n/I18nContext.tsx';

interface LightboxProps {
  images: string[];
  activeIndex: number | null;
  altPrefix: string;
  onClose: () => void;
  onChange: (nextIndex: number) => void;
}

export function Lightbox({
  images,
  activeIndex,
  altPrefix,
  onClose,
  onChange,
}: LightboxProps) {
  const { t } = useI18n();

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChange((activeIndex + 1) % images.length);
      if (e.key === 'ArrowLeft')
        onChange((activeIndex - 1 + images.length) % images.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIndex, images.length, onClose, onChange]);

  if (activeIndex === null || !images[activeIndex]) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={altPrefix}
      className="fixed inset-0 z-50 flex flex-col bg-[#292925]/96 text-[#F5F2EC]"
    >
      <div className="flex items-center justify-between px-6 py-5 lg:px-10">
        <span className="text-xs tracking-[0.1em] text-[#F5F2EC]/75 tabular-nums">
          {String(activeIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label={t.projectDetail.closeLightbox}
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-[#F5F2EC]/25 text-[#F5F2EC] transition-colors hover:border-[#F5F2EC]"
        >
          <X className="h-5 w-5" strokeWidth={1.5} />
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center px-4 pb-10 sm:px-16">
        {images.length > 1 && (
          <button
            type="button"
            onClick={() => onChange((activeIndex - 1 + images.length) % images.length)}
            aria-label={t.projectDetail.prevImage}
            className="absolute left-4 z-10 inline-flex h-12 w-12 cursor-pointer items-center justify-center border border-[#F5F2EC]/25 bg-[#292925]/70 text-[#F5F2EC] transition-colors hover:border-[#F5F2EC] sm:left-8"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
          </button>
        )}

        <img
          src={resolveMediaUrl(images[activeIndex])}
          alt={`${altPrefix} — ${activeIndex + 1}`}
          referrerPolicy="no-referrer"
          className="max-h-[78vh] w-auto max-w-full object-contain"
        />

        {images.length > 1 && (
          <button
            type="button"
            onClick={() => onChange((activeIndex + 1) % images.length)}
            aria-label={t.projectDetail.nextImage}
            className="absolute right-4 z-10 inline-flex h-12 w-12 cursor-pointer items-center justify-center border border-[#F5F2EC]/25 bg-[#292925]/70 text-[#F5F2EC] transition-colors hover:border-[#F5F2EC] sm:right-8"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
          </button>
        )}
      </div>
    </div>
  );
}
