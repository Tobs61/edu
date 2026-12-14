import React, { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { SubjectNode } from '../data/syllabusData';
import { YearFilter } from '../utils/syllabusHelpers';

interface SubjectOverviewProps {
  subjects: SubjectNode[];
  yearFilter: YearFilter;
  onYearFilterChange: (yr: YearFilter) => void;
  onOpenModule: (subjectId: string, moduleId: string) => void;
}

export const SubjectOverview: React.FC<SubjectOverviewProps> = ({
  subjects,
  yearFilter,
  onYearFilterChange,
  onOpenModule,
}) => {
  const [expandedSubjects, setExpandedSubjects] = useState<Record<string, boolean>>({});

  const sortedSubjects = [...subjects].sort((a, b) => a.name.localeCompare(b.name));

  const toggleSubject = (subjectId: string) => {
    setExpandedSubjects((prev) => ({
      ...prev,
      [subjectId]: !prev[subjectId],
    }));
  };

  return (
    <div className="max-w-[840px] mx-auto w-full space-y-6">
      {/* Header & Year Filter */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-neutral-800/80">
        <div>
          <h1 className="text-2xl font-semibold text-neutral-100 tracking-tight">
            Subjects
          </h1>
          <p className="mt-1 text-sm text-neutral-400">
            Select a subject to expand its Year 11 and Year 12 modules.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#121212] border border-neutral-800 rounded-lg self-start sm:self-auto">
          {(['All', 'Year 11', 'Year 12'] as YearFilter[]).map((yr) => (
            <button
              key={yr}
              type="button"
              onClick={() => onYearFilterChange(yr)}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                yearFilter === yr
                  ? 'bg-neutral-100 text-neutral-950'
                  : 'text-neutral-400 hover:text-neutral-100'
              }`}
            >
              {yr === 'All' ? 'All Years' : yr}
            </button>
          ))}
        </div>
      </div>

      {/* Vertical Alphabetical Collapsible List */}
      <div className="flex flex-col gap-2.5">
        {sortedSubjects.map((subject) => {
          const isExpanded = Boolean(expandedSubjects[subject.id]);
          const filteredModules = subject.modules.filter(
            (mod) => yearFilter === 'All' || mod.year === yearFilter
          );
          const year11 = filteredModules.filter((m) => m.year === 'Year 11');
          const year12 = filteredModules.filter((m) => m.year === 'Year 12');

          return (
            <section
              key={subject.id}
              className="bg-[#121212] border border-neutral-800 rounded-xl overflow-hidden"
            >
              <button
                type="button"
                aria-expanded={isExpanded}
                onClick={() => toggleSubject(subject.id)}
                className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#161616] transition-colors cursor-pointer"
              >
                <h2 className="text-base sm:text-lg font-semibold text-neutral-100">
                  {subject.name}
                </h2>
                <ChevronDown
                  className={`w-4 h-4 text-neutral-400 shrink-0 transition-transform duration-200 ${
                    isExpanded ? 'rotate-180 text-neutral-100' : ''
                  }`}
                />
              </button>

              {isExpanded && (
                <div className="border-t border-neutral-800/80 divide-y divide-neutral-800/70">
                  {[
                    { label: 'Year 11 · Preliminary', items: year11 },
                    { label: 'Year 12 · HSC', items: year12 },
                  ]
                    .filter((grp) => grp.items.length > 0)
                    .map((grp) => (
                      <div key={grp.label} className="px-5 py-4">
                        <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-2">
                          {grp.label}
                        </div>
                        <div className="space-y-1">
                          {grp.items.map((mod) => (
                            <button
                              key={mod.id}
                              type="button"
                              onClick={() => onOpenModule(subject.id, mod.id)}
                              className="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-left hover:bg-neutral-900 transition-colors group cursor-pointer"
                            >
                              <span className="text-sm text-neutral-300 group-hover:text-white">
                                {mod.title}
                              </span>
                              <ArrowRight className="w-3.5 h-3.5 text-neutral-600 group-hover:text-neutral-200 shrink-0 transition-colors" />
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
};
