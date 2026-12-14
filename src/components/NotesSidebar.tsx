import React from 'react';
import { X } from 'lucide-react';
import { SubjectNotes } from '../data/notesTypes';
import { YearFilter } from '../utils/syllabusHelpers';

interface NotesSidebarProps {
  subjectNotes: SubjectNotes[];
  activeSubjectNotes: SubjectNotes;
  activeModuleId: string;
  yearFilter: YearFilter;
  onYearFilterChange: (yr: YearFilter) => void;
  onSelectSubject: (subjectId: string) => void;
  onSelectModule: (moduleId: string) => void;
  collapsed?: boolean;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const NotesSidebar: React.FC<NotesSidebarProps> = ({
  subjectNotes,
  activeSubjectNotes,
  activeModuleId,
  yearFilter,
  onYearFilterChange,
  onSelectSubject,
  onSelectModule,
  collapsed = false,
  mobileOpen = false,
  onCloseMobile,
}) => {
  const sortedSubjectNotes = [...subjectNotes].sort((a, b) =>
    a.subjectName.localeCompare(b.subjectName)
  );

  const filteredModules = activeSubjectNotes.modules.filter(
    (mod) => yearFilter === 'All' || mod.year === yearFilter
  );

  const year11Modules = filteredModules.filter((m) => m.year === 'Year 11');
  const year12Modules = filteredModules.filter((m) => m.year === 'Year 12');

  const sidebarBody = (
    <div className="flex flex-col h-full bg-[#0A0A0A] lg:bg-transparent">
      {/* Year Filter */}
      <div className="pb-4 border-b border-neutral-800/80">
        <div className="grid grid-cols-3 gap-1 p-1 bg-[#121212] border border-neutral-800 rounded-lg">
          {(['All', 'Year 11', 'Year 12'] as YearFilter[]).map((yr) => (
            <button
              key={yr}
              type="button"
              onClick={() => onYearFilterChange(yr)}
              className={`py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                yearFilter === yr
                  ? 'bg-neutral-100 text-neutral-950'
                  : 'text-neutral-400 hover:text-neutral-100'
              }`}
            >
              {yr}
            </button>
          ))}
        </div>
      </div>

      {/* Subject Selector */}
      <div className="py-4 border-b border-neutral-800/80">
        <div className="px-1 mb-2 text-[11px] font-mono uppercase tracking-wider text-neutral-500">
          Notes Library
        </div>
        <div className="space-y-0.5">
          {sortedSubjectNotes.map((subj) => {
            const isActive = subj.subjectId === activeSubjectNotes.subjectId;
            return (
              <button
                key={subj.subjectId}
                type="button"
                onClick={() => {
                  onSelectSubject(subj.subjectId);
                  if (onCloseMobile) onCloseMobile();
                }}
                className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#141414] text-neutral-100 border border-neutral-800'
                    : 'text-neutral-400 hover:text-neutral-100 hover:bg-[#121212] border border-transparent'
                }`}
              >
                <span className="text-[13px] font-medium truncate">{subj.subjectName}</span>
                <span className="text-[11px] font-mono text-neutral-500 tabular-nums shrink-0">
                  {subj.modules.length}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Module Tree */}
      <div className="flex-1 overflow-y-auto pt-4 space-y-5 pr-1">
        {filteredModules.length === 0 ? (
          <div className="px-2 py-4 text-xs text-neutral-500 leading-relaxed">
            No notes in {activeSubjectNotes.subjectName} for {yearFilter}.
          </div>
        ) : (
          [
            { label: 'Year 11 · Preliminary', items: year11Modules },
            { label: 'Year 12 · HSC', items: year12Modules },
          ]
            .filter((grp) => grp.items.length > 0)
            .map((grp) => (
              <div key={grp.label}>
                <div className="px-1 mb-1.5 text-[11px] font-mono uppercase tracking-wider text-neutral-500">
                  {grp.label}
                </div>
                <div className="space-y-1">
                  {grp.items.map((mod) => {
                    const isActive = mod.moduleId === activeModuleId;
                    return (
                      <button
                        key={mod.moduleId}
                        type="button"
                        onClick={() => {
                          onSelectModule(mod.moduleId);
                          if (onCloseMobile) onCloseMobile();
                        }}
                        className={`w-full text-left px-2.5 py-2 rounded-lg transition-colors cursor-pointer border ${
                          isActive
                            ? 'bg-[#141414] border-neutral-700 text-neutral-100'
                            : 'border-transparent text-neutral-400 hover:bg-[#121212] hover:text-neutral-200'
                        }`}
                      >
                        <div className="text-[13px] font-medium leading-snug">{mod.title}</div>
                        <div className="mt-0.5 text-[11px] font-mono text-neutral-500 tabular-nums">
                          {mod.code} · {mod.hours}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
        )}
      </div>
    </div>
  );

  return (
    <>
      {!collapsed && (
        <aside className="hidden lg:block w-[280px] shrink-0 sticky top-[72px] h-[calc(100vh-96px)] no-print">
          {sidebarBody}
        </aside>
      )}

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex no-print">
          <div
            className="fixed inset-0 bg-black/75"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 w-[300px] max-w-[85vw] h-full bg-[#0A0A0A] border-r border-neutral-800 p-4 flex flex-col">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-neutral-800">
              <span className="text-sm font-semibold text-neutral-100 font-display">
                Notes & Modules
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close navigation menu"
                className="p-1.5 text-neutral-400 hover:text-neutral-100 rounded-lg hover:bg-neutral-900 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 min-h-0 overflow-hidden">{sidebarBody}</div>
          </div>
        </div>
      )}
    </>
  );
};
