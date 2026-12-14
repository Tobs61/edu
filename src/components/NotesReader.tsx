import React, { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { ModuleNotes, SubjectNotes } from '../data/notesTypes';
import { MathText } from './MathText';
import {
  ActiveRecallList,
  AuthoritiesGrid,
  FlowDiagram,
  NoteWidget,
  TimelineView,
} from './NotesVisuals';

interface NotesReaderProps {
  subjectNotes: SubjectNotes;
  moduleNotes: ModuleNotes;
  onSelectModule: (moduleId: string) => void;
  onOpenSyllabusModule: (subjectId: string, moduleId: string) => void;
}

export const NotesReader: React.FC<NotesReaderProps> = ({
  subjectNotes,
  moduleNotes,
  onSelectModule,
  onOpenSyllabusModule,
}) => {
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [moduleNotes.moduleId]);

  const currentIdx = subjectNotes.modules.findIndex(
    (m) => m.moduleId === moduleNotes.moduleId
  );
  const prevModule = currentIdx > 0 ? subjectNotes.modules[currentIdx - 1] : null;
  const nextModule =
    currentIdx >= 0 && currentIdx < subjectNotes.modules.length - 1
      ? subjectNotes.modules[currentIdx + 1]
      : null;

  return (
    <div ref={topRef} className="flex-1 min-w-0">
      <div className="max-w-[840px] mx-auto w-full pb-16">

        {/* Module Header */}
        <header className="pb-6 border-b border-neutral-800/80">
          <div className="flex items-start justify-between gap-4">
            <h1 className="text-2xl sm:text-[28px] font-semibold text-neutral-100 tracking-tight leading-tight">
              {moduleNotes.title}
            </h1>
            <button
              type="button"
              onClick={() => onOpenSyllabusModule(subjectNotes.subjectId, moduleNotes.moduleId)}
              aria-label="Open syllabus dot points"
              title="Open syllabus dot points"
              className="p-2 text-neutral-300 bg-[#121212] border border-neutral-800 rounded-lg hover:bg-neutral-800 hover:text-white transition-colors shrink-0 cursor-pointer no-print"
            >
              <BookOpen className="w-4 h-4" />
            </button>
          </div>
          <p className="mt-3 text-sm sm:text-[15px] text-neutral-300 leading-relaxed max-w-[75ch]">
            <MathText text={moduleNotes.overview} />
          </p>
        </header>

        {/* Quick Section Jump Links */}
        {moduleNotes.sections.length > 1 && (
          <nav aria-label="Module note sections" className="py-5 border-b border-neutral-800/80 no-print">
            <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-2.5">
              In these notes
            </div>
            <div className="flex flex-wrap gap-2">
              {moduleNotes.sections.map((sec) => (
                <a
                  key={sec.id}
                  href={`#note-${sec.id}`}
                  className="px-3 py-1.5 text-xs text-neutral-300 bg-[#121212] border border-neutral-800 rounded-lg hover:border-neutral-600 hover:text-white transition-colors"
                >
                  {sec.title}
                </a>
              ))}
            </div>
          </nav>
        )}

        {/* Exam Focus */}
        {moduleNotes.examFocus.length > 0 && (
          <section className="py-6 border-b border-neutral-800/80">
            <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 mb-3">
              Exam Focus
            </div>
            <ul className="bg-[#121212] border border-neutral-800 rounded-xl px-5 py-4 space-y-2">
              {moduleNotes.examFocus.map((item, idx) => (
                <li
                  key={idx}
                  className="text-[13.5px] leading-[1.6] text-neutral-300 flex items-start gap-2.5"
                >
                  <span className="text-neutral-500 select-none shrink-0">•</span>
                  <span>
                    <MathText text={item} />
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Note Sections */}
        <div className="divide-y divide-neutral-800/80">
          {moduleNotes.sections.map((section) => (
            <section
              key={section.id}
              id={`note-${section.id}`}
              className="py-8 scroll-mt-20 space-y-5"
            >
              <div>
                <div className="text-[11px] font-mono text-neutral-500 tabular-nums">
                  {section.syllabusTag}
                </div>
                <h2 className="mt-1 text-lg sm:text-[20px] font-semibold text-neutral-100 leading-snug">
                  {section.title}
                </h2>
                <p className="mt-2.5 text-[14px] text-neutral-300 leading-relaxed max-w-[75ch]">
                  <MathText text={section.summary} />
                </p>
              </div>

              {/* Structured Points */}
              <div className="space-y-5">
                {section.points.map((pt, pIdx) => (
                  <div key={pIdx} className="space-y-2">
                    <h3 className="text-[15px] font-semibold text-neutral-100">
                      {pt.heading}
                    </h3>
                    <p className="text-[14px] leading-[1.65] text-neutral-300 max-w-[75ch]">
                      <MathText text={pt.explanation} />
                    </p>
                    {pt.bullets && pt.bullets.length > 0 && (
                      <ul className="pt-0.5 space-y-2">
                        {pt.bullets.map((bullet, bIdx) => (
                          <li
                            key={bIdx}
                            className="text-[13.5px] leading-[1.65] text-neutral-200 flex items-start gap-2.5"
                          >
                            <span className="text-neutral-500 select-none shrink-0">•</span>
                            <span>
                              <MathText text={bullet} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {pt.example && (
                      <div className="mt-2 bg-[#121212] border border-neutral-800 rounded-lg px-4 py-3 text-[13px] text-neutral-300 leading-relaxed">
                        <span className="font-medium text-neutral-100">Example: </span>
                        <MathText text={pt.example} />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Formulas */}
              {section.formulas && section.formulas.length > 0 && (
                <div className="pt-1">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-2.5">
                    Key Formulas & Ratios
                  </div>
                  <div className="grid grid-cols-1 gap-2.5">
                    {section.formulas.map((formula, fIdx) => (
                      <div
                        key={fIdx}
                        className="bg-[#121212] border border-neutral-800 rounded-lg px-4 py-3 text-[13.5px] text-neutral-100 overflow-x-auto"
                      >
                        <MathText text={formula} />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Comparison / Reference Table */}
              {section.table && (
                <div className="pt-1">
                  {section.table.caption && (
                    <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-2.5">
                      {section.table.caption}
                    </div>
                  )}
                  <div className="overflow-x-auto border border-neutral-800 rounded-xl bg-[#121212]">
                    <table className="w-full text-left border-collapse text-[13px]">
                      <thead>
                        <tr className="border-b border-neutral-800">
                          {section.table.headers.map((h, hIdx) => (
                            <th
                              key={hIdx}
                              className="px-4 py-2.5 font-medium text-neutral-200 whitespace-nowrap"
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-800/80">
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-2.5 leading-relaxed align-top ${
                                  cIdx === 0
                                    ? 'font-medium text-neutral-100 whitespace-nowrap'
                                    : 'text-neutral-300'
                                }`}
                              >
                                <MathText text={cell} />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Process Flow Diagram */}
              {section.flow && (
                <FlowDiagram caption={section.flow.caption} steps={section.flow.steps} />
              )}

              {/* Chronological Timeline */}
              {section.timeline && (
                <TimelineView
                  caption={section.timeline.caption}
                  events={section.timeline.events}
                />
              )}

              {/* Interactive Sandbox / Visualiser */}
              {section.widget && <NoteWidget type={section.widget} />}

              {/* Key Legislation / Cases / Case Studies */}
              {section.authorities && section.authorities.items.length > 0 && (
                <AuthoritiesGrid
                  caption={section.authorities.caption}
                  items={section.authorities.items}
                />
              )}

              {/* Key Terms */}
              {section.keyTerms && section.keyTerms.length > 0 && (
                <div className="pt-1">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-2.5">
                    Key Terms
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {section.keyTerms.map((kt, kIdx) => (
                      <div
                        key={kIdx}
                        className="bg-[#121212] border border-neutral-800 rounded-lg px-4 py-3"
                      >
                        <div className="text-[13px] font-semibold text-neutral-100">
                          {kt.term}
                        </div>
                        <div className="mt-1 text-[12.5px] leading-relaxed text-neutral-400">
                          <MathText text={kt.definition} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Active Recall Checkpoints */}
              {section.recall && section.recall.length > 0 && (
                <ActiveRecallList items={section.recall} />
              )}
            </section>
          ))}
        </div>

        {/* Previous / Next Module Footer */}
        {(prevModule || nextModule) && (
          <footer className="mt-4 pt-6 border-t border-neutral-800/80 grid grid-cols-1 sm:grid-cols-2 gap-3 no-print">
            {prevModule ? (
              <button
                type="button"
                onClick={() => onSelectModule(prevModule.moduleId)}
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
                onClick={() => onSelectModule(nextModule.moduleId)}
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
