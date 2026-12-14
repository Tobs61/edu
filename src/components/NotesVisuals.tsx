import React, { useState } from 'react';
import { ArrowRight, ChevronDown, RotateCcw } from 'lucide-react';
import {
  NoteAuthority,
  NoteFlowStep,
  NoteRecallItem,
  NoteTimelineEvent,
  NoteWidgetType,
} from '../data/notesTypes';
import { MathText } from './MathText';

export const FlowDiagram: React.FC<{ caption?: string; steps: NoteFlowStep[] }> = ({
  caption,
  steps,
}) => {
  return (
    <div className="pt-1">
      {caption && (
        <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-2.5">
          {caption}
        </div>
      )}
      <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch gap-2">
        {steps.map((step, idx) => (
          <React.Fragment key={idx}>
            <div className="flex-1 min-w-[140px] bg-[#121212] border border-neutral-800 rounded-lg px-3.5 py-3">
              <div className="text-[11px] font-mono text-neutral-500 tabular-nums">
                {String(idx + 1).padStart(2, '0')}
              </div>
              <div className="mt-0.5 text-[13px] font-semibold text-neutral-100 leading-snug">
                {step.title}
              </div>
              <div className="mt-1 text-[12px] text-neutral-400 leading-relaxed">
                <MathText text={step.detail} />
              </div>
            </div>
            {idx < steps.length - 1 && (
              <div
                aria-hidden="true"
                className="flex items-center justify-center text-neutral-600 py-0.5 sm:py-0"
              >
                <ArrowRight className="w-4 h-4 rotate-90 sm:rotate-0 shrink-0" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export const TimelineView: React.FC<{ caption?: string; events: NoteTimelineEvent[] }> = ({
  caption,
  events,
}) => {
  return (
    <div className="pt-1">
      {caption && (
        <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-3">
          {caption}
        </div>
      )}
      <div className="bg-[#121212] border border-neutral-800 rounded-xl divide-y divide-neutral-800/80">
        {events.map((ev, idx) => (
          <div
            key={idx}
            className="px-4 py-3 grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-1 sm:gap-4 items-baseline"
          >
            <div className="text-xs font-mono text-neutral-400 tabular-nums shrink-0">
              {ev.date}
            </div>
            <div>
              <div className="text-[13.5px] font-semibold text-neutral-100">{ev.title}</div>
              <div className="mt-0.5 text-[13px] text-neutral-400 leading-relaxed">
                <MathText text={ev.detail} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const AuthoritiesGrid: React.FC<{ caption?: string; items: NoteAuthority[] }> = ({
  caption,
  items,
}) => {
  return (
    <div className="pt-1">
      {caption && (
        <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-2.5">
          {caption}
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="bg-[#121212] border border-neutral-800 rounded-lg px-4 py-3"
          >
            <div className="text-[11px] font-mono text-neutral-500">{item.kind}</div>
            <div className="mt-0.5 text-[13.5px] font-semibold text-neutral-100">
              {item.name}
            </div>
            <div className="mt-1 text-[12.5px] text-neutral-400 leading-relaxed">
              <MathText text={item.summary} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const ActiveRecallList: React.FC<{ items: NoteRecallItem[] }> = ({ items }) => {
  const [openIndices, setOpenIndices] = useState<Record<number, boolean>>({});

  const toggle = (idx: number) => {
    setOpenIndices((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="pt-1">
      <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-2.5">
        Quick Check
      </div>
      <div className="bg-[#121212] border border-neutral-800 rounded-xl divide-y divide-neutral-800/80 overflow-hidden">
        {items.map((item, idx) => {
          const isOpen = Boolean(openIndices[idx]);
          return (
            <div key={idx}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggle(idx)}
                className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-[#171717] transition-colors cursor-pointer"
              >
                <span className="text-[13.5px] font-medium text-neutral-200 leading-snug">
                  <MathText text={item.question} />
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-neutral-400 shrink-0 transition-transform duration-150 ${
                    isOpen ? 'rotate-180 text-neutral-100' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-4 pb-3.5 pt-1 text-[13px] text-neutral-300 leading-relaxed border-t border-neutral-800/60 bg-[#0F0F0F]">
                  <MathText text={item.answer} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const BreakEvenCalculator: React.FC = () => {
  const [fixedCosts, setFixedCosts] = useState(40000);
  const [unitPrice, setUnitPrice] = useState(80);
  const [unitVarCost, setUnitVarCost] = useState(30);

  const contribution = unitPrice - unitVarCost;
  const breakEvenUnits = contribution > 0 ? Math.ceil(fixedCosts / contribution) : null;
  const breakEvenRevenue = breakEvenUnits !== null ? breakEvenUnits * unitPrice : null;

  const maxQ = breakEvenUnits ? Math.max(200, Math.ceil(breakEvenUnits * 1.8)) : 1200;
  const maxY = Math.max(fixedCosts + unitVarCost * maxQ, unitPrice * maxQ, 1);

  const W = 440;
  const H = 200;
  const padL = 52;
  const padR = 18;
  const padT = 14;
  const padB = 26;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const toX = (q: number) => padL + (q / maxQ) * plotW;
  const toY = (val: number) => padT + plotH - (val / maxY) * plotH;

  const beX = breakEvenUnits !== null ? toX(breakEvenUnits) : null;
  const beY = breakEvenRevenue !== null ? toY(breakEvenRevenue) : null;

  return (
    <div className="pt-1">
      <div className="flex items-center justify-between gap-3 mb-2.5">
        <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
          Interactive Break-Even Simulator
        </div>
        <button
          type="button"
          onClick={() => {
            setFixedCosts(40000);
            setUnitPrice(80);
            setUnitVarCost(30);
          }}
          className="inline-flex items-center gap-1 text-[11px] font-mono text-neutral-400 hover:text-neutral-100 cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      <div className="bg-[#121212] border border-neutral-800 rounded-xl p-4 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <label className="block space-y-1">
            <div className="flex justify-between text-xs text-neutral-400">
              <span>Fixed Costs (FC)</span>
              <span className="font-mono text-neutral-100 tabular-nums">
                ${fixedCosts.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min={5000}
              max={100000}
              step={2500}
              value={fixedCosts}
              onChange={(e) => setFixedCosts(Number(e.target.value))}
              className="w-full accent-neutral-200 cursor-pointer"
            />
          </label>

          <label className="block space-y-1">
            <div className="flex justify-between text-xs text-neutral-400">
              <span>Unit Price (P)</span>
              <span className="font-mono text-neutral-100 tabular-nums">${unitPrice}</span>
            </div>
            <input
              type="range"
              min={10}
              max={200}
              step={5}
              value={unitPrice}
              onChange={(e) => setUnitPrice(Number(e.target.value))}
              className="w-full accent-neutral-200 cursor-pointer"
            />
          </label>

          <label className="block space-y-1">
            <div className="flex justify-between text-xs text-neutral-400">
              <span>Unit Variable Cost</span>
              <span className="font-mono text-neutral-100 tabular-nums">${unitVarCost}</span>
            </div>
            <input
              type="range"
              min={5}
              max={150}
              step={5}
              value={unitVarCost}
              onChange={(e) => setUnitVarCost(Number(e.target.value))}
              className="w-full accent-neutral-200 cursor-pointer"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 border-t border-neutral-800/80 text-xs">
          <div>
            <div className="text-neutral-500">Contribution Margin</div>
            <div className="mt-0.5 font-mono text-sm text-neutral-100 tabular-nums">
              ${contribution} / unit
            </div>
          </div>
          <div>
            <div className="text-neutral-500">Break-Even Quantity</div>
            <div className="mt-0.5 font-mono text-sm text-neutral-100 tabular-nums">
              {breakEvenUnits !== null ? `${breakEvenUnits.toLocaleString()} units` : 'Unreachable (P ≤ VC)'}
            </div>
          </div>
          <div>
            <div className="text-neutral-500">Break-Even Revenue</div>
            <div className="mt-0.5 font-mono text-sm text-neutral-100 tabular-nums">
              {breakEvenRevenue !== null ? `$${breakEvenRevenue.toLocaleString()}` : '—'}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="w-full h-auto max-h-[210px] text-neutral-400"
            role="img"
            aria-label="Break-even chart plotting Total Revenue, Total Cost, and Fixed Cost"
          >
            {/* Axes */}
            <line x1={padL} y1={padT} x2={padL} y2={H - padB} stroke="#262626" strokeWidth="1" />
            <line x1={padL} y1={H - padB} x2={W - padR} y2={H - padB} stroke="#262626" strokeWidth="1" />

            {/* Fixed Cost line */}
            <line
              x1={toX(0)}
              y1={toY(fixedCosts)}
              x2={toX(maxQ)}
              y2={toY(fixedCosts)}
              stroke="#525252"
              strokeDasharray="4 4"
              strokeWidth="1.5"
            />
            {/* Total Cost line */}
            <line
              x1={toX(0)}
              y1={toY(fixedCosts)}
              x2={toX(maxQ)}
              y2={toY(fixedCosts + unitVarCost * maxQ)}
              stroke="#F59E0B"
              strokeWidth="2"
            />
            {/* Total Revenue line */}
            <line
              x1={toX(0)}
              y1={toY(0)}
              x2={toX(maxQ)}
              y2={toY(unitPrice * maxQ)}
              stroke="#34D399"
              strokeWidth="2"
            />

            {/* Break-even point */}
            {beX !== null && beY !== null && (
              <>
                <line
                  x1={beX}
                  y1={beY}
                  x2={beX}
                  y2={H - padB}
                  stroke="#737373"
                  strokeDasharray="3 3"
                  strokeWidth="1"
                />
                <circle cx={beX} cy={beY} r="4.5" fill="#F5F5F5" stroke="#0A0A0A" strokeWidth="1.5" />
              </>
            )}

            {/* Labels */}
            <text x={padL - 6} y={toY(fixedCosts) + 3} textAnchor="end" fontSize="9" fill="#A3A3A3">
              FC
            </text>
            <text x={padL - 6} y={padT + 8} textAnchor="end" fontSize="9" fill="#A3A3A3">
              ${Math.round(maxY / 1000)}k
            </text>
            <text x={W - padR} y={H - 8} textAnchor="end" fontSize="9" fill="#A3A3A3">
              {maxQ.toLocaleString()} units
            </text>
            <text x={padL + 6} y={padT + 10} fontSize="9" fill="#34D399">
              — Total Revenue (TR)
            </text>
            <text x={padL + 115} y={padT + 10} fontSize="9" fill="#F59E0B">
              — Total Cost (TC)
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
};

const FinancialRatiosCalculator: React.FC = () => {
  const [currentAssets, setCurrentAssets] = useState(180000);
  const [currentLiabilities, setCurrentLiabilities] = useState(100000);
  const [totalLiabilities, setTotalLiabilities] = useState(240000);
  const [totalEquity, setTotalEquity] = useState(300000);
  const [sales, setSales] = useState(500000);
  const [grossProfit, setGrossProfit] = useState(210000);
  const [netProfit, setNetProfit] = useState(75000);
  const [totalExpenses, setTotalExpenses] = useState(135000);
  const [accountsReceivable, setAccountsReceivable] = useState(50000);

  const currentRatio = currentLiabilities > 0 ? currentAssets / currentLiabilities : 0;
  const debtToEquity = totalEquity > 0 ? (totalLiabilities / totalEquity) * 100 : 0;
  const gpr = sales > 0 ? (grossProfit / sales) * 100 : 0;
  const npr = sales > 0 ? (netProfit / sales) * 100 : 0;
  const roe = totalEquity > 0 ? (netProfit / totalEquity) * 100 : 0;
  const expenseRatio = sales > 0 ? (totalExpenses / sales) * 100 : 0;
  const arTurnover = accountsReceivable > 0 ? sales / accountsReceivable : 0;
  const arDays = arTurnover > 0 ? 365 / arTurnover : 0;

  const fields: Array<{
    label: string;
    value: number;
    set: (n: number) => void;
  }> = [
    { label: 'Current Assets', value: currentAssets, set: setCurrentAssets },
    { label: 'Current Liabilities', value: currentLiabilities, set: setCurrentLiabilities },
    { label: 'Total Liabilities', value: totalLiabilities, set: setTotalLiabilities },
    { label: 'Total Equity', value: totalEquity, set: setTotalEquity },
    { label: 'Sales Revenue', value: sales, set: setSales },
    { label: 'Gross Profit', value: grossProfit, set: setGrossProfit },
    { label: 'Net Profit', value: netProfit, set: setNetProfit },
    { label: 'Total Expenses', value: totalExpenses, set: setTotalExpenses },
    { label: 'Accounts Receivable', value: accountsReceivable, set: setAccountsReceivable },
  ];

  const ratios = [
    {
      name: 'Current Ratio (Liquidity)',
      value: `${currentRatio.toFixed(2)} : 1`,
      note: currentRatio >= 1.5 ? 'Healthy short-term liquidity' : 'Tight liquidity — watch payables',
    },
    {
      name: 'Debt to Equity (Gearing)',
      value: `${debtToEquity.toFixed(1)}%`,
      note: debtToEquity <= 100 ? 'Moderate / safe gearing' : 'High gearing — solvency risk',
    },
    {
      name: 'Gross Profit Ratio',
      value: `${gpr.toFixed(1)}%`,
      note: 'Margin remaining after COGS',
    },
    {
      name: 'Net Profit Ratio',
      value: `${npr.toFixed(1)}%`,
      note: 'Final profit per dollar of sales',
    },
    {
      name: 'Return on Equity (ROE)',
      value: `${roe.toFixed(1)}%`,
      note: roe >= 12 ? 'Strong return vs bank interest' : 'Weak owner return',
    },
    {
      name: 'Expense Ratio',
      value: `${expenseRatio.toFixed(1)}%`,
      note: 'Lower % indicates tighter cost control',
    },
    {
      name: 'AR Turnover (Collection Days)',
      value: `${arTurnover.toFixed(1)}x (${Math.round(arDays)} days)`,
      note: arDays <= 35 ? 'Prompt credit collection' : 'Slow collections — tighten credit',
    },
  ];

  return (
    <div className="pt-1">
      <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-2.5">
        Interactive HSC Financial Ratio Sandbox
      </div>
      <div className="bg-[#121212] border border-neutral-800 rounded-xl p-4 space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {fields.map((f) => (
            <label key={f.label} className="block">
              <span className="text-[11px] text-neutral-400 block mb-1">{f.label} ($)</span>
              <input
                type="number"
                min={0}
                step={5000}
                value={f.value}
                onChange={(e) => f.set(Math.max(0, Number(e.target.value)))}
                className="w-full px-2.5 py-1.5 text-xs font-mono tabular-nums bg-[#0A0A0A] border border-neutral-800 rounded-lg text-neutral-100 focus:outline-none focus:border-neutral-600"
              />
            </label>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-neutral-800/80">
          {ratios.map((r) => (
            <div
              key={r.name}
              className="bg-[#0D0D0D] border border-neutral-800/80 rounded-lg px-3.5 py-2.5"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs text-neutral-400">{r.name}</span>
                <span className="text-sm font-mono font-semibold text-neutral-100 tabular-nums shrink-0">
                  {r.value}
                </span>
              </div>
              <div className="mt-0.5 text-[11px] text-neutral-500">{r.note}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

interface CourtNode {
  id: string;
  tier: 'Superior' | 'Intermediate' | 'Lower';
  name: string;
  jurisdiction: string;
  appeals: string;
  jury: string;
}

const COURTS: CourtNode[] = [
  {
    id: 'high-court',
    tier: 'Superior',
    name: 'High Court of Australia',
    jurisdiction: 'Constitutional interpretation (original) and final court of appeal on all state & federal law (requires special leave).',
    appeals: 'Final appellate court — no further appeal.',
    jury: 'No jury (Full Bench of up to 7 Justices).',
  },
  {
    id: 'nsw-cca-ca',
    tier: 'Superior',
    name: 'NSW Court of Appeal & Court of Criminal Appeal / Federal Court',
    jurisdiction: 'State civil/criminal appeals (NSW CA / CCA); Federal Court handles corporations, competition, native title & federal admin law.',
    appeals: 'Appeals go to High Court of Australia (by special leave).',
    jury: 'No jury (panel of 3+ judges).',
  },
  {
    id: 'supreme',
    tier: 'Superior',
    name: 'Supreme Court of NSW / FCFCOA (Family)',
    jurisdiction: 'Most serious indictable crimes (murder, treason), unlimited civil claims, judicial review; FCFCOA handles divorce, parenting & property.',
    appeals: 'Appeals go to NSW Court of Appeal / Court of Criminal Appeal.',
    jury: '12 jurors in serious criminal trials; judge alone in most civil.',
  },
  {
    id: 'district',
    tier: 'Intermediate',
    name: 'District Court of NSW',
    jurisdiction: 'Majority of indictable criminal offences (assault, robbery, sexual assault, drug supply) and civil claims up to $750,000.',
    appeals: 'Hears appeals from Local Court; appeals go to Supreme / CCA.',
    jury: '12 jurors in defended indictable criminal trials.',
  },
  {
    id: 'local',
    tier: 'Lower',
    name: 'Local Court · Children’s Court · Coroner’s Court',
    jurisdiction: 'Summary offences, committal hearings, bail, ADVOs, civil claims up to $100,000; youth offences (<18); unexplained deaths & fires.',
    appeals: 'Appeals go to District Court (or Supreme Court on error of law).',
    jury: 'No jury (presided over by a Magistrate).',
  },
];

const CourtHierarchyExplorer: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('high-court');
  const active = COURTS.find((c) => c.id === selectedId) ?? COURTS[0];

  return (
    <div className="pt-1">
      <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-2.5">
        Interactive Court Hierarchy (Click a Tier)
      </div>
      <div className="bg-[#121212] border border-neutral-800 rounded-xl p-4 grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-4">
        <div className="space-y-1.5">
          {COURTS.map((court) => {
            const isSelected = court.id === active.id;
            return (
              <button
                key={court.id}
                type="button"
                onClick={() => setSelectedId(court.id)}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#1A1A1A] border-neutral-600 text-neutral-100'
                    : 'bg-[#0C0C0C] border-neutral-800/80 text-neutral-400 hover:text-neutral-200 hover:border-neutral-700'
                }`}
              >
                <div className="text-[10px] font-mono uppercase tracking-wider text-neutral-500">
                  {court.tier} Court
                </div>
                <div className="text-[13px] font-medium leading-snug">{court.name}</div>
              </button>
            );
          })}
        </div>

        <div className="bg-[#0C0C0C] border border-neutral-800/80 rounded-lg p-4 flex flex-col justify-between space-y-3">
          <div>
            <div className="text-[11px] font-mono text-neutral-500">{active.tier} Tier</div>
            <h4 className="mt-1 text-base font-semibold text-neutral-100">{active.name}</h4>
            <p className="mt-2.5 text-[13px] text-neutral-300 leading-relaxed">
              {active.jurisdiction}
            </p>
          </div>
          <div className="space-y-2 pt-3 border-t border-neutral-800/80 text-xs">
            <div>
              <span className="text-neutral-500">Appeal route: </span>
              <span className="text-neutral-200">{active.appeals}</span>
            </div>
            <div>
              <span className="text-neutral-500">Jury: </span>
              <span className="text-neutral-200">{active.jury}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface RiskScenario {
  id: string;
  label: string;
  likelihood: number; // 0 (Rare) .. 3 (Almost Certain)
  impact: number; // 0 (Minor) .. 3 (Catastrophic)
  cia: string;
  mitigation: string;
}

const RISK_SCENARIOS: RiskScenario[] = [
  {
    id: 'phishing',
    label: 'Staff Phishing Attack',
    likelihood: 3,
    impact: 2,
    cia: 'Confidentiality & Integrity',
    mitigation: 'Enforce phishing-resistant MFA, email filtering, and recurring staff security training.',
  },
  {
    id: 'unpatched-vpn',
    label: 'Unpatched Enterprise VPN',
    likelihood: 2,
    impact: 3,
    cia: 'Confidentiality, Integrity & Availability',
    mitigation: 'Automated patch management, network segmentation, and intrusion detection monitoring.',
  },
  {
    id: 'usb-loss',
    label: 'Lost Unencrypted USB Drive',
    likelihood: 1,
    impact: 2,
    cia: 'Confidentiality & Privacy',
    mitigation: 'Disable unapproved USB ports, mandate BitLocker/AES-256 encryption, and use cloud RBAC.',
  },
  {
    id: 'ransomware',
    label: 'Ransomware via Weak RDP',
    likelihood: 2,
    impact: 3,
    cia: 'Availability & Confidentiality',
    mitigation: 'Disable public RDP, isolate backups offline (3-2-1 rule), and enforce least-privilege access.',
  },
];

const LIKELIHOOD_LABELS = ['Rare', 'Possible', 'Likely', 'Almost Certain'];
const IMPACT_LABELS = ['Minor', 'Moderate', 'Major', 'Severe'];

const getRiskLevel = (l: number, i: number) => {
  const score = (l + 1) * (i + 1);
  if (score >= 12) return { label: 'Extreme', cls: 'bg-red-950/70 border-red-800/80 text-red-200' };
  if (score >= 6) return { label: 'High', cls: 'bg-amber-950/60 border-amber-800/70 text-amber-200' };
  if (score >= 3) return { label: 'Medium', cls: 'bg-neutral-800/80 border-neutral-700 text-neutral-200' };
  return { label: 'Low', cls: 'bg-[#0C0C0C] border-neutral-800 text-neutral-400' };
};

const RiskMatrixExplorer: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('phishing');
  const active = RISK_SCENARIOS.find((r) => r.id === selectedId) ?? RISK_SCENARIOS[0];
  const rating = getRiskLevel(active.likelihood, active.impact);

  return (
    <div className="pt-1">
      <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-2.5">
        Interactive Cyber Risk Matrix
      </div>
      <div className="bg-[#121212] border border-neutral-800 rounded-xl p-4 space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {RISK_SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => setSelectedId(sc.id)}
              className={`px-3 py-1.5 text-xs rounded-lg border transition-colors cursor-pointer ${
                sc.id === active.id
                  ? 'bg-neutral-100 text-neutral-950 border-neutral-100 font-medium'
                  : 'bg-[#0C0C0C] text-neutral-400 border-neutral-800 hover:text-neutral-100'
              }`}
            >
              {sc.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-4 items-start">
          <div className="overflow-x-auto">
            <table className="w-full text-[11px] border-collapse">
              <thead>
                <tr>
                  <th className="p-1.5 text-left text-neutral-500 font-mono">L \ Impact</th>
                  {IMPACT_LABELS.map((imp) => (
                    <th key={imp} className="p-1.5 text-center text-neutral-400 font-medium">
                      {imp}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[3, 2, 1, 0].map((lIdx) => (
                  <tr key={lIdx}>
                    <td className="p-1.5 text-neutral-400 font-medium whitespace-nowrap">
                      {LIKELIHOOD_LABELS[lIdx]}
                    </td>
                    {[0, 1, 2, 3].map((iIdx) => {
                      const cell = getRiskLevel(lIdx, iIdx);
                      const isHit = active.likelihood === lIdx && active.impact === iIdx;
                      return (
                        <td key={iIdx} className="p-1">
                          <div
                            className={`px-2 py-2 rounded border text-center font-mono ${cell.cls} ${
                              isHit ? 'ring-2 ring-neutral-100 font-semibold' : 'opacity-80'
                            }`}
                          >
                            {cell.label}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-[#0C0C0C] border border-neutral-800/80 rounded-lg p-3.5 space-y-2.5 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold text-neutral-100 text-[13px]">{active.label}</span>
              <span className="font-mono text-neutral-300">{rating.label} Risk</span>
            </div>
            <div>
              <span className="text-neutral-500">CIA Impact: </span>
              <span className="text-neutral-200">{active.cia}</span>
            </div>
            <div>
              <span className="text-neutral-500">Control Strategy: </span>
              <span className="text-neutral-300 leading-relaxed">{active.mitigation}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface SqlPreset {
  id: string;
  label: string;
  sql: string;
  explanation: string;
  headers: string[];
  rows: string[][];
}

const SQL_PRESETS: SqlPreset[] = [
  {
    id: 'all-orders',
    label: 'Join Customers & Orders',
    sql: 'SELECT o.order_id, c.full_name, o.total_aud\nFROM ORDERS o\nJOIN CUSTOMERS c ON o.customer_id = c.customer_id\nORDER BY o.total_aud DESC;',
    explanation: 'Links the Foreign Key (ORDERS.customer_id) to the Primary Key (CUSTOMERS.customer_id) without repeating customer addresses.',
    headers: ['order_id (PK)', 'full_name', 'total_aud'],
    rows: [
      ['ORD-104', 'S. Patel', '$480.00'],
      ['ORD-102', 'A. Nguyen', '$215.00'],
      ['ORD-101', 'A. Nguyen', '$95.00'],
    ],
  },
  {
    id: 'high-value',
    label: 'Filter High Value (> $150)',
    sql: 'SELECT order_id, customer_id, total_aud\nFROM ORDERS\nWHERE total_aud > 150;',
    explanation: 'Uses WHERE to restrict rows matching a quantitative condition.',
    headers: ['order_id (PK)', 'customer_id (FK)', 'total_aud'],
    rows: [
      ['ORD-104', 'C-02', '$480.00'],
      ['ORD-102', 'C-01', '$215.00'],
    ],
  },
  {
    id: 'summary',
    label: 'Aggregate Spend per Customer',
    sql: 'SELECT c.full_name, COUNT(o.order_id) AS orders, SUM(o.total_aud) AS spend\nFROM CUSTOMERS c\nJOIN ORDERS o ON c.customer_id = o.customer_id\nGROUP BY c.full_name;',
    explanation: 'Aggregates transactional rows into customer-level analytics suitable for an enterprise dashboard.',
    headers: ['full_name', 'orders', 'spend'],
    rows: [
      ['A. Nguyen', '2', '$310.00'],
      ['S. Patel', '1', '$480.00'],
    ],
  },
];

const SqlRelationalExplorer: React.FC = () => {
  const [presetId, setPresetId] = useState<string>('all-orders');
  const active = SQL_PRESETS.find((p) => p.id === presetId) ?? SQL_PRESETS[0];

  return (
    <div className="pt-1">
      <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-2.5">
        Interactive Relational Database & SQL Explorer
      </div>
      <div className="bg-[#121212] border border-neutral-800 rounded-xl p-4 space-y-3.5">
        <div className="flex flex-wrap gap-1.5">
          {SQL_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPresetId(p.id)}
              className={`px-3 py-1.5 text-xs rounded-lg border transition-colors cursor-pointer ${
                p.id === active.id
                  ? 'bg-neutral-100 text-neutral-950 border-neutral-100 font-medium'
                  : 'bg-[#0C0C0C] text-neutral-400 border-neutral-800 hover:text-neutral-100'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <pre className="bg-[#0A0A0A] border border-neutral-800 rounded-lg p-3 text-xs font-mono text-neutral-200 overflow-x-auto leading-relaxed">
          {active.sql}
        </pre>

        <p className="text-xs text-neutral-400 leading-relaxed">{active.explanation}</p>

        <div className="overflow-x-auto border border-neutral-800 rounded-lg bg-[#0A0A0A]">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-neutral-800">
                {active.headers.map((h) => (
                  <th key={h} className="px-3 py-2 font-mono text-neutral-300">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800/80 font-mono tabular-nums">
              {active.rows.map((row, idx) => (
                <tr key={idx}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-3 py-2 text-neutral-300">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const ExpertSystemTracer: React.FC = () => {
  const [highTemp, setHighTemp] = useState(true);
  const [fanStopped, setFanStopped] = useState(true);
  const [highCpu, setHighCpu] = useState(false);
  const [mode, setMode] = useState<'forward' | 'backward'>('forward');

  const rule1Fired = highTemp && fanStopped;
  const rule2Fired = highTemp && !fanStopped && highCpu;
  const diagnosis = rule1Fired
    ? 'Action: Cooling Hardware Fault — trigger alert & failover rack'
    : rule2Fired
    ? 'Action: Workload Thermal Throttling — migrate VMs to spare node'
    : 'Status: System Operating Within Safe Envelope';

  return (
    <div className="pt-1">
      <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-2.5">
        Interactive Expert System Inference Simulator
      </div>
      <div className="bg-[#121212] border border-neutral-800 rounded-xl p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs text-neutral-400">Toggle sensor facts in Working Memory:</div>
          <div className="flex items-center gap-1 p-1 bg-[#0A0A0A] border border-neutral-800 rounded-lg">
            <button
              type="button"
              onClick={() => setMode('forward')}
              className={`px-2.5 py-1 text-[11px] rounded-md cursor-pointer ${
                mode === 'forward' ? 'bg-neutral-100 text-neutral-950 font-medium' : 'text-neutral-400'
              }`}
            >
              Forward Chaining
            </button>
            <button
              type="button"
              onClick={() => setMode('backward')}
              className={`px-2.5 py-1 text-[11px] rounded-md cursor-pointer ${
                mode === 'backward' ? 'bg-neutral-100 text-neutral-950 font-medium' : 'text-neutral-400'
              }`}
            >
              Backward Chaining
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {[
            { label: 'server_temp > 80°C', active: highTemp, toggle: () => setHighTemp((v) => !v) },
            { label: 'fan_rpm == 0', active: fanStopped, toggle: () => setFanStopped((v) => !v) },
            { label: 'cpu_load > 90%', active: highCpu, toggle: () => setHighCpu((v) => !v) },
          ].map((fact) => (
            <button
              key={fact.label}
              type="button"
              onClick={fact.toggle}
              className={`px-3 py-2 rounded-lg border text-xs font-mono text-left transition-colors cursor-pointer ${
                fact.active
                  ? 'bg-[#1A1A1A] border-neutral-500 text-neutral-100'
                  : 'bg-[#0A0A0A] border-neutral-800 text-neutral-500'
              }`}
            >
              {fact.active ? 'TRUE: ' : 'FALSE: '}
              {fact.label}
            </button>
          ))}
        </div>

        <div className="space-y-2 text-xs font-mono">
          <div
            className={`px-3 py-2 rounded-lg border ${
              rule1Fired
                ? 'bg-[#181818] border-neutral-600 text-neutral-100'
                : 'bg-[#0A0A0A] border-neutral-800/80 text-neutral-500'
            }`}
          >
            R1: IF server_temp &gt; 80°C AND fan_rpm == 0 THEN Cooling Fault (CF = 0.95)
          </div>
          <div
            className={`px-3 py-2 rounded-lg border ${
              rule2Fired
                ? 'bg-[#181818] border-neutral-600 text-neutral-100'
                : 'bg-[#0A0A0A] border-neutral-800/80 text-neutral-500'
            }`}
          >
            R2: IF server_temp &gt; 80°C AND fan_rpm &gt; 0 AND cpu_load &gt; 90% THEN Migrate VMs (CF = 0.85)
          </div>
        </div>

        <div className="bg-[#0A0A0A] border border-neutral-800 rounded-lg px-3.5 py-2.5 space-y-1">
          <div className="text-[11px] font-mono text-neutral-500">
            {mode === 'forward'
              ? 'Forward Chaining (Data-driven: Facts → Rules → Conclusion)'
              : 'Backward Chaining (Goal-driven: Verify Hypothesis → Check Supporting Facts)'}
          </div>
          <div className="text-xs font-medium text-neutral-100">{diagnosis}</div>
        </div>
      </div>
    </div>
  );
};

const ProjectileMotionSimulator: React.FC = () => {
  const [speed, setSpeed] = useState(32);
  const [angleDeg, setAngleDeg] = useState(45);
  const [launchHeight, setLaunchHeight] = useState(0);

  const g = 9.8;
  const rad = (angleDeg * Math.PI) / 180;
  const ux = speed * Math.cos(rad);
  const uy = speed * Math.sin(rad);

  const tPeak = uy / g;
  const maxHeight = launchHeight + (uy * uy) / (2 * g);
  const timeOfFlight = (uy + Math.sqrt(uy * uy + 2 * g * launchHeight)) / g;
  const range = ux * timeOfFlight;
  const vyFinal = uy - g * timeOfFlight;
  const impactSpeed = Math.sqrt(ux * ux + vyFinal * vyFinal);

  const W = 460;
  const H = 200;
  const padL = 42;
  const padR = 20;
  const padT = 18;
  const padB = 26;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const maxXScale = Math.max(range * 1.08, 40);
  const maxYScale = Math.max(maxHeight * 1.18, 20);

  const toX = (x: number) => padL + (x / maxXScale) * plotW;
  const toY = (y: number) => padT + plotH - (y / maxYScale) * plotH;

  const steps = 40;
  const pathPoints = Array.from({ length: steps + 1 }, (_, i) => {
    const t = (i / steps) * timeOfFlight;
    const x = ux * t;
    const y = Math.max(0, launchHeight + uy * t - 0.5 * g * t * t);
    return `${i === 0 ? 'M' : 'L'}${toX(x).toFixed(1)},${toY(y).toFixed(1)}`;
  }).join(' ');

  const peakX = ux * tPeak;

  return (
    <div className="pt-1">
      <div className="flex items-center justify-between gap-3 mb-2.5">
        <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
          Interactive Projectile Trajectory Simulator (g = 9.8 m s⁻²)
        </div>
        <button
          type="button"
          onClick={() => {
            setSpeed(32);
            setAngleDeg(45);
            setLaunchHeight(0);
          }}
          className="inline-flex items-center gap-1 text-[11px] font-mono text-neutral-400 hover:text-neutral-100 cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      <div className="bg-[#121212] border border-neutral-800 rounded-xl p-4 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <label className="block space-y-1">
            <div className="flex justify-between text-xs text-neutral-400">
              <span>Launch Speed (u)</span>
              <span className="font-mono text-neutral-100 tabular-nums">{speed} m/s</span>
            </div>
            <input
              type="range"
              min={10}
              max={60}
              step={1}
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="w-full accent-neutral-200 cursor-pointer"
            />
          </label>

          <label className="block space-y-1">
            <div className="flex justify-between text-xs text-neutral-400">
              <span>Launch Angle (θ)</span>
              <span className="font-mono text-neutral-100 tabular-nums">{angleDeg}°</span>
            </div>
            <input
              type="range"
              min={5}
              max={85}
              step={1}
              value={angleDeg}
              onChange={(e) => setAngleDeg(Number(e.target.value))}
              className="w-full accent-neutral-200 cursor-pointer"
            />
          </label>

          <label className="block space-y-1">
            <div className="flex justify-between text-xs text-neutral-400">
              <span>Launch Height (h₀)</span>
              <span className="font-mono text-neutral-100 tabular-nums">{launchHeight} m</span>
            </div>
            <input
              type="range"
              min={0}
              max={40}
              step={2}
              value={launchHeight}
              onChange={(e) => setLaunchHeight(Number(e.target.value))}
              className="w-full accent-neutral-200 cursor-pointer"
            />
          </label>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 border-t border-neutral-800/80 text-xs">
          <div>
            <div className="text-neutral-500">Time of Flight (T)</div>
            <div className="mt-0.5 font-mono text-sm text-neutral-100 tabular-nums">
              {timeOfFlight.toFixed(2)} s
            </div>
          </div>
          <div>
            <div className="text-neutral-500">Max Height (Hₘₐₓ)</div>
            <div className="mt-0.5 font-mono text-sm text-neutral-100 tabular-nums">
              {maxHeight.toFixed(1)} m
            </div>
          </div>
          <div>
            <div className="text-neutral-500">Horizontal Range (R)</div>
            <div className="mt-0.5 font-mono text-sm text-neutral-100 tabular-nums">
              {range.toFixed(1)} m
            </div>
          </div>
          <div>
            <div className="text-neutral-500">Impact Speed (v_f)</div>
            <div className="mt-0.5 font-mono text-sm text-neutral-100 tabular-nums">
              {impactSpeed.toFixed(1)} m/s
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="w-full h-auto max-h-[210px]"
            role="img"
            aria-label="Parabolic projectile trajectory chart"
          >
            <line x1={padL} y1={padT} x2={padL} y2={H - padB} stroke="#262626" strokeWidth="1" />
            <line x1={padL} y1={H - padB} x2={W - padR} y2={H - padB} stroke="#262626" strokeWidth="1" />

            <line
              x1={toX(peakX)}
              y1={toY(maxHeight)}
              x2={toX(peakX)}
              y2={H - padB}
              stroke="#404040"
              strokeDasharray="3 3"
              strokeWidth="1"
            />

            <path d={pathPoints} fill="none" stroke="#2DD4BF" strokeWidth="2.2" />

            <circle cx={toX(0)} cy={toY(launchHeight)} r="3.5" fill="#F5F5F5" />
            <circle cx={toX(peakX)} cy={toY(maxHeight)} r="3.5" fill="#2DD4BF" />
            <circle cx={toX(range)} cy={toY(0)} r="3.5" fill="#F59E0B" />

            <text x={padL - 6} y={padT + 8} textAnchor="end" fontSize="9" fill="#A3A3A3">
              {Math.round(maxYScale)}m
            </text>
            <text x={padL - 6} y={H - padB + 3} textAnchor="end" fontSize="9" fill="#A3A3A3">
              0
            </text>
            <text x={toX(peakX)} y={Math.max(11, toY(maxHeight) - 7)} textAnchor="middle" fontSize="9" fill="#2DD4BF">
              Peak ({maxHeight.toFixed(1)}m)
            </text>
            <text x={W - padR} y={H - 8} textAnchor="end" fontSize="9" fill="#A3A3A3">
              Range: {range.toFixed(1)} m (uₓ = {ux.toFixed(1)}, uᵧ = {uy.toFixed(1)} m/s)
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
};

const OPTICAL_MEDIA = [
  { label: 'Vacuum / Air', n: 1.0 },
  { label: 'Water', n: 1.33 },
  { label: 'Perspex / Acrylic', n: 1.49 },
  { label: 'Crown Glass', n: 1.52 },
  { label: 'Diamond', n: 2.42 },
];

const SnellOpticsSimulator: React.FC = () => {
  const [n1, setN1] = useState(1.52);
  const [n2, setN2] = useState(1.0);
  const [theta1Deg, setTheta1Deg] = useState(35);

  const sinTheta2 = (n1 * Math.sin((theta1Deg * Math.PI) / 180)) / n2;
  const isTIR = sinTheta2 >= 1;
  const theta2Deg = isTIR ? null : (Math.asin(sinTheta2) * 180) / Math.PI;
  const criticalAngleDeg = n1 > n2 ? (Math.asin(n2 / n1) * 180) / Math.PI : null;

  const W = 420;
  const H = 200;
  const cx = W / 2;
  const cy = H / 2;
  const rayLen = 84;

  const incRad = (theta1Deg * Math.PI) / 180;
  const xStart = cx - rayLen * Math.sin(incRad);
  const yStart = cy - rayLen * Math.cos(incRad);

  const refX = cx + rayLen * Math.sin(incRad);
  const refY = cy - rayLen * Math.cos(incRad);

  const refrRad = theta2Deg !== null ? (theta2Deg * Math.PI) / 180 : 0;
  const xEnd = cx + rayLen * Math.sin(refrRad);
  const yEnd = cy + rayLen * Math.cos(refrRad);

  return (
    <div className="pt-1">
      <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-2.5">
        Interactive Snell’s Law & Total Internal Reflection Simulator
      </div>
      <div className="bg-[#121212] border border-neutral-800 rounded-xl p-4 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <label className="block space-y-1">
            <span className="text-xs text-neutral-400 block">Incident Medium (n₁)</span>
            <select
              value={n1}
              onChange={(e) => setN1(Number(e.target.value))}
              className="w-full px-2.5 py-1.5 text-xs font-mono bg-[#0A0A0A] border border-neutral-800 rounded-lg text-neutral-100 focus:outline-none focus:border-neutral-600 cursor-pointer"
            >
              {OPTICAL_MEDIA.map((m) => (
                <option key={m.label} value={m.n}>
                  {m.label} ({m.n.toFixed(2)})
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-1">
            <span className="text-xs text-neutral-400 block">Refracting Medium (n₂)</span>
            <select
              value={n2}
              onChange={(e) => setN2(Number(e.target.value))}
              className="w-full px-2.5 py-1.5 text-xs font-mono bg-[#0A0A0A] border border-neutral-800 rounded-lg text-neutral-100 focus:outline-none focus:border-neutral-600 cursor-pointer"
            >
              {OPTICAL_MEDIA.map((m) => (
                <option key={m.label} value={m.n}>
                  {m.label} ({m.n.toFixed(2)})
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-1">
            <div className="flex justify-between text-xs text-neutral-400">
              <span>Angle of Incidence (θ₁)</span>
              <span className="font-mono text-neutral-100 tabular-nums">{theta1Deg}°</span>
            </div>
            <input
              type="range"
              min={0}
              max={85}
              step={1}
              value={theta1Deg}
              onChange={(e) => setTheta1Deg(Number(e.target.value))}
              className="w-full accent-neutral-200 cursor-pointer"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t border-neutral-800/80 text-xs">
          <div>
            <div className="text-neutral-500">Refracted Angle (θ₂)</div>
            <div className="mt-0.5 font-mono text-sm text-neutral-100 tabular-nums">
              {isTIR ? 'Total Internal Reflection' : `${theta2Deg!.toFixed(1)}°`}
            </div>
          </div>
          <div>
            <div className="text-neutral-500">Critical Angle (θ_c)</div>
            <div className="mt-0.5 font-mono text-sm text-neutral-100 tabular-nums">
              {criticalAngleDeg !== null ? `${criticalAngleDeg.toFixed(1)}°` : 'None (n₁ ≤ n₂)'}
            </div>
          </div>
          <div>
            <div className="text-neutral-500">Wave Speed Change</div>
            <div className="mt-0.5 font-mono text-sm text-neutral-100 tabular-nums">
              {n1 === n2 ? 'Unchanged' : n2 > n1 ? 'Slows down (bends to normal)' : 'Speeds up (bends away)'}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="w-full h-auto max-h-[200px]"
            role="img"
            aria-label="Optical boundary diagram showing incident, reflected, and refracted rays"
          >
            <rect x="0" y="0" width={W} height={cy} fill="#0F0F0F" />
            <rect x="0" y={cy} width={W} height={cy} fill="#151515" />
            <line x1="0" y1={cy} x2={W} y2={cy} stroke="#404040" strokeWidth="1.5" />
            <line x1={cx} y1="10" x2={cx} y2={H - 10} stroke="#525252" strokeDasharray="4 4" strokeWidth="1" />

            {/* Incident ray */}
            <line x1={xStart} y1={yStart} x2={cx} y2={cy} stroke="#F59E0B" strokeWidth="2.2" />
            {/* Reflected ray */}
            <line
              x1={cx}
              y1={cy}
              x2={refX}
              y2={refY}
              stroke="#F59E0B"
              strokeWidth={isTIR ? '2.2' : '1.2'}
              strokeOpacity={isTIR ? '1' : '0.4'}
              strokeDasharray={isTIR ? undefined : '3 3'}
            />
            {/* Refracted ray */}
            {!isTIR && (
              <line x1={cx} y1={cy} x2={xEnd} y2={yEnd} stroke="#2DD4BF" strokeWidth="2.2" />
            )}

            <text x="12" y="20" fontSize="10" fill="#A3A3A3">
              Medium 1: n₁ = {n1.toFixed(2)}
            </text>
            <text x="12" y={cy + 18} fontSize="10" fill="#A3A3A3">
              Medium 2: n₂ = {n2.toFixed(2)}
            </text>
            <text x={cx + 8} y="20" fontSize="9" fill="#737373">
              Normal
            </text>
            {isTIR ? (
              <text x={W - 12} y="20" textAnchor="end" fontSize="10" fill="#F59E0B">
                TIR: θ₁ ≥ θ_c ({criticalAngleDeg?.toFixed(1)}°)
              </text>
            ) : (
              <text x={W - 12} y={H - 14} textAnchor="end" fontSize="10" fill="#2DD4BF">
                θ₂ = {theta2Deg!.toFixed(1)}°
              </text>
            )}
          </svg>
        </div>
      </div>
    </div>
  );
};

const SpecialRelativitySimulator: React.FC = () => {
  const [beta, setBeta] = useState(0.8);
  const [properTime, setProperTime] = useState(2.2);
  const [restLength, setRestLength] = useState(100);

  const gamma = 1 / Math.sqrt(1 - beta * beta);
  const dilatedTime = properTime * gamma;
  const contractedLength = restLength / gamma;

  const W = 440;
  const H = 160;
  const padL = 40;
  const padR = 16;
  const padT = 14;
  const padB = 24;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const maxGamma = 7.5;

  const toX = (b: number) => padL + b * plotW;
  const toY = (gVal: number) => padT + plotH - (Math.min(gVal, maxGamma) / maxGamma) * plotH;

  const curvePath = Array.from({ length: 50 }, (_, i) => {
    const b = (i / 49) * 0.99;
    const gVal = 1 / Math.sqrt(1 - b * b);
    return `${i === 0 ? 'M' : 'L'}${toX(b).toFixed(1)},${toY(gVal).toFixed(1)}`;
  }).join(' ');

  return (
    <div className="pt-1">
      <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-2.5">
        Interactive Special Relativity Lorentz Explorer (γ = 1 / √(1 − v²/c²))
      </div>
      <div className="bg-[#121212] border border-neutral-800 rounded-xl p-4 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <label className="block space-y-1">
            <div className="flex justify-between text-xs text-neutral-400">
              <span>Speed (v / c)</span>
              <span className="font-mono text-neutral-100 tabular-nums">{beta.toFixed(2)}c</span>
            </div>
            <input
              type="range"
              min={0}
              max={0.99}
              step={0.01}
              value={beta}
              onChange={(e) => setBeta(Number(e.target.value))}
              className="w-full accent-neutral-200 cursor-pointer"
            />
          </label>

          <label className="block space-y-1">
            <div className="flex justify-between text-xs text-neutral-400">
              <span>Proper Time (t₀)</span>
              <span className="font-mono text-neutral-100 tabular-nums">{properTime} µs</span>
            </div>
            <input
              type="range"
              min={1}
              max={10}
              step={0.2}
              value={properTime}
              onChange={(e) => setProperTime(Number(e.target.value))}
              className="w-full accent-neutral-200 cursor-pointer"
            />
          </label>

          <label className="block space-y-1">
            <div className="flex justify-between text-xs text-neutral-400">
              <span>Rest Length (l₀)</span>
              <span className="font-mono text-neutral-100 tabular-nums">{restLength} m</span>
            </div>
            <input
              type="range"
              min={10}
              max={500}
              step={10}
              value={restLength}
              onChange={(e) => setRestLength(Number(e.target.value))}
              className="w-full accent-neutral-200 cursor-pointer"
            />
          </label>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 border-t border-neutral-800/80 text-xs">
          <div>
            <div className="text-neutral-500">Lorentz Factor (γ)</div>
            <div className="mt-0.5 font-mono text-sm text-neutral-100 tabular-nums">
              {gamma.toFixed(3)}
            </div>
          </div>
          <div>
            <div className="text-neutral-500">Dilated Time (t)</div>
            <div className="mt-0.5 font-mono text-sm text-neutral-100 tabular-nums">
              {dilatedTime.toFixed(2)} µs
            </div>
          </div>
          <div>
            <div className="text-neutral-500">Contracted Length (l)</div>
            <div className="mt-0.5 font-mono text-sm text-neutral-100 tabular-nums">
              {contractedLength.toFixed(1)} m
            </div>
          </div>
          <div>
            <div className="text-neutral-500">Relativistic p / Classical p</div>
            <div className="mt-0.5 font-mono text-sm text-neutral-100 tabular-nums">
              {gamma.toFixed(2)}×
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="w-full h-auto max-h-[170px]"
            role="img"
            aria-label="Lorentz factor curve against velocity ratio v/c"
          >
            <line x1={padL} y1={padT} x2={padL} y2={H - padB} stroke="#262626" strokeWidth="1" />
            <line x1={padL} y1={H - padB} x2={W - padR} y2={H - padB} stroke="#262626" strokeWidth="1" />
            <line
              x1={toX(1)}
              y1={padT}
              x2={toX(1)}
              y2={H - padB}
              stroke="#525252"
              strokeDasharray="3 3"
              strokeWidth="1"
            />
            <path d={curvePath} fill="none" stroke="#2DD4BF" strokeWidth="2" />
            <circle cx={toX(beta)} cy={toY(gamma)} r="4" fill="#F5F5F5" stroke="#0A0A0A" strokeWidth="1.5" />
            <text x={padL - 6} y={toY(1) + 3} textAnchor="end" fontSize="9" fill="#A3A3A3">
              1
            </text>
            <text x={padL - 6} y={padT + 8} textAnchor="end" fontSize="9" fill="#A3A3A3">
              7.5
            </text>
            <text x={toX(0.5)} y={H - 7} textAnchor="middle" fontSize="9" fill="#A3A3A3">
              0.5c
            </text>
            <text x={toX(1)} y={H - 7} textAnchor="end" fontSize="9" fill="#A3A3A3">
              c (asymptote)
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
};

const TrigUnitCircleExplorer: React.FC = () => {
  const [angleDeg, setAngleDeg] = useState(120);

  const rad = (angleDeg * Math.PI) / 180;
  const cosVal = Math.cos(rad);
  const sinVal = Math.sin(rad);
  const tanUndefined = Math.abs(cosVal) < 1e-6;
  const tanVal = tanUndefined ? null : sinVal / cosVal;

  const quadrant =
    angleDeg % 90 === 0
      ? 'Axis'
      : angleDeg < 90
      ? 'Q1 (All +)'
      : angleDeg < 180
      ? 'Q2 (Sin +)'
      : angleDeg < 270
      ? 'Q3 (Tan +)'
      : 'Q4 (Cos +)';

  const relatedAcute =
    angleDeg <= 90
      ? angleDeg
      : angleDeg <= 180
      ? 180 - angleDeg
      : angleDeg <= 270
      ? angleDeg - 180
      : 360 - angleDeg;

  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
  const formatPi = (deg: number) => {
    if (deg === 0) return '0 rad';
    const d = gcd(deg, 180);
    const num = deg / d;
    const den = 180 / d;
    const numStr = num === 1 ? 'π' : `${num}π`;
    return den === 1 ? `${numStr} rad` : `${numStr}/${den} rad`;
  };

  const cx = 110;
  const cy = 110;
  const r = 82;
  const px = cx + r * cosVal;
  const py = cy - r * sinVal;

  return (
    <div className="pt-1">
      <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-2.5">
        Interactive Unit Circle & ASTC Quadrant Explorer
      </div>
      <div className="bg-[#121212] border border-neutral-800 rounded-xl p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {[30, 45, 60, 120, 135, 150, 210, 225, 315].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setAngleDeg(preset)}
                className={`px-2.5 py-1 text-[11px] font-mono rounded-md border transition-colors cursor-pointer ${
                  angleDeg === preset
                    ? 'bg-neutral-100 text-neutral-950 border-neutral-100 font-semibold'
                    : 'bg-[#0C0C0C] text-neutral-400 border-neutral-800 hover:text-neutral-100'
                }`}
              >
                {preset}°
              </button>
            ))}
          </div>
          <span className="text-xs font-mono text-neutral-300 tabular-nums">
            {formatPi(angleDeg)} ({rad.toFixed(3)} rad)
          </span>
        </div>

        <label className="block space-y-1">
          <div className="flex justify-between text-xs text-neutral-400">
            <span>Angle θ (anticlockwise from +x axis)</span>
            <span className="font-mono text-neutral-100 tabular-nums">
              {angleDeg}° · {quadrant} · Related α = {relatedAcute}°
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={360}
            step={1}
            value={angleDeg}
            onChange={(e) => setAngleDeg(Number(e.target.value))}
            className="w-full accent-neutral-200 cursor-pointer"
          />
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-4 items-center">
          <svg
            viewBox="0 0 220 220"
            className="w-full max-w-[220px] mx-auto h-auto"
            role="img"
            aria-label="Unit circle showing angle ray, cosine horizontal leg, and sine vertical leg"
          >
            <line x1="12" y1={cy} x2="208" y2={cy} stroke="#2E2E2E" strokeWidth="1" />
            <line x1={cx} y1="12" x2={cx} y2="208" stroke="#2E2E2E" strokeWidth="1" />
            <circle cx={cx} cy={cy} r={r} fill="none" stroke="#404040" strokeWidth="1.2" />

            {/* ASTC quadrant hints */}
            <text x={cx + 38} y={cy - 38} fontSize="11" fill="#525252" textAnchor="middle">A</text>
            <text x={cx - 38} y={cy - 38} fontSize="11" fill="#525252" textAnchor="middle">S</text>
            <text x={cx - 38} y={cy + 46} fontSize="11" fill="#525252" textAnchor="middle">T</text>
            <text x={cx + 38} y={cy + 46} fontSize="11" fill="#525252" textAnchor="middle">C</text>

            {/* cos & sin projections */}
            <line x1={cx} y1={cy} x2={px} y2={cy} stroke="#38BDF8" strokeWidth="2" />
            <line x1={px} y1={cy} x2={px} y2={py} stroke="#34D399" strokeWidth="2" />
            <line x1={cx} y1={cy} x2={px} y2={py} stroke="#F5F5F5" strokeWidth="1.8" />
            <circle cx={px} cy={py} r="4" fill="#F5F5F5" stroke="#0A0A0A" strokeWidth="1.5" />
          </svg>

          <div className="grid grid-cols-1 gap-2.5 text-xs">
            <div className="bg-[#0C0C0C] border border-neutral-800/80 rounded-lg px-3.5 py-2.5 flex items-center justify-between">
              <span className="text-sky-400 font-mono">cos(θ) = x / r</span>
              <span className="font-mono text-sm text-neutral-100 tabular-nums">
                {cosVal.toFixed(4)}
              </span>
            </div>
            <div className="bg-[#0C0C0C] border border-neutral-800/80 rounded-lg px-3.5 py-2.5 flex items-center justify-between">
              <span className="text-emerald-400 font-mono">sin(θ) = y / r</span>
              <span className="font-mono text-sm text-neutral-100 tabular-nums">
                {sinVal.toFixed(4)}
              </span>
            </div>
            <div className="bg-[#0C0C0C] border border-neutral-800/80 rounded-lg px-3.5 py-2.5 flex items-center justify-between">
              <span className="text-neutral-300 font-mono">tan(θ) = y / x</span>
              <span className="font-mono text-sm text-neutral-100 tabular-nums">
                {tanVal === null ? 'Undefined' : tanVal.toFixed(4)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const CalculusCurveExplorer: React.FC = () => {
  const [bCoef, setBCoef] = useState(0);
  const [cCoef, setCCoef] = useState(-3);
  const [showDeriv, setShowDeriv] = useState(true);

  const f = (x: number) => x * x * x + bCoef * x * x + cCoef * x;
  const df = (x: number) => 3 * x * x + 2 * bCoef * x + cCoef;
  const d2f = (x: number) => 6 * x + 2 * bCoef;

  // 3x^2 + 2bx + c = 0 => disc = b^2 - 3c
  const disc = bCoef * bCoef - 3 * cCoef;
  const statPoints: Array<{ x: number; y: number; kind: string }> = [];
  if (disc > 1e-6) {
    const r1 = (-bCoef - Math.sqrt(disc)) / 3;
    const r2 = (-bCoef + Math.sqrt(disc)) / 3;
    statPoints.push({ x: r1, y: f(r1), kind: d2f(r1) < 0 ? 'Local Max' : 'Local Min' });
    statPoints.push({ x: r2, y: f(r2), kind: d2f(r2) < 0 ? 'Local Max' : 'Local Min' });
  } else if (Math.abs(disc) <= 1e-6) {
    const r0 = -bCoef / 3;
    statPoints.push({ x: r0, y: f(r0), kind: 'Horiz. Inflection' });
  }

  const infX = -bCoef / 3;
  const infY = f(infX);

  const W = 440;
  const H = 200;
  const padL = 32;
  const padR = 16;
  const padT = 14;
  const padB = 22;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const xMin = -3.2;
  const xMax = 3.2;
  const yMin = -8;
  const yMax = 8;

  const toX = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
  const toY = (y: number) => {
    const clamped = Math.max(yMin - 2, Math.min(yMax + 2, y));
    return padT + plotH - ((clamped - yMin) / (yMax - yMin)) * plotH;
  };

  const makePath = (fn: (x: number) => number) =>
    Array.from({ length: 81 }, (_, i) => {
      const x = xMin + (i / 80) * (xMax - xMin);
      return `${i === 0 ? 'M' : 'L'}${toX(x).toFixed(1)},${toY(fn(x)).toFixed(1)}`;
    }).join(' ');

  return (
    <div className="pt-1">
      <div className="flex items-center justify-between gap-3 mb-2.5">
        <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
          Interactive Cubic Curve, Stationary Points & f′(x) Explorer
        </div>
        <button
          type="button"
          onClick={() => setShowDeriv((v) => !v)}
          className="text-[11px] font-mono text-neutral-300 hover:text-white border border-neutral-800 bg-[#0C0C0C] px-2.5 py-1 rounded-md cursor-pointer"
        >
          {showDeriv ? 'Hide f′(x)' : 'Show f′(x)'}
        </button>
      </div>

      <div className="bg-[#121212] border border-neutral-800 rounded-xl p-4 space-y-4">
        <div className="text-xs font-mono text-neutral-300 bg-[#0A0A0A] border border-neutral-800/80 rounded-lg px-3 py-2">
          f(x) = x³ {bCoef >= 0 ? `+ ${bCoef}x²` : `− ${Math.abs(bCoef)}x²`}{' '}
          {cCoef >= 0 ? `+ ${cCoef}x` : `− ${Math.abs(cCoef)}x`}
          <span className="text-neutral-500 ml-3">
            f′(x) = 3x² {2 * bCoef >= 0 ? `+ ${2 * bCoef}x` : `− ${Math.abs(2 * bCoef)}x`}{' '}
            {cCoef >= 0 ? `+ ${cCoef}` : `− ${Math.abs(cCoef)}`}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="block space-y-1">
            <div className="flex justify-between text-xs text-neutral-400">
              <span>Coefficient b (x² term)</span>
              <span className="font-mono text-neutral-100 tabular-nums">{bCoef}</span>
            </div>
            <input
              type="range"
              min={-3}
              max={3}
              step={0.5}
              value={bCoef}
              onChange={(e) => setBCoef(Number(e.target.value))}
              className="w-full accent-neutral-200 cursor-pointer"
            />
          </label>

          <label className="block space-y-1">
            <div className="flex justify-between text-xs text-neutral-400">
              <span>Coefficient c (x term)</span>
              <span className="font-mono text-neutral-100 tabular-nums">{cCoef}</span>
            </div>
            <input
              type="range"
              min={-4}
              max={3}
              step={0.5}
              value={cCoef}
              onChange={(e) => setCCoef(Number(e.target.value))}
              className="w-full accent-neutral-200 cursor-pointer"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 border-t border-neutral-800/80 text-xs">
          {statPoints.length === 0 ? (
            <div className="sm:col-span-2 text-neutral-400">
              No stationary points (Δ = 4b² − 12c &lt; 0 — strictly increasing cubic)
            </div>
          ) : (
            statPoints.map((sp, i) => (
              <div key={i}>
                <div className="text-neutral-500">{sp.kind}</div>
                <div className="mt-0.5 font-mono text-neutral-100 tabular-nums">
                  ({sp.x.toFixed(2)}, {sp.y.toFixed(2)})
                </div>
              </div>
            ))
          )}
          <div>
            <div className="text-neutral-500">Inflection (f″ = 0)</div>
            <div className="mt-0.5 font-mono text-neutral-100 tabular-nums">
              ({infX.toFixed(2)}, {infY.toFixed(2)})
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="w-full h-auto max-h-[205px]"
            role="img"
            aria-label="Graph of cubic f(x) and quadratic derivative f'(x)"
          >
            <line x1={padL} y1={toY(0)} x2={W - padR} y2={toY(0)} stroke="#2E2E2E" strokeWidth="1" />
            <line x1={toX(0)} y1={padT} x2={toX(0)} y2={H - padB} stroke="#2E2E2E" strokeWidth="1" />

            {showDeriv && (
              <path
                d={makePath(df)}
                fill="none"
                stroke="#F59E0B"
                strokeWidth="1.4"
                strokeDasharray="4 3"
              />
            )}
            <path d={makePath(f)} fill="none" stroke="#38BDF8" strokeWidth="2.2" />

            {statPoints.map(
              (sp, i) =>
                sp.x >= xMin &&
                sp.x <= xMax && (
                  <circle
                    key={i}
                    cx={toX(sp.x)}
                    cy={toY(sp.y)}
                    r="4"
                    fill="#F5F5F5"
                    stroke="#0A0A0A"
                    strokeWidth="1.5"
                  />
                )
            )}
            {infX >= xMin && infX <= xMax && (
              <circle cx={toX(infX)} cy={toY(infY)} r="3.5" fill="#34D399" />
            )}

            <text x={padL + 6} y={padT + 10} fontSize="9" fill="#38BDF8">
              — f(x)
            </text>
            {showDeriv && (
              <text x={padL + 46} y={padT + 10} fontSize="9" fill="#F59E0B">
                -- f′(x)
              </text>
            )}
            <text x={padL + 95} y={padT + 10} fontSize="9" fill="#34D399">
              ● inflection
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
};

// Abramowitz & Stegun 7.1.26 standard normal CDF approximation
const normalCdf = (z: number): number => {
  const sign = z < 0 ? -1 : 1;
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const erf =
    1 -
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) *
      t) *
      Math.exp(-x * x);
  return 0.5 * (1 + sign * erf);
};

const NormalZScoreExplorer: React.FC = () => {
  const [mean, setMean] = useState(70);
  const [sd, setSd] = useState(10);
  const [score, setScore] = useState(82);

  const z = (score - mean) / sd;
  const pLess = normalCdf(z);
  const pGreater = 1 - pLess;

  const W = 440;
  const H = 170;
  const padL = 20;
  const padR = 20;
  const padT = 16;
  const padB = 26;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const toX = (zVal: number) => padL + ((zVal + 3.5) / 7) * plotW;
  const pdf = (zVal: number) => Math.exp(-0.5 * zVal * zVal);
  const toY = (val: number) => padT + plotH - val * plotH;

  const zClamped = Math.max(-3.5, Math.min(3.5, z));
  const curveSteps = 70;
  const curvePath = Array.from({ length: curveSteps + 1 }, (_, i) => {
    const zv = -3.5 + (i / curveSteps) * 7;
    return `${i === 0 ? 'M' : 'L'}${toX(zv).toFixed(1)},${toY(pdf(zv)).toFixed(1)}`;
  }).join(' ');

  const shadeSteps = 45;
  const shadePath = [
    `M${toX(-3.5).toFixed(1)},${toY(0).toFixed(1)}`,
    ...Array.from({ length: shadeSteps + 1 }, (_, i) => {
      const zv = -3.5 + (i / shadeSteps) * (zClamped + 3.5);
      return `L${toX(zv).toFixed(1)},${toY(pdf(zv)).toFixed(1)}`;
    }),
    `L${toX(zClamped).toFixed(1)},${toY(0).toFixed(1)} Z`,
  ].join(' ');

  return (
    <div className="pt-1">
      <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-2.5">
        Interactive Normal Distribution & z-Score Explorer
      </div>
      <div className="bg-[#121212] border border-neutral-800 rounded-xl p-4 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <label className="block space-y-1">
            <div className="flex justify-between text-xs text-neutral-400">
              <span>Mean (μ)</span>
              <span className="font-mono text-neutral-100 tabular-nums">{mean}</span>
            </div>
            <input
              type="range"
              min={40}
              max={100}
              step={1}
              value={mean}
              onChange={(e) => setMean(Number(e.target.value))}
              className="w-full accent-neutral-200 cursor-pointer"
            />
          </label>

          <label className="block space-y-1">
            <div className="flex justify-between text-xs text-neutral-400">
              <span>Std Dev (σ)</span>
              <span className="font-mono text-neutral-100 tabular-nums">{sd}</span>
            </div>
            <input
              type="range"
              min={2}
              max={20}
              step={1}
              value={sd}
              onChange={(e) => setSd(Number(e.target.value))}
              className="w-full accent-neutral-200 cursor-pointer"
            />
          </label>

          <label className="block space-y-1">
            <div className="flex justify-between text-xs text-neutral-400">
              <span>Score (x)</span>
              <span className="font-mono text-neutral-100 tabular-nums">{score}</span>
            </div>
            <input
              type="range"
              min={mean - 3 * sd}
              max={mean + 3 * sd}
              step={1}
              value={score}
              onChange={(e) => setScore(Number(e.target.value))}
              className="w-full accent-neutral-200 cursor-pointer"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t border-neutral-800/80 text-xs">
          <div>
            <div className="text-neutral-500">z-Score = (x − μ) / σ</div>
            <div className="mt-0.5 font-mono text-sm text-neutral-100 tabular-nums">
              {z >= 0 ? `+${z.toFixed(2)}` : z.toFixed(2)}
            </div>
          </div>
          <div>
            <div className="text-neutral-500">P(X ≤ {score})</div>
            <div className="mt-0.5 font-mono text-sm text-neutral-100 tabular-nums">
              {(pLess * 100).toFixed(2)}%
            </div>
          </div>
          <div>
            <div className="text-neutral-500">P(X ≥ {score})</div>
            <div className="mt-0.5 font-mono text-sm text-neutral-100 tabular-nums">
              {(pGreater * 100).toFixed(2)}%
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="w-full h-auto max-h-[180px]"
            role="img"
            aria-label="Normal distribution curve with shaded cumulative probability area up to score x"
          >
            <path d={shadePath} fill="#38BDF8" fillOpacity="0.22" />
            <line x1={padL} y1={toY(0)} x2={W - padR} y2={toY(0)} stroke="#333333" strokeWidth="1" />
            <line
              x1={toX(0)}
              y1={padT}
              x2={toX(0)}
              y2={toY(0)}
              stroke="#404040"
              strokeDasharray="3 3"
              strokeWidth="1"
            />
            <path d={curvePath} fill="none" stroke="#38BDF8" strokeWidth="2.2" />
            <line
              x1={toX(zClamped)}
              y1={padT}
              x2={toX(zClamped)}
              y2={toY(0)}
              stroke="#F5F5F5"
              strokeWidth="1.5"
            />

            {[-2, -1, 0, 1, 2].map((step) => (
              <text
                key={step}
                x={toX(step)}
                y={H - 8}
                textAnchor="middle"
                fontSize="9"
                fill="#A3A3A3"
              >
                {step === 0 ? `μ=${mean}` : `${step > 0 ? `+${step}` : step}σ`}
              </text>
            ))}
          </svg>
        </div>
      </div>
    </div>
  );
};

interface EssayModuleSample {
  id: string;
  label: string;
  thesis: string;
  topicSentence: string;
  weakAnalysis: string;
  strongAnalysis: string;
  whyStronger: string;
}

const ESSAY_SAMPLES: EssayModuleSample[] = [
  {
    id: 'human-exp',
    label: 'Common Module (Human Exp.)',
    thesis:
      'Texts reveal that emotional resilience emerges not from avoiding loss, but from confronting the paradoxical tension between isolation and shared vulnerability.',
    topicSentence:
      'Through sensory restraint and symbolic motif, the composer positions readers to question how memory mediates grief across generations.',
    weakAnalysis:
      'In the story, the author uses imagery when talking about the winter snow. This shows the characters are sad and distant from each other.',
    strongAnalysis:
      'By anchoring sparse dialogue against the recurring motif of falling snow, the narrative externalises unspoken filial alienation, inviting responders to recognise how silence paradoxically both shields and fractures intimacy.',
    whyStronger:
      'Replaces vague technique-spotting ("uses imagery... shows they are sad") with integrated quote/form mechanics, active analytical verbs ("externalises", "inviting"), and explicit conceptual link to paradox.',
  },
  {
    id: 'mod-a',
    label: 'Mod A (Language & Identity)',
    thesis:
      'Language operates simultaneously as a vessel of cultural continuity and an instrument of social exclusion, compelling individuals to negotiate hybrid identities.',
    topicSentence:
      'Polyphonic dialogue and shifting register expose how second-generation speakers resist monolithic cultural stereotypes.',
    weakAnalysis:
      'The character speaks two languages and uses slang. This technique shows that culture and identity are important themes in the text.',
    strongAnalysis:
      'Code-switching between formal English syntax and intimate vernacular idioms dramatises the speaker’s dual allegiance, disrupting dominant cultural assumptions by proving identity is fluid rather than fixed.',
    whyStronger:
      'Names the precise linguistic device (code-switching, syntax/vernacular shift), ties it to audience/cultural assumptions, and avoids empty filler ("important themes").',
  },
  {
    id: 'mod-b',
    label: 'Mod B (Close Study)',
    thesis:
      'The text’s enduring literary value lies in its deliberate subversion of genre conventions, forcing responders to interrogate rather than passively consume the narrative.',
    topicSentence:
      'Fragmented chronology and dramatic irony destabilise surface appearances, revealing the psychological cost of self-deception.',
    weakAnalysis:
      'Shakespeare uses dramatic irony in the scene where Hero is accused. The audience knows she is innocent which makes the play dramatic.',
    strongAnalysis:
      'Shakespeare’s sustained dramatic irony fractures Claudio’s public rhetoric of honour, exposing patriarchal gullibility and positioning modern audiences to critique performative masculinity within comic conventions.',
    whyStronger:
      'Analyses how the dramatic form actively critiques values and shifts responder perspective rather than merely recounting plot.',
  },
];

const EssayArchitectExplorer: React.FC = () => {
  const [moduleId, setModuleId] = useState<string>('human-exp');
  const [showStrong, setShowStrong] = useState<boolean>(true);
  const active = ESSAY_SAMPLES.find((m) => m.id === moduleId) ?? ESSAY_SAMPLES[0];

  return (
    <div className="pt-1">
      <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-2.5">
        Interactive Analytical Paragraph & Thesis Architect
      </div>
      <div className="bg-[#121212] border border-neutral-800 rounded-xl p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {ESSAY_SAMPLES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setModuleId(item.id)}
                className={`px-3 py-1.5 text-xs rounded-lg border transition-colors cursor-pointer ${
                  item.id === active.id
                    ? 'bg-neutral-100 text-neutral-950 border-neutral-100 font-medium'
                    : 'bg-[#0C0C0C] text-neutral-400 border-neutral-800 hover:text-neutral-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 p-1 bg-[#0A0A0A] border border-neutral-800 rounded-lg">
            <button
              type="button"
              onClick={() => setShowStrong(false)}
              className={`px-2.5 py-1 text-[11px] rounded-md cursor-pointer ${
                !showStrong ? 'bg-neutral-100 text-neutral-950 font-medium' : 'text-neutral-400'
              }`}
            >
              Plot Recount (Band 3)
            </button>
            <button
              type="button"
              onClick={() => setShowStrong(true)}
              className={`px-2.5 py-1 text-[11px] rounded-md cursor-pointer ${
                showStrong ? 'bg-neutral-100 text-neutral-950 font-medium' : 'text-neutral-400'
              }`}
            >
              Conceptual Analysis (Band 6)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
          <div className="bg-[#0C0C0C] border border-neutral-800/80 rounded-lg p-3">
            <div className="text-[11px] font-mono text-neutral-500">1. Conceptual Thesis</div>
            <p className="mt-1 text-neutral-200 leading-relaxed">{active.thesis}</p>
          </div>
          <div className="bg-[#0C0C0C] border border-neutral-800/80 rounded-lg p-3">
            <div className="text-[11px] font-mono text-neutral-500">2. Topic Sentence (Concept + Form)</div>
            <p className="mt-1 text-neutral-200 leading-relaxed">{active.topicSentence}</p>
          </div>
        </div>

        <div className="bg-[#0A0A0A] border border-neutral-800 rounded-lg p-3.5 space-y-2 text-xs">
          <div className="text-[11px] font-mono text-neutral-500">
            {showStrong ? '3. Upgraded Evidence + Effect + Link' : '3. Common Weak Sentence (Avoid)'}
          </div>
          <p className="text-[13px] text-neutral-100 leading-relaxed">
            {showStrong ? active.strongAnalysis : active.weakAnalysis}
          </p>
          <div className="pt-2 border-t border-neutral-800/80 text-neutral-400 leading-relaxed">
            <span className="text-neutral-300 font-medium">Marker Feedback: </span>
            {active.whyStronger}
          </div>
        </div>
      </div>
    </div>
  );
};

interface CraftModeInfo {
  id: string;
  label: string;
  purpose: string;
  structure: string;
  devices: string[];
  sampleSnippet: string;
  reflectionTip: string;
}

const CRAFT_MODES: CraftModeInfo[] = [
  {
    id: 'imaginative',
    label: 'Imaginative',
    purpose: 'Evoke emotional truth and explore perspective through scene, character, and sensory world-building ("show, don’t tell").',
    structure: 'In media res hook → escalating internal/external tension → turning point or motif resonance (avoid rushed twist endings).',
    devices: ['Extended metaphor / motif', 'Focalised narration (1st or close 3rd)', 'Varied syntax pacing (parataxis vs periodic)', 'Sensory imagery'],
    sampleSnippet:
      'The kettle clicked off before she reached the sink, leaving only the hum of the fridge and three unanswered envelopes stacked beside his keys.',
    reflectionTip: 'Explain WHY you chose a specific narrative voice or motif to mirror an idea from your stimulus or prescribed text.',
  },
  {
    id: 'discursive',
    label: 'Discursive',
    purpose: 'Explore an idea from multiple nuanced angles without forcing a dogmatic single conclusion.',
    structure: 'Personal anecdote or cultural observation → shifting perspectives & literary allusions → open-ended synthesis.',
    devices: ['Conversational persona & ironic wit', 'Rhetorical questions', 'Allusions & anecdotes', 'Balanced counter-perspectives'],
    sampleSnippet:
      'We curate our digital bookshelves with the precision of museum archivists, yet rarely pause to ask which version of ourselves we are trying to convince.',
    reflectionTip: 'Justify how your structural shifts and conversational tone invite reflection rather than lecturing the audience.',
  },
  {
    id: 'persuasive',
    label: 'Persuasive',
    purpose: 'Convince a defined audience to adopt a position or take action using logos, ethos, and pathos.',
    structure: 'Exigence hook → clear contention → escalating evidence + counterargument rebuttal → memorable call to action.',
    devices: ['Inclusive pronouns ("we", "our")', 'Anaphora & tricolon', 'Empirical/anecdotal evidence', 'Concession & refutation'],
    sampleSnippet:
      'When every algorithmic feed rewards outrage over nuance, media literacy stops being a classroom elective—it becomes civic self-defence.',
    reflectionTip: 'Identify your intended audience/context (e.g., youth forum speech) and explain how rhetorical cadence builds ethos and urgency.',
  },
  {
    id: 'reflective',
    label: 'Reflective',
    purpose: 'Critically evaluate your own compositional choices, explaining how language features shaped intended meaning.',
    structure: 'State concept & audience → quote your own piece directly → name language device → analyse intended effect + influence from mentor texts.',
    devices: ['First-person evaluative voice', 'Accurate literary metalanguage', 'Direct self-quotation', 'Intertextual comparison'],
    sampleSnippet:
      'By opening in media res with the parataxis "three unanswered envelopes", I aimed to echo Au’s understated emotional restraint and signal unspoken domestic estrangement.',
    reflectionTip: 'Never merely summarise your story plot; pair EVERY self-quote with a named technique and its intended impact on the reader.',
  },
];

const CraftModesExplorer: React.FC = () => {
  const [modeId, setModeId] = useState<string>('discursive');
  const active = CRAFT_MODES.find((m) => m.id === modeId) ?? CRAFT_MODES[0];

  return (
    <div className="pt-1">
      <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-2.5">
        Interactive Craft of Writing Text-Type Explorer
      </div>
      <div className="bg-[#121212] border border-neutral-800 rounded-xl p-4 space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {CRAFT_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setModeId(m.id)}
              className={`px-3 py-1.5 text-xs rounded-lg border transition-colors cursor-pointer ${
                m.id === active.id
                  ? 'bg-neutral-100 text-neutral-950 border-neutral-100 font-medium'
                  : 'bg-[#0C0C0C] text-neutral-400 border-neutral-800 hover:text-neutral-100'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="bg-[#0C0C0C] border border-neutral-800/80 rounded-lg p-3 space-y-1.5">
            <div className="text-[11px] font-mono text-neutral-500">Purpose & Architecture</div>
            <p className="text-neutral-200 leading-relaxed">{active.purpose}</p>
            <p className="text-neutral-400 leading-relaxed pt-1 border-t border-neutral-800/70">
              <span className="text-neutral-300 font-medium">Structure: </span>
              {active.structure}
            </p>
          </div>

          <div className="bg-[#0C0C0C] border border-neutral-800/80 rounded-lg p-3 space-y-1.5">
            <div className="text-[11px] font-mono text-neutral-500">Signature Language Devices</div>
            <ul className="space-y-1 text-neutral-300">
              {active.devices.map((d) => (
                <li key={d} className="flex items-start gap-2">
                  <span className="text-neutral-500">•</span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-[#0A0A0A] border border-neutral-800 rounded-lg p-3.5 space-y-2 text-xs">
          <div className="text-[11px] font-mono text-neutral-500">Model Opening / Line</div>
          <p className="text-[13px] italic text-neutral-100 leading-relaxed">
            “{active.sampleSnippet}”
          </p>
          <div className="pt-2 border-t border-neutral-800/80 text-neutral-400 leading-relaxed">
            <span className="text-neutral-300 font-medium">Part (b) Reflection Strategy: </span>
            {active.reflectionTip}
          </div>
        </div>
      </div>
    </div>
  );
};

export const NoteWidget: React.FC<{ type: NoteWidgetType }> = ({ type }) => {
  switch (type) {
    case 'break-even':
      return <BreakEvenCalculator />;
    case 'financial-ratios':
      return <FinancialRatiosCalculator />;
    case 'court-hierarchy':
      return <CourtHierarchyExplorer />;
    case 'risk-matrix':
      return <RiskMatrixExplorer />;
    case 'sql-sandbox':
      return <SqlRelationalExplorer />;
    case 'expert-system':
      return <ExpertSystemTracer />;
    case 'projectile-motion':
      return <ProjectileMotionSimulator />;
    case 'snell-optics':
      return <SnellOpticsSimulator />;
    case 'special-relativity':
      return <SpecialRelativitySimulator />;
    case 'trig-unit-circle':
      return <TrigUnitCircleExplorer />;
    case 'calculus-curve':
      return <CalculusCurveExplorer />;
    case 'normal-zscore':
      return <NormalZScoreExplorer />;
    case 'essay-architect':
      return <EssayArchitectExplorer />;
    case 'craft-modes':
      return <CraftModesExplorer />;
  }
};
