import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Search, X } from 'lucide-react';
import { ModuleNotes, NoteSection, SubjectNotes } from '../data/notesTypes';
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

interface SearchHit {
  moduleId: string;
  moduleCode: string;
  moduleTitle: string;
  sectionId: string;
  sectionTitle: string;
  snippet: string;
}

const sectionMatchesQuery = (sec: NoteSection, q: string): string | null => {
  if (sec.title.toLowerCase().includes(q) || sec.summary.toLowerCase().includes(q)) {
    return sec.summary;
  }
  for (const pt of sec.points) {
    if (pt.heading.toLowerCase().includes(q) || pt.explanation.toLowerCase().includes(q)) {
      return `${pt.heading} — ${pt.explanation}`;
    }
    if (pt.bullets) {
      const hit = pt.bullets.find((b) => b.toLowerCase().includes(q));
      if (hit) return hit;
    }
    if (pt.example && pt.example.toLowerCase().includes(q)) {
      return pt.example;
    }
  }
  if (sec.flow) {
    const flowHit = sec.flow.steps.find(
      (s) => s.title.toLowerCase().includes(q) || s.detail.toLowerCase().includes(q)
    );
    if (flowHit) return `${flowHit.title}: ${flowHit.detail}`;
  }
  if (sec.timeline) {
    const timeHit = sec.timeline.events.find(
      (ev) =>
        ev.title.toLowerCase().includes(q) ||
        ev.detail.toLowerCase().includes(q) ||
        ev.date.toLowerCase().includes(q)
    );
    if (timeHit) return `${timeHit.date} — ${timeHit.title}: ${timeHit.detail}`;
  }
  if (sec.authorities) {
    const authHit = sec.authorities.items.find(
      (a) => a.name.toLowerCase().includes(q) || a.summary.toLowerCase().includes(q)
    );
    if (authHit) return `${authHit.name}: ${authHit.summary}`;
  }
  if (sec.keyTerms) {
    const termHit = sec.keyTerms.find(
      (kt) => kt.term.toLowerCase().includes(q) || kt.definition.toLowerCase().includes(q)
    );
    if (termHit) return `${termHit.term}: ${termHit.definition}`;
  }
  if (sec.recall) {
    const recHit = sec.recall.find(
      (r) => r.question.toLowerCase().includes(q) || r.answer.toLowerCase().includes(q)
    );
    if (recHit) return `${recHit.question} — ${recHit.answer}`;
  }
  return null;
};

export const NotesReader: React.FC<NotesReaderProps> = ({
  subjectNotes,
  moduleNotes,
  onSelectModule,
  onOpenSyllabusModule,
}) => {
  const topRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState('');
  const [pendingSectionId, setPendingSectionId] = useState<string | null>(null);

  useEffect(() => {
    if (pendingSectionId) {
      const target = document.getElementById(`note-${pendingSectionId}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setPendingSectionId(null);
        return;
      }
    }
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [moduleNotes.moduleId, pendingSectionId]);

  const currentIdx = subjectNotes.modules.findIndex(
    (m) => m.moduleId === moduleNotes.moduleId
  );
  const prevModule = currentIdx > 0 ? subjectNotes.modules[currentIdx - 1] : null;
  const nextModule =
    currentIdx >= 0 && currentIdx < subjectNotes.modules.length - 1
      ? subjectNotes.modules[currentIdx + 1]
      : null;

  const searchHits = useMemo<SearchHit[]>(() => {
    const trimmed = query.trim().toLowerCase();
    if (trimmed.length < 2) return [];
    const results: SearchHit[] = [];
    for (const mod of subjectNotes.modules) {
      for (const sec of mod.sections) {
        const snippet = sectionMatchesQuery(sec, trimmed);
        if (snippet) {
          results.push({
            moduleId: mod.moduleId,
            moduleCode: mod.code,
            moduleTitle: mod.title,
            sectionId: sec.id,
            sectionTitle: sec.title,
            snippet,
          });
        }
      }
    }
    return results.slice(0, 14);
  }, [query, subjectNotes.modules]);

  const handleJumpToHit = (hit: SearchHit) => {
    setQuery('');
    if (hit.moduleId === moduleNotes.moduleId) {
      const target = document.getElementById(`note-${hit.sectionId}`);
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      setPendingSectionId(hit.sectionId);
      onSelectModule(hit.moduleId);
    }
  };

  return (
    <div ref={topRef} className="flex-1 min-w-0">
      <div className="max-w-[840px] mx-auto w-full pb-16">
        {/* Search across all Business Studies notes */}
        <div className="relative mb-6 no-print">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search all ${subjectNotes.subjectName} notes...`}
              aria-label={`Search ${subjectNotes.subjectName} notes`}
              className="w-full pl-10 pr-9 py-2.5 text-sm bg-[#121212] border border-neutral-800 rounded-xl text-neutral-100 placeholder:text-neutral-500 focus:outline-none focus:border-neutral-600 transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 p-1 text-neutral-400 hover:text-neutral-100 rounded-md cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {query.trim().length >= 2 && (
            <div className="mt-2 bg-[#121212] border border-neutral-800 rounded-xl divide-y divide-neutral-800/80 overflow-hidden">
              {searchHits.length === 0 ? (
                <div className="px-4 py-3 text-xs text-neutral-400">
                  No matching topics found for “{query.trim()}”.
                </div>
              ) : (
                searchHits.map((hit) => (
                  <button
                    key={`${hit.moduleId}-${hit.sectionId}`}
                    type="button"
                    onClick={() => handleJumpToHit(hit)}
                    className="w-full text-left px-4 py-3 hover:bg-[#181818] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-medium text-neutral-100">
                        {hit.sectionTitle}
                      </span>
                      <span className="text-[11px] font-mono text-neutral-500 whitespace-nowrap shrink-0 tabular-nums">
                        {hit.moduleCode} · {hit.moduleTitle}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-neutral-400 line-clamp-2">
                      <MathText text={hit.snippet} />
                    </p>
                  </button>
                ))
              )}
            </div>
          )}
        </div>

        {/* Breadcrumb Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-400 pb-4 mb-6 border-b border-neutral-800/80 no-print">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-neutral-500">Notes</span>
            <span className="text-neutral-600">/</span>
            <span className="text-neutral-300 truncate">{subjectNotes.subjectName}</span>
            <span className="text-neutral-600">/</span>
            <span className="text-neutral-300">{moduleNotes.year}</span>
          </div>
          <button
            type="button"
            onClick={() => onOpenSyllabusModule(subjectNotes.subjectId, moduleNotes.moduleId)}
            className="inline-flex items-center gap-1.5 text-xs text-neutral-400 hover:text-neutral-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Open syllabus dot points</span>
          </button>
        </div>

        {/* Module Header */}
        <header className="pb-6 border-b border-neutral-800/80">
          <div className="text-xs font-mono text-neutral-500 tabular-nums">
            {moduleNotes.code} · {moduleNotes.year} · {moduleNotes.hours}
          </div>
          <h1 className="mt-2 text-2xl sm:text-[28px] font-semibold text-neutral-100 tracking-tight leading-tight">
            {moduleNotes.title}
          </h1>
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
