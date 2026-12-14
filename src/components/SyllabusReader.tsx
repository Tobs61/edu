import React, { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { DotPoint, SubjectNode, SubPoint, SyllabusModule } from '../data/syllabusData';
import { MathText } from './MathText';

interface SyllabusReaderProps {
  subject: SubjectNode;
  module: SyllabusModule;
  onSelectModule: (subjectId: string, moduleId: string) => void;
  onOpenOverview: () => void;
}

const renderSubPoint = (sub: SubPoint, idx: number) => {
  if (typeof sub === 'string') {
    return (
      <li key={idx} className="text-[13.5px] leading-[1.6] text-neutral-300 flex items-start gap-2.5">
        <span className="text-neutral-600 select-none shrink-0 mt-0.5">–</span>
        <span>
          <MathText text={sub} />
        </span>
      </li>
    );
  }

  return (
    <li key={idx} className="text-[13.5px] leading-[1.6] text-neutral-300">
      <div className="flex items-start gap-2.5">
        <span className="text-neutral-600 select-none shrink-0 mt-0.5">–</span>
        <span>
          <MathText text={sub.text} />
        </span>
      </div>
      {sub.subPoints && sub.subPoints.length > 0 && (
        <ul className="mt-1.5 pl-5 space-y-1.5">
          {sub.subPoints.map((nested, nIdx) => (
            <li
              key={nIdx}
              className="text-[13px] leading-[1.6] text-neutral-400 flex items-start gap-2"
            >
              <span className="text-neutral-600 select-none shrink-0 mt-0.5">◦</span>
              <span>
                <MathText text={nested} />
              </span>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
};

const renderDotPoint = (dp: DotPoint, dpIdx: number) => {
  if (typeof dp === 'string') {
    return (
      <li key={dpIdx} className="text-[14px] leading-[1.65] text-neutral-200 flex items-start gap-2.5">
        <span className="text-neutral-500 select-none shrink-0">•</span>
        <span>
          <MathText text={dp} />
        </span>
      </li>
    );
  }

  return (
    <li key={dpIdx} className="text-[14px] leading-[1.65] text-neutral-200">
      <div className="flex items-start gap-2.5">
        <span className="text-neutral-500 select-none shrink-0">•</span>
        <div className="min-w-0 flex-1">
          <div>
            <MathText text={dp.text} />
          </div>

          {dp.subHeading && (
            <div className="mt-2 text-[13px] font-medium text-neutral-300">
              <MathText text={dp.subHeading} />
            </div>
          )}

          {dp.subPoints && dp.subPoints.length > 0 && (
            <ul className="mt-2 space-y-1.5">
              {dp.subPoints.map((sp, spIdx) => renderSubPoint(sp, spIdx))}
            </ul>
          )}
        </div>
      </div>
    </li>
  );
};

export const SyllabusReader: React.FC<SyllabusReaderProps> = ({
  subject,
  module,
  onSelectModule,
  onOpenOverview,
}) => {
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [module.id]);

  const currentIdx = subject.modules.findIndex((m) => m.id === module.id);
  const prevModule = currentIdx > 0 ? subject.modules[currentIdx - 1] : null;
  const nextModule =
    currentIdx >= 0 && currentIdx < subject.modules.length - 1
      ? subject.modules[currentIdx + 1]
      : null;

  return (
    <div ref={topRef} className="flex-1 min-w-0">
      <div className="max-w-[840px] mx-auto w-full pb-16">
        {/* Breadcrumb Row */}
        <div className="flex items-center gap-2 text-xs text-neutral-400 pb-4 mb-6 border-b border-neutral-800/80 no-print">
          <button
            type="button"
            onClick={onOpenOverview}
            className="hover:text-neutral-100 transition-colors cursor-pointer truncate"
          >
            {subject.name}
          </button>
          <span className="text-neutral-600">/</span>
          <span className="text-neutral-300">{module.year}</span>
        </div>

        {/* Module Header */}
        <header className="pb-6 border-b border-neutral-800/80">
          <div className="text-xs font-mono text-neutral-500 tabular-nums">
            {module.code} · {module.year} · {module.hours}
          </div>
          <h1 className="mt-2 text-2xl sm:text-[28px] font-semibold text-neutral-100 tracking-tight leading-tight">
            {module.title}
          </h1>
          <p className="mt-3 text-sm sm:text-[15px] text-neutral-300 leading-relaxed max-w-[75ch]">
            <MathText text={module.summary} />
          </p>
        </header>

        {/* Quick Section Jump Links for Multi-Section Modules */}
        {module.syllabusSections.length > 1 && (
          <nav aria-label="Module sections" className="py-5 border-b border-neutral-800/80 no-print">
            <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-2.5">
              In this module
            </div>
            <div className="flex flex-wrap gap-2">
              {module.syllabusSections.map((sec, idx) => (
                <a
                  key={`${sec.heading}-${idx}`}
                  href={`#section-${idx}`}
                  className="px-3 py-1.5 text-xs text-neutral-300 bg-[#121212] border border-neutral-800 rounded-lg hover:border-neutral-600 hover:text-white transition-colors"
                >
                  <MathText text={sec.heading} />
                </a>
              ))}
            </div>
          </nav>
        )}

        {/* Key Formulas Section */}
        {module.formulas && module.formulas.length > 0 && (
          <section className="py-7 border-b border-neutral-800/80">
            <h2 className="text-sm font-mono uppercase tracking-wider text-neutral-400 mb-3.5">
              Key Formulas
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {module.formulas.map((formula, idx) => (
                <div
                  key={idx}
                  className="bg-[#121212] border border-neutral-800 rounded-lg px-4 py-3 text-[13.5px] text-neutral-100 overflow-x-auto"
                >
                  <MathText text={formula} />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Exact NESA Syllabus Dot Points */}
        <div className="divide-y divide-neutral-800/80">
          {module.syllabusSections.map((section, secIdx) => (
            <section
              key={`${section.heading}-${secIdx}`}
              id={`section-${secIdx}`}
              className="py-7 scroll-mt-20"
            >
              <h2 className="text-base sm:text-[18px] font-semibold text-neutral-100 leading-snug">
                <MathText text={section.heading} />
              </h2>

              {section.inquiryQuestion && (
                <div className="mt-3.5 bg-[#121212] border border-neutral-800 rounded-lg px-4 py-3 text-[13.5px] text-neutral-300 leading-relaxed">
                  <span className="font-medium text-neutral-100">Inquiry question: </span>
                  <MathText text={section.inquiryQuestion} />
                </div>
              )}

              {section.leadIn && (
                <p className="mt-3.5 text-[13.5px] text-neutral-400 leading-relaxed">
                  <MathText text={section.leadIn} />
                </p>
              )}

              <ul className="mt-4 space-y-2.5">
                {section.dotPoints.map((dp, dpIdx) => renderDotPoint(dp, dpIdx))}
              </ul>
            </section>
          ))}
        </div>

        {/* Previous / Next Module Footer Navigation */}
        {(prevModule || nextModule) && (
          <footer className="mt-4 pt-6 border-t border-neutral-800/80 grid grid-cols-1 sm:grid-cols-2 gap-3 no-print">
            {prevModule ? (
              <button
                type="button"
                onClick={() => onSelectModule(subject.id, prevModule.id)}
                className="flex items-center justify-between gap-3 p-4 bg-[#121212] border border-neutral-800 rounded-xl hover:border-neutral-600 transition-colors text-left cursor-pointer group"
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-mono text-neutral-500 flex items-center gap-1.5">
                    <ArrowLeft className="w-3 h-3" />
                    <span>Previous · {prevModule.year}</span>
                  </div>
                  <div className="mt-1 text-sm font-medium text-neutral-200 group-hover:text-white truncate">
                    {prevModule.title}
                  </div>
                </div>
              </button>
            ) : (
              <div />
            )}

            {nextModule && (
              <button
                type="button"
                onClick={() => onSelectModule(subject.id, nextModule.id)}
                className="flex items-center justify-end gap-3 p-4 bg-[#121212] border border-neutral-800 rounded-xl hover:border-neutral-600 transition-colors text-right cursor-pointer group"
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-mono text-neutral-500 flex items-center justify-end gap-1.5">
                    <span>Next · {nextModule.year}</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                  <div className="mt-1 text-sm font-medium text-neutral-200 group-hover:text-white truncate">
                    {nextModule.title}
                  </div>
                </div>
              </button>
            )}
          </footer>
        )}
      </div>
    </div>
  );
};
