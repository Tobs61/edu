import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Download, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { NotesReader } from './components/NotesReader';
import { NotesSidebar } from './components/NotesSidebar';
import { SubjectOverview } from './components/SubjectOverview';
import { SyllabusReader } from './components/SyllabusReader';
import { SyllabusSidebar } from './components/SyllabusSidebar';
import { BUSINESS_STUDIES_NOTES } from './data/notes/businessStudies';
import { ENGLISH_STANDARD_NOTES } from './data/notes/englishStandard';
import { ENTERPRISE_COMPUTING_NOTES } from './data/notes/enterpriseComputing';
import { LEGAL_STUDIES_NOTES } from './data/notes/legalStudies';
import { MATH_ADVANCED_NOTES } from './data/notes/mathAdvanced';
import { PHYSICS_NOTES } from './data/notes/physics';
import { SubjectNotes } from './data/notesTypes';
import { DotPoint, SUBJECTS, SubPoint } from './data/syllabusData';
import { YearFilter } from './utils/syllabusHelpers';

const SUBJECT_NOTES: SubjectNotes[] = [
  BUSINESS_STUDIES_NOTES,
  ENGLISH_STANDARD_NOTES,
  ENTERPRISE_COMPUTING_NOTES,
  LEGAL_STUDIES_NOTES,
  MATH_ADVANCED_NOTES,
  PHYSICS_NOTES,
];

const formatSubPointLines = (sub: SubPoint, lines: string[]) => {
  if (typeof sub === 'string') {
    lines.push(`    - ${sub}`);
    return;
  }
  lines.push(`    - ${sub.text}`);
  if (sub.subPoints) {
    for (const nested of sub.subPoints) {
      lines.push(`      - ${nested}`);
    }
  }
};

const formatDotPointLines = (dp: DotPoint, lines: string[]) => {
  if (typeof dp === 'string') {
    lines.push(`  - ${dp}`);
    return;
  }
  lines.push(`  - ${dp.text}`);
  if (dp.subHeading) {
    lines.push(`    - *${dp.subHeading}*`);
  }
  if (dp.subPoints) {
    for (const sp of dp.subPoints) {
      formatSubPointLines(sp, lines);
    }
  }
};

type ViewMode = 'syllabus' | 'notes' | 'overview';

const DEFAULT_SIDEBAR_WIDTH = 280;
const MIN_SIDEBAR_WIDTH = 200;
const MAX_SIDEBAR_WIDTH = 460;
const SIDEBAR_WIDTH_STORAGE_KEY = 'edu-sidebar-width';

const clampSidebarWidth = (w: number) =>
  Math.min(MAX_SIDEBAR_WIDTH, Math.max(MIN_SIDEBAR_WIDTH, w));

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('syllabus');
  const [yearFilter, setYearFilter] = useState<YearFilter>('All');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [sidebarWidth, setSidebarWidth] = useState<number>(() => {
    try {
      const saved = window.localStorage.getItem(SIDEBAR_WIDTH_STORAGE_KEY);
      if (saved) {
        const parsed = Number(saved);
        if (Number.isFinite(parsed)) return clampSidebarWidth(parsed);
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_SIDEBAR_WIDTH;
  });
  const [isResizingSidebar, setIsResizingSidebar] = useState(false);
  const dragStateRef = useRef<{ startX: number; startWidth: number } | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(SIDEBAR_WIDTH_STORAGE_KEY, String(sidebarWidth));
    } catch {
      // Ignore storage errors
    }
  }, [sidebarWidth]);

  useEffect(() => {
    if (!isResizingSidebar) return;

    const handlePointerMove = (e: PointerEvent) => {
      const drag = dragStateRef.current;
      if (!drag) return;
      setSidebarWidth(clampSidebarWidth(drag.startWidth + (e.clientX - drag.startX)));
    };

    const stopResizing = () => {
      dragStateRef.current = null;
      setIsResizingSidebar(false);
    };

    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', stopResizing);
    window.addEventListener('pointercancel', stopResizing);

    return () => {
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', stopResizing);
      window.removeEventListener('pointercancel', stopResizing);
    };
  }, [isResizingSidebar]);

  const handleStartSidebarResize = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    dragStateRef.current = { startX: e.clientX, startWidth: sidebarWidth };
    setIsResizingSidebar(true);
  };

  const handleDividerKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSidebarWidth((w) => clampSidebarWidth(w - 16));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSidebarWidth((w) => clampSidebarWidth(w + 16));
    }
  };

  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('business-studies');
  const [selectedModuleId, setSelectedModuleId] = useState<string>('bs-nature');
  const [selectedNotesSubjectId, setSelectedNotesSubjectId] = useState<string>('business-studies');
  const [selectedNotesModuleId, setSelectedNotesModuleId] = useState<string>('bs-nature');
  const [exportConfirmed, setExportConfirmed] = useState(false);

  const activeSubject = useMemo(
    () => SUBJECTS.find((s) => s.id === selectedSubjectId) ?? SUBJECTS[0],
    [selectedSubjectId]
  );

  const activeModule = useMemo(() => {
    return (
      activeSubject.modules.find((m) => m.id === selectedModuleId) ?? activeSubject.modules[0]
    );
  }, [activeSubject, selectedModuleId]);

  const activeSubjectNotes = useMemo(
    () => SUBJECT_NOTES.find((s) => s.subjectId === selectedNotesSubjectId) ?? SUBJECT_NOTES[0],
    [selectedNotesSubjectId]
  );

  const activeModuleNotes = useMemo(() => {
    return (
      activeSubjectNotes.modules.find((m) => m.moduleId === selectedNotesModuleId) ??
      activeSubjectNotes.modules[0]
    );
  }, [activeSubjectNotes, selectedNotesModuleId]);

  const handleSelectSubject = (subjectId: string) => {
    const subj = SUBJECTS.find((s) => s.id === subjectId);
    if (!subj) return;
    setSelectedSubjectId(subjectId);
    const matchingYearModule =
      yearFilter === 'All'
        ? subj.modules[0]
        : subj.modules.find((m) => m.year === yearFilter) ?? subj.modules[0];
    if (matchingYearModule) {
      setSelectedModuleId(matchingYearModule.id);
    }
    setViewMode('syllabus');
  };

  const handleSelectModule = (subjectId: string, moduleId: string) => {
    setSelectedSubjectId(subjectId);
    setSelectedModuleId(moduleId);
    setViewMode('syllabus');
  };

  const handleSelectNotesSubject = (subjectId: string) => {
    const subj = SUBJECT_NOTES.find((s) => s.subjectId === subjectId);
    if (!subj) return;
    setSelectedNotesSubjectId(subjectId);
    const matchingYearModule =
      yearFilter === 'All'
        ? subj.modules[0]
        : subj.modules.find((m) => m.year === yearFilter) ?? subj.modules[0];
    if (matchingYearModule) {
      setSelectedNotesModuleId(matchingYearModule.moduleId);
    }
    setViewMode('notes');
  };

  const handleSelectNotesModule = (moduleId: string) => {
    setSelectedNotesModuleId(moduleId);
    setViewMode('notes');
  };

  const handleExportOutline = () => {
    const lines: string[] = [];
    let filename = 'edu-syllabus.md';

    if (viewMode === 'notes') {
      filename = `edu-${activeSubjectNotes.subjectId}-notes.md`;
      lines.push(`# ${activeSubjectNotes.subjectName} — Complete Stage 6 Notes`, '');
      lines.push(activeSubjectNotes.overview, '');
      for (const mod of activeSubjectNotes.modules) {
        lines.push(`## ${mod.title} (${mod.code} · ${mod.year} · ${mod.hours})`);
        lines.push(mod.overview, '');
        if (mod.examFocus.length > 0) {
          lines.push('### Exam Focus');
          for (const ef of mod.examFocus) {
            lines.push(`- ${ef}`);
          }
          lines.push('');
        }
        for (const sec of mod.sections) {
          lines.push(`### ${sec.title} (${sec.syllabusTag})`);
          lines.push(sec.summary, '');
          for (const pt of sec.points) {
            lines.push(`#### ${pt.heading}`);
            lines.push(pt.explanation);
            if (pt.bullets) {
              for (const b of pt.bullets) {
                lines.push(`- ${b}`);
              }
            }
            if (pt.example) {
              lines.push(`- **Example:** ${pt.example}`);
            }
            lines.push('');
          }
          if (sec.formulas && sec.formulas.length > 0) {
            lines.push('**Key Formulas & Ratios**');
            for (const f of sec.formulas) {
              lines.push(`- ${f}`);
            }
            lines.push('');
          }
          if (sec.flow) {
            lines.push(`**${sec.flow.caption ?? 'Process Flow'}**`);
            lines.push(sec.flow.steps.map((s) => `${s.title} (${s.detail})`).join(' → '), '');
          }
          if (sec.timeline) {
            lines.push(`**${sec.timeline.caption ?? 'Timeline'}**`);
            for (const ev of sec.timeline.events) {
              lines.push(`- **${ev.date} — ${ev.title}:** ${ev.detail}`);
            }
            lines.push('');
          }
          if (sec.authorities && sec.authorities.items.length > 0) {
            lines.push(`**${sec.authorities.caption ?? 'Key Authorities'}**`);
            for (const a of sec.authorities.items) {
              lines.push(`- **${a.name}** (${a.kind}): ${a.summary}`);
            }
            lines.push('');
          }
          if (sec.keyTerms && sec.keyTerms.length > 0) {
            lines.push('**Key Terms**');
            for (const kt of sec.keyTerms) {
              lines.push(`- **${kt.term}:** ${kt.definition}`);
            }
            lines.push('');
          }
          if (sec.recall && sec.recall.length > 0) {
            lines.push('**Quick Check**');
            for (const r of sec.recall) {
              lines.push(`- Q: ${r.question}`);
              lines.push(`  - A: ${r.answer}`);
            }
            lines.push('');
          }
        }
      }
    } else {
      lines.push('# edu — Stage 6 Syllabus Outline', '');
      for (const subj of SUBJECTS) {
        lines.push(`## ${subj.name}`);
        lines.push('');
        for (const mod of subj.modules) {
          lines.push(`### ${mod.title} (${mod.code} · ${mod.year} · ${mod.hours})`);
          lines.push(mod.summary);
          for (const sec of mod.syllabusSections) {
            lines.push(`- **${sec.heading}**`);
            if (sec.inquiryQuestion) {
              lines.push(`  - *Inquiry question:* ${sec.inquiryQuestion}`);
            }
            if (sec.leadIn) {
              lines.push(`  - ${sec.leadIn}`);
            }
            for (const dp of sec.dotPoints) {
              formatDotPointLines(dp, lines);
            }
          }
          lines.push('');
        }
      }
    }

    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setExportConfirmed(true);
    setTimeout(() => setExportConfirmed(false), 1800);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#EDEDED] flex flex-col">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-[#0A0A0A]/95 backdrop-blur-sm border-b border-neutral-800 px-4 sm:px-6 py-3 no-print">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark + Persistent Sidebar Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            {(viewMode === 'syllabus' || viewMode === 'notes') && (
              <>
                <button
                  type="button"
                  onClick={() => setSidebarCollapsed((c) => !c)}
                  aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                  title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                  className="hidden lg:inline-flex items-center justify-center p-1.5 text-neutral-300 hover:text-white bg-[#121212] border border-neutral-800 rounded-lg hover:bg-neutral-900 hover:border-neutral-600 transition-colors cursor-pointer"
                >
                  {sidebarCollapsed ? (
                    <PanelLeftOpen className="w-4 h-4" />
                  ) : (
                    <PanelLeftClose className="w-4 h-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((o) => !o)}
                  aria-label={mobileMenuOpen ? 'Close sidebar' : 'Open sidebar'}
                  title={mobileMenuOpen ? 'Close sidebar' : 'Open sidebar'}
                  className="lg:hidden inline-flex items-center justify-center p-1.5 text-neutral-300 hover:text-white bg-[#121212] border border-neutral-800 rounded-lg hover:bg-neutral-900 hover:border-neutral-600 transition-colors cursor-pointer"
                >
                  {mobileMenuOpen ? (
                    <PanelLeftClose className="w-4 h-4" />
                  ) : (
                    <PanelLeftOpen className="w-4 h-4" />
                  )}
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => setViewMode('syllabus')}
              className="text-base font-bold tracking-tight text-neutral-100 whitespace-nowrap shrink-0 cursor-pointer font-display"
            >
              edu
            </button>
          </div>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav className="flex items-center gap-6 text-sm font-medium">
            <button
              type="button"
              onClick={() => setViewMode('syllabus')}
              className={`whitespace-nowrap shrink-0 pb-0.5 border-b transition-colors cursor-pointer ${
                viewMode === 'syllabus'
                  ? 'text-neutral-100 border-neutral-100'
                  : 'text-neutral-400 border-transparent hover:text-neutral-100'
              }`}
            >
              Syllabus
            </button>
            <button
              type="button"
              onClick={() => setViewMode('notes')}
              className={`whitespace-nowrap shrink-0 pb-0.5 border-b transition-colors cursor-pointer ${
                viewMode === 'notes'
                  ? 'text-neutral-100 border-neutral-100'
                  : 'text-neutral-400 border-transparent hover:text-neutral-100'
              }`}
            >
              Notes
            </button>
            <button
              type="button"
              onClick={() => setViewMode('overview')}
              className={`whitespace-nowrap shrink-0 pb-0.5 border-b transition-colors cursor-pointer ${
                viewMode === 'overview'
                  ? 'text-neutral-100 border-neutral-100'
                  : 'text-neutral-400 border-transparent hover:text-neutral-100'
              }`}
            >
              Overview
            </button>
          </nav>

          {/* Zone 3: Icon-Only Download Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={handleExportOutline}
              aria-label={viewMode === 'notes' ? 'Export study notes' : 'Export syllabus outline'}
              title={viewMode === 'notes' ? 'Export study notes' : 'Export syllabus outline'}
              className="p-2 text-neutral-200 bg-[#121212] border border-neutral-800 rounded-lg hover:bg-neutral-800 hover:text-white transition-colors cursor-pointer"
            >
              {exportConfirmed ? <Check className="w-4 h-4" /> : <Download className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 pt-6 pb-10 flex flex-col">
        {viewMode === 'syllabus' ? (
          <div className="flex items-start flex-1">
            <SyllabusSidebar
              subjects={SUBJECTS}
              activeSubject={activeSubject}
              activeModuleId={activeModule.id}
              yearFilter={yearFilter}
              onYearFilterChange={setYearFilter}
              onSelectSubject={handleSelectSubject}
              onSelectModule={handleSelectModule}
              collapsed={sidebarCollapsed}
              width={sidebarWidth}
              mobileOpen={mobileMenuOpen}
              onCloseMobile={() => setMobileMenuOpen(false)}
            />

            {!sidebarCollapsed && (
              <div
                role="separator"
                aria-orientation="vertical"
                aria-label="Resize sidebar"
                aria-valuemin={MIN_SIDEBAR_WIDTH}
                aria-valuemax={MAX_SIDEBAR_WIDTH}
                aria-valuenow={sidebarWidth}
                tabIndex={0}
                onPointerDown={handleStartSidebarResize}
                onDoubleClick={() => setSidebarWidth(DEFAULT_SIDEBAR_WIDTH)}
                onKeyDown={handleDividerKeyDown}
                title="Drag to resize sidebar (double-click to reset)"
                className="hidden lg:flex items-center justify-center sticky top-[72px] h-[calc(100vh-96px)] w-8 xl:w-10 shrink-0 cursor-col-resize select-none touch-none group no-print focus:outline-none"
              >
                <div
                  className={`relative h-full transition-colors ${
                    isResizingSidebar
                      ? 'w-[2px] bg-neutral-400'
                      : 'w-px bg-neutral-800 group-hover:w-[2px] group-hover:bg-neutral-500 group-focus-visible:w-[2px] group-focus-visible:bg-neutral-400'
                  }`}
                />
              </div>
            )}

            <SyllabusReader
              subject={activeSubject}
              module={activeModule}
              onSelectModule={handleSelectModule}
              onOpenOverview={() => setViewMode('overview')}
            />
          </div>
        ) : viewMode === 'notes' ? (
          <div className="flex items-start flex-1">
            <NotesSidebar
              subjectNotes={SUBJECT_NOTES}
              activeSubjectNotes={activeSubjectNotes}
              activeModuleId={activeModuleNotes.moduleId}
              yearFilter={yearFilter}
              onYearFilterChange={setYearFilter}
              onSelectSubject={handleSelectNotesSubject}
              onSelectModule={handleSelectNotesModule}
              collapsed={sidebarCollapsed}
              width={sidebarWidth}
              mobileOpen={mobileMenuOpen}
              onCloseMobile={() => setMobileMenuOpen(false)}
            />

            {!sidebarCollapsed && (
              <div
                role="separator"
                aria-orientation="vertical"
                aria-label="Resize sidebar"
                aria-valuemin={MIN_SIDEBAR_WIDTH}
                aria-valuemax={MAX_SIDEBAR_WIDTH}
                aria-valuenow={sidebarWidth}
                tabIndex={0}
                onPointerDown={handleStartSidebarResize}
                onDoubleClick={() => setSidebarWidth(DEFAULT_SIDEBAR_WIDTH)}
                onKeyDown={handleDividerKeyDown}
                title="Drag to resize sidebar (double-click to reset)"
                className="hidden lg:flex items-center justify-center sticky top-[72px] h-[calc(100vh-96px)] w-8 xl:w-10 shrink-0 cursor-col-resize select-none touch-none group no-print focus:outline-none"
              >
                <div
                  className={`relative h-full transition-colors ${
                    isResizingSidebar
                      ? 'w-[2px] bg-neutral-400'
                      : 'w-px bg-neutral-800 group-hover:w-[2px] group-hover:bg-neutral-500 group-focus-visible:w-[2px] group-focus-visible:bg-neutral-400'
                  }`}
                />
              </div>
            )}

            <NotesReader
              subjectNotes={activeSubjectNotes}
              moduleNotes={activeModuleNotes}
              onSelectModule={handleSelectNotesModule}
              onOpenSyllabusModule={handleSelectModule}
            />
          </div>
        ) : (
          <SubjectOverview
            subjects={SUBJECTS}
            yearFilter={yearFilter}
            onYearFilterChange={setYearFilter}
            onOpenModule={handleSelectModule}
          />
        )}
      </main>
    </div>
  );
}
