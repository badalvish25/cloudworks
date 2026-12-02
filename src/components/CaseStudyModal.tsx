import { useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import type { CaseStudy } from '../data/profile';
import { ResilientImage } from './ResilientImage';

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
  onInquire: (category: string) => void;
}

export function CaseStudyModal({ study, onClose, onInquire }: CaseStudyModalProps) {
  useEffect(() => {
    if (!study) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [study, onClose]);

  if (!study) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 sm:p-6 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-zinc-200 bg-white/95 px-6 py-4 backdrop-blur-xs">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500">
            <span className="text-zinc-900">{study.client}</span>
            <span aria-hidden="true">·</span>
            <span>{study.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{study.year}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study details"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors duration-150 hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          <div className="space-y-3">
            <p className="font-mono text-sm font-medium text-[#1E40AF] tabular-nums">
              {study.headlineMetric}
            </p>
            <h2
              id="case-study-modal-title"
              className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950"
            >
              {study.title}
            </h2>
            <p className="text-sm text-zinc-500">{study.channel}</p>
          </div>

          <ResilientImage
            src={study.image}
            alt={study.imageAlt}
            fallbackTitle={study.client}
            containerClassName="aspect-[4/3] w-full rounded-xl border border-zinc-200"
            className="h-full w-full object-cover"
          />

          <div className="grid gap-6 sm:grid-cols-3 border-t border-zinc-200 pt-6">
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-zinc-950">Challenge</h3>
              <p className="text-sm leading-relaxed text-zinc-600">{study.challenge}</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-zinc-950">Approach</h3>
              <p className="text-sm leading-relaxed text-zinc-600">{study.approach}</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-zinc-950">Outcome</h3>
              <p className="text-sm leading-relaxed text-zinc-600">{study.outcome}</p>
            </div>
          </div>

          <div className="border-t border-zinc-200 pt-6 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-zinc-950">Key Deliverables</h3>
              <ul className="space-y-1.5 text-sm text-zinc-600">
                {study.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onInquire(study.category)}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1E40AF] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] whitespace-nowrap shrink-0"
            >
              <span>Plan a Similar Campaign</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
