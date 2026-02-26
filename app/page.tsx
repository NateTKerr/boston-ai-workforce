'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import {
  Calculator,
  HardHat,
  Scale,
  FlaskConical,
  Palette,
  Heart,
  X,
  TrendingUp,
  Zap,
} from 'lucide-react';

// ─── Animated Counter Component ─────────────────────────────────────────────
function AnimatedCounter({ target, prefix = '', suffix = '', duration = 2000 }: {
  target: string;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const [display, setDisplay] = useState(prefix + '0' + suffix);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const numMatch = target.match(/[\d,.]+/);
          if (!numMatch) {
            setDisplay(prefix + target + suffix);
            return;
          }
          const numStr = numMatch[0];
          const hasComma = numStr.includes(',');
          const num = parseFloat(numStr.replace(/,/g, ''));
          const startTime = performance.now();

          const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(num * eased);
            const formatted = hasComma ? current.toLocaleString() : current.toString();
            setDisplay(prefix + target.replace(numStr, formatted) + suffix);
            if (progress < 1) requestAnimationFrame(animate);
            else setDisplay(prefix + target + suffix);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, prefix, suffix, duration]);

  return <div ref={ref}>{display}</div>;
}

// ─── Progress Bar with Animation ────────────────────────────────────────────
function AnimatedProgressBar({ value, animate }: { value: number; animate: boolean }) {
  const cappedValue = Math.min(value, 100);
  return (
    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
      <div
        className="bg-[#4FD1C5] h-3 rounded-full transition-all ease-out"
        style={{
          width: animate ? `${cappedValue}%` : '0%',
          transitionDuration: '1.2s',
        }}
      />
    </div>
  );
}

// ─── Types ──────────────────────────────────────────────────────────────────
interface TaskTransform {
  task: string;
  before: string;
  after: string;
  timeSavings: number;
  source: string;
}

interface Industry {
  id: string;
  name: string;
  icon: 'calculator' | 'hardhat' | 'scale' | 'flask' | 'palette' | 'heart';
  hookStat: string;
  hire: string;
  beforeAfter: TaskTransform[];
  multiplierEffect: string;
  bottomLine: { metric: string; source: string }[];
}

// ─── Icon Map ───────────────────────────────────────────────────────────────
const iconMap = {
  calculator: Calculator,
  hardhat: HardHat,
  scale: Scale,
  flask: FlaskConical,
  palette: Palette,
  heart: Heart,
};

// ─── Industry Data (Research-Backed) ────────────────────────────────────────
const industries: Industry[] = [
  {
    id: 'accounting',
    name: 'Small Accounting & Tax Firm',
    icon: 'calculator',
    hookStat: '90%+ reduction in document analysis time',
    hire: 'Maya, 21, a Roxbury native and City Year alumna with one year of applied AI training through UMass Applied AI Institute, joins a 4-person tax firm in Dorchester at $34K. She has no CPA credential and no tax law expertise — but she can orchestrate LLM workflows, build no-code automation pipelines, and deploy AI-driven document processing systems that transform how the firm operates.',
    beforeAfter: [
      {
        task: 'Contract & Document Review',
        before: '4-6 hours manually parsing contracts, cross-referencing templates, extracting key clauses',
        after: 'AI agent ingests contracts, identifies deviations, generates flagged summary reports in 15 minutes',
        timeSavings: 96,
        source: 'Source: MindStudio, 2026',
      },
      {
        task: 'Financial Due Diligence',
        before: '3-5 days extracting data from 10-K filings, corporate records, and regulatory documents',
        after: 'Automated pipeline synthesizes financial data into comprehensive risk profiles in 2 hours',
        timeSavings: 95,
        source: 'Source: MindStudio, 2026',
      },
      {
        task: 'Invoice Processing & AP',
        before: '2 hours/day of manual data entry, matching invoices to purchase orders',
        after: 'AI-driven OCR scans invoices, auto-matches to POs, triggers approval workflows — fully automated',
        timeSavings: 100,
        source: 'Source: 1Office, 2026',
      },
      {
        task: 'Cash Flow & Trend Reporting',
        before: '5 hours/month compiling raw financial data into reports',
        after: 'Copilot in Excel generates trend summaries and predictive cash flow visualizations in 20 minutes',
        timeSavings: 93,
        source: 'Source: Your IT Department, 2026',
      },
    ],
    multiplierEffect: 'A seasoned CPA needs to determine a new client\u2019s eligibility for the R&D tax credit. Traditionally, a junior associate would spend days manually cross-referencing financials against dense regulatory codes. Maya deploys an AI assistant integrated with authoritative tax databases to automate the evaluation, calculate the estimated tax impact, and generate a draft proposal. The senior CPA is entirely unblocked from the foundational research phase, instantly reviewing citations and presenting findings to the client \u2014 accelerating the revenue cycle by days.',
    bottomLine: [
      { metric: '32% increase in revenue potential without proportional headcount expansion', source: 'Source: MindStudio, 2026' },
      { metric: '15-20 hours reclaimed per employee per week', source: 'Source: MindStudio, 2026' },
      { metric: 'Firm pipeline capacity expands from 10-20% to 70-90%', source: 'Source: MindStudio, 2026' },
    ],
  },
  {
    id: 'construction',
    name: 'Construction & Trades Company',
    icon: 'hardhat',
    hookStat: 'Zoning analysis compressed from 12 hours to 20 minutes',
    hire: 'Carlos, 20, a Chelsea resident and City Year alumnus, starts at a 12-person general contractor in Revere at $36K. He has no engineering degree and no construction license \u2014 but his year of applied AI training means he can deploy RAG-based compliance tools, build voice-to-text field reporting systems, and orchestrate computer vision workflows that keep projects moving.',
    beforeAfter: [
      {
        task: 'Zoning & Code Analysis',
        before: '12 hours manually cross-referencing 400-page municipal codes, zoning overlays, and site plans',
        after: 'RAG-based AI tool (Civils.ai) extracts setback, height, and parking requirements with exact citations in 20 minutes',
        timeSavings: 97,
        source: 'Source: Civils.ai / AI for Architects, 2026',
      },
      {
        task: 'Submittal Log Generation',
        before: '2 days manually reading dense specification books to identify required material submittals',
        after: 'AI document processing scans specs, auto-identifies submittals, generates tracking logs in 1 hour',
        timeSavings: 94,
        source: 'Source: Autodesk Construction Cloud, 2026',
      },
      {
        task: 'Progress & Safety Reporting',
        before: '1 day/week of manual site walks, photo documentation, and report writing',
        after: 'Computer vision AI processes daily site photos/drone footage, auto-calculates percent-complete against BIM model',
        timeSavings: 100,
        source: 'Source: Wrike / AEC Industry, 2026',
      },
      {
        task: 'Field Daily Logs',
        before: 'Superintendents write sparse, unhelpful end-of-day reports they despise',
        after: 'Custom voice-to-text AI agent: staff dictate notes on-site, AI categorizes into Safety/Quality/Schedule metrics automatically',
        timeSavings: 85,
        source: 'Source: Taazaa, 2026',
      },
    ],
    multiplierEffect: 'A senior architect is preparing to design a mixed-use commercial development but cannot draw a single line until municipal zoning constraints are fully mapped \u2014 traditionally days of reading contradictory regulations. Carlos uses an AI compliance tool to ingest the local zoning code and instantly generates a comprehensive report detailing floor area ratios, historic district overlays, and transition requirements. The senior architect is entirely unblocked, bypassing the administrative research phase to immediately commence high-value, billable spatial design.',
    bottomLine: [
      { metric: '30% higher volume of concurrent projects without straining resources', source: 'Source: Autodesk Construction Cloud, 2026' },
      { metric: 'Revenue-per-project-manager ratio scales upward as AI absorbs administrative load', source: 'Source: Wrike, 2026' },
      { metric: 'Preconstruction and estimating phases compressed from weeks to hours', source: 'Source: NetSuite / Autodesk, 2026' },
    ],
  },
  {
    id: 'law',
    name: 'Boutique Law or Consulting Firm',
    icon: 'scale',
    hookStat: 'M&A due diligence: 3-5 days compressed to 2 hours',
    hire: 'Priya, 22, a Somerville resident and City Year alumna, joins a 6-person boutique consulting firm in the Financial District at $38K. She has no JD, no MBA, and no deep domain expertise \u2014 but her year of applied AI training means she can deploy agentic document-parsing workflows, build RAG-powered knowledge bases, and orchestrate multi-step research pipelines that fundamentally alter the firm\u2019s leverage model.',
    beforeAfter: [
      {
        task: 'Contract & Document Review',
        before: '4-6 hours manually parsing contracts, extracting key clauses, identifying compliance risks',
        after: 'AI agent ingests contracts, cross-references firm templates, flags deviations, generates summary reports in 15 minutes',
        timeSavings: 96,
        source: 'Source: MindStudio, 2026',
      },
      {
        task: 'M&A Due Diligence Research',
        before: '3-5 days extracting unstructured financial data from 10-K filings and regulatory documents',
        after: 'Automated pipeline builds comprehensive risk profiles from corporate records in 2 hours',
        timeSavings: 95,
        source: 'Source: MindStudio, 2026',
      },
      {
        task: 'Routine Deliverable Generation',
        before: '6 hours formatting synthesized data into standardized presentation decks and reports',
        after: 'Generative AI orchestrates data into firm-branded deliverables in 45 minutes',
        timeSavings: 88,
        source: 'Source: MindStudio, 2026',
      },
      {
        task: 'Internal Knowledge Query Bot',
        before: 'Senior staff interrupted 5-10 times daily for historical case precedent and institutional knowledge',
        after: 'Natural-language query bot trained on firm\u2019s historical data provides instant retrieval without interrupting senior staff',
        timeSavings: 90,
        source: 'Source: MindStudio, 2026',
      },
    ],
    multiplierEffect: 'During a complex M&A transaction, a senior partner is typically paralyzed \u2014 waiting for junior teams to manually review thousands of pages of corporate records before negotiations can begin. Priya deploys an agentic document-parsing tool to instantly analyze financial statements and regulatory filings, automatically flagging high-risk compliance issues. The senior partner receives a synthesized risk profile immediately, unblocking them to begin high-stakes negotiations and strategic structuring days ahead of the traditional schedule.',
    bottomLine: [
      { metric: '32% increase in revenue potential through expanded pipeline capacity', source: 'Source: MindStudio, 2026' },
      { metric: '87.5% reduction in formatting and structural labor on deliverables', source: 'Source: MindStudio, 2026' },
      { metric: '15-20 hours reclaimed weekly per employee for strategic billable work', source: 'Source: MindStudio, 2026' },
    ],
  },
  {
    id: 'biotech',
    name: 'Biotech Startup / Contract Lab',
    icon: 'flask',
    hookStat: 'Experiment setup: 3 hours compressed to 5 minutes',
    hire: 'Jaylen, 21, a Mattapan native and City Year alumnus, starts as a Digital Lab Tech at a 15-person contract research organization in Cambridge at $35K. He has no biology degree and no bench science background \u2014 but his year of applied AI training means he can build no-code ETL pipelines, manage Electronic Lab Notebooks, and deploy machine learning tools that keep data flowing and scientists unblocked.',
    beforeAfter: [
      {
        task: 'Experiment Setup & Scaling',
        before: '3 hours manually creating experiments, selecting templates, and entering input parameters',
        after: 'AI infers optimal experiment scale from historical data, auto-selects templates, pre-populates ELN in 5 minutes',
        timeSavings: 97,
        source: 'Source: Excelra, 2026',
      },
      {
        task: 'Data Harmonization',
        before: 'Days of manually copy-pasting CSV files from diverse instrument outputs (mass spec, etc.)',
        after: 'No-code ETL pipelines automatically ingest, structure, and load instrument data to cloud lake in real-time',
        timeSavings: 99,
        source: 'Source: AWS Life Sciences, 2026',
      },
      {
        task: 'Protocol & SOP Generation',
        before: '1 week compiling equipment manuals and safety literature into Standard Operating Procedures',
        after: 'RAG system cross-references manuals and safety data to synthesize accurate SOPs in 2 hours',
        timeSavings: 97,
        source: 'Source: IEEE Access, 2026',
      },
      {
        task: 'Metadata Cataloging',
        before: 'Senior scientists waste hours searching for past experimental results across fragmented naming conventions',
        after: 'Automated pipeline tags every instrument file with searchable keywords (cell line, reagent batch, operator) and routes to centralized dashboard',
        timeSavings: 95,
        source: 'Source: AWS Life Sciences, 2026',
      },
    ],
    multiplierEffect: 'A senior biochemist is attempting to optimize a high-throughput screening assay for a new drug candidate but is buried in the statistical noise of dozens of previous suboptimal runs. Jaylen uses a machine learning tool to ingest and analyze the historical assay data. The AI identifies hidden multidimensional patterns and mathematically recommends optimal reagent concentrations for the next iteration. The senior scientist is completely unblocked from performing tedious statistical modeling and can immediately approve and execute the optimized experiment \u2014 accelerating the discovery timeline.',
    bottomLine: [
      { metric: '40%+ improvement in overall laboratory efficiency', source: 'Source: Research.com, 2026' },
      { metric: 'Drug discovery and testing pipeline accelerated without expanding physical footprint', source: 'Source: Lab Manager, 2026' },
      { metric: 'Costly reagent waste prevented through AI-driven predictive accuracy', source: 'Source: Excelra, 2026' },
    ],
  },
  {
    id: 'creative',
    name: 'Creative or Marketing Agency',
    icon: 'palette',
    hookStat: 'Asset tagging: 8 hours compressed to 15 minutes',
    hire: 'Aisha, 19, an East Boston resident and City Year alumna, starts as a Media Coordinator at a 10-person creative agency in the Seaport at $32K. She has no design degree and no production background \u2014 but her year of applied AI training means she can deploy computer vision DAM systems, build automated trafficking workflows, and orchestrate multi-channel content pipelines that free the creative team for strategy.',
    beforeAfter: [
      {
        task: 'Metadata Tagging & Cataloging',
        before: '8 hours manually logging video/image uploads, naming files, creating searchable archives',
        after: 'Computer vision AI auto-tags faces, objects, scenes, spoken dialogue, and hex colors in 15 minutes',
        timeSavings: 97,
        source: 'Source: Adobe / Iconik, 2026',
      },
      {
        task: 'Multi-Channel Formatting',
        before: '5 hours manually resizing, cropping, and exporting assets for 20+ social platform dimensions',
        after: 'Generative AI agents auto-resize and optimize master assets for all platforms in 10 minutes',
        timeSavings: 97,
        source: 'Source: Imagine.Art, 2026',
      },
      {
        task: 'Ad Trafficking & QA',
        before: '2 days manually parsing insertion orders, testing click-through URLs, verifying platform specs',
        after: 'Automated systems verify formatting, test URLs, and upload creative parameters to ad server in 2 hours',
        timeSavings: 92,
        source: 'Source: Jiffy.ai, 2026',
      },
      {
        task: 'Client Feedback Synthesis',
        before: 'Hours deciphering chaotic, contradictory client email feedback and manually applying changes',
        after: 'AI agent synthesizes comments, identifies consensus directives, flags contradictions, applies baseline technical adjustments',
        timeSavings: 80,
        source: 'Source: MTM Video, 2026',
      },
    ],
    multiplierEffect: 'A Creative Director is conceptualizing a high-budget global campaign and needs to review all past B-roll footage featuring specific atmospheric lighting, demographics, and urban settings. Without AI, the director would be stalled for days while someone manually scrubs hard drives. Aisha executes a semantic visual search through the AI-tagged DAM \u2014 "Neon dusk minimalism, urban environments, smiling subjects" \u2014 curating a timestamped mood board in minutes. The Creative Director is entirely unblocked, maintaining their creative flow state and moving straight into storyboarding.',
    bottomLine: [
      { metric: '50-90% reduction in campaign turnaround times', source: 'Source: Jiffy.ai, 2026' },
      { metric: 'Up to 10x client load capacity without hiring additional editors', source: 'Source: SME Strategy, 2026' },
      { metric: '20-30% ROI increase per project through improved unit economics', source: 'Source: Prodia, 2026' },
    ],
  },
  {
    id: 'nonprofit',
    name: 'Nonprofit or Community Organization',
    icon: 'heart',
    hookStat: 'Client intake: 3 hours/day compressed to 15 minutes',
    hire: 'Destiny, 20, a Dorchester native and City Year alumna, starts as a Case Coordinator at a 8-person community nonprofit in Roxbury at $30K. She has no MSW and no clinical background \u2014 but her year of applied AI training means she can build HIPAA-compliant transcription workflows, deploy predictive analytics for at-risk identification, and automate the administrative burden that keeps counselors from their mission.',
    beforeAfter: [
      {
        task: 'Client Intake & Data Entry',
        before: '3 hours/day manually entering demographic and historical data from paper intake forms',
        after: 'AI-powered OCR extracts, categorizes, and auto-populates the CRM from uploaded forms in 15 minutes/day',
        timeSavings: 92,
        source: 'Source: Total eBiz Solutions, 2026',
      },
      {
        task: 'Resource & Volunteer Scheduling',
        before: '4 hours/week manually matching client needs, geographic proximity, and volunteer availability',
        after: 'Smart algorithms auto-generate optimal visitation schedules with zero double-booking',
        timeSavings: 100,
        source: 'Source: Total eBiz Solutions, 2026',
      },
      {
        task: 'Counseling Transcription & Logging',
        before: '1 hour per session manually writing up counseling notes after each meeting',
        after: 'HIPAA-compliant AI transcribes in real-time, synthesizes key action items and sentiment in 5 minutes',
        timeSavings: 92,
        source: 'Source: Total eBiz Solutions, 2026',
      },
      {
        task: 'Grant Data Aggregation',
        before: 'Days manually pulling a year\u2019s worth of disparate success metrics for grant proposals',
        after: 'AI agent queries entire database, synthesizes client outcomes and demographic reach into structured first draft',
        timeSavings: 90,
        source: 'Source: VirtualWorkforce.ai, 2026',
      },
    ],
    multiplierEffect: 'A nonprofit shelter serves thousands of individuals, making it nearly impossible for staff to identify when a quiet client is spiraling toward crisis. Destiny uses the CRM\u2019s AI predictive analytics module to analyze historical engagement drop-offs, missed appointments, and behavioral trends. The AI flags a specific youth profile as high-risk for relapse or housing displacement. She immediately escalates the synthesized risk profile to the Senior Clinical Counselor \u2014 who, unblocked from the impossible task of finding the needle in the haystack, can deploy a targeted, life-saving intervention. Meanwhile, the Program Director needs a critical grant proposal but lacks time to aggregate metrics. Destiny\u2019s AI instantly synthesizes a year of outcomes into a data-rich first draft, unblocking the director to focus on the strategic narrative that secures funding.',
    bottomLine: [
      { metric: '25%+ increase in operational efficiency and accelerated crisis response', source: 'Source: LiveImpact, 2026' },
      { metric: '15-30% increase in returning donor rates through AI-personalized outreach', source: 'Source: Social Targeter, 2026' },
      { metric: '$4-8 return per philanthropic dollar invested in AI training', source: 'Source: City Year / ICF Analysis, 2026' },
    ],
  },
];

// ─── Main Component ─────────────────────────────────────────────────────────
export default function Home() {
  const [selectedIndustry, setSelectedIndustry] = useState<Industry | null>(null);
  const [modalAnimated, setModalAnimated] = useState(false);

  const openModal = useCallback((industry: Industry) => {
    setSelectedIndustry(industry);
    setModalAnimated(false);
    setTimeout(() => setModalAnimated(true), 100);
  }, []);

  const closeModal = useCallback(() => {
    setSelectedIndustry(null);
    setModalAnimated(false);
  }, []);

  // Close on Escape
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [closeModal]);

  // Lock body scroll when modal open
  useEffect(() => {
    if (selectedIndustry) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [selectedIndustry]);

  const renderIcon = (iconKey: Industry['icon'], size: number = 40) => {
    const IconComponent = iconMap[iconKey];
    return <IconComponent size={size} strokeWidth={1.5} />;
  };

  return (
    <div className="min-h-screen bg-[#F7FAFC]">
      {/* ═══ Hero Section ═══ */}
      <section className="relative bg-[#0A192F] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(rgba(79, 209, 197, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(79, 209, 197, 0.1) 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-36">
          <div className="max-w-4xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light leading-tight mb-12 tracking-tight">
              Over half of Boston&apos;s workforce is employed by companies with fewer than 20 people.{' '}
              <span className="text-[#4FD1C5]">These businesses can&apos;t afford AI consultants.</span>{' '}
              But what if the next hire walking through their door already knew how?
            </h1>

            <div className="bg-white/5 backdrop-blur-sm border border-[#4FD1C5]/20 rounded-lg p-8 sm:p-10 mb-10">
              <div className="text-[#4FD1C5] text-7xl sm:text-8xl font-bold mb-4">
                <AnimatedCounter target="1.4x - 2.3x" />
              </div>
              <div className="text-2xl sm:text-3xl font-light mb-3">Value Multiplier for AI-Ready Hires</div>
              <div className="text-sm text-gray-300">Source: BCG/Harvard Business School &amp; NBER Research (Brynjolfsson, Li &amp; Raymond, <em>QJE</em>)</div>
            </div>

            <div className="prose prose-lg prose-invert max-w-none space-y-4 text-gray-300 leading-relaxed">
              <p>
                Boston&apos;s economy runs on small and medium enterprises. Massachusetts has <strong>722,819 small businesses</strong> (99.5% of all firms),
                employing 1.4 million workers. Yet these firms face a structural AI adoption gap:
                while 58% of SMEs nationally now use generative AI, <strong>40% cite lack of in-house expertise as the primary barrier</strong>,
                and 82% of the smallest firms believe AI &ldquo;isn&apos;t applicable&rdquo; to their operations.
              </p>
              <p>
                An AI-trained entry-level hire fundamentally alters SME unit economics&mdash;not by replacing workers, but by amplifying
                productivity on existing tasks. Research shows AI benefits <strong>the least experienced workers the most</strong>:
                a 43% performance improvement for lower performers (BCG/Harvard), 34% productivity gains for novices (NBER/<em>QJE</em>),
                and a 4x compression of the experience curve.
              </p>
              <p>
                This isn&apos;t about technology. It&apos;s about <strong>economic infrastructure</strong>&mdash;converting philanthropic dollars
                into measurable regional returns by seeding AI adoption across Boston&apos;s SME base, one hire at a time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ Industry Grid ═══ */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-20 sm:py-28">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-light text-[#0A192F] mb-6 tracking-tight">
            Where AI-Ready Talent Creates Value
          </h2>
          <p className="text-xl text-[#4A5568] max-w-3xl mx-auto">
            Six industry clusters where entry-level AI proficiency generates immediate, measurable economic impact.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry, index) => (
            <button
              key={industry.id}
              onClick={() => openModal(industry)}
              className={`group relative bg-white rounded-lg p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-[#4FD1C5] text-left cursor-pointer transform hover:-translate-y-1 animate-fade-in-up animation-delay-${(index + 1) * 100}`}
            >
              <div className="text-[#4FD1C5] mb-6 opacity-80 group-hover:scale-110 transition-transform duration-300">
                {renderIcon(industry.icon, 48)}
              </div>
              <h3 className="text-xl font-semibold text-[#0A192F] mb-4 leading-tight">
                {industry.name}
              </h3>
              <div className="text-[#4FD1C5] font-medium text-lg mb-2">
                {industry.hookStat}
              </div>
              <div className="text-sm text-[#4A5568] mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Click to explore &rarr;
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ═══ Case Study Modal ═══ */}
      {selectedIndustry && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-start justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}
        >
          <div className="bg-white rounded-xl max-w-5xl w-full my-8 shadow-2xl animate-fade-in-up" style={{ animationDuration: '0.3s', animationFillMode: 'forwards' }}>
            {/* Modal Header */}
            <div className="sticky top-0 bg-[#0A192F] text-white p-6 sm:p-8 rounded-t-xl z-10">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-[#4FD1C5] mb-4">{renderIcon(selectedIndustry.icon, 48)}</div>
                  <h2 className="text-3xl sm:text-4xl font-light mb-3">{selectedIndustry.name}</h2>
                  <div className="text-[#4FD1C5] text-xl font-medium">{selectedIndustry.hookStat}</div>
                </div>
                <button
                  onClick={closeModal}
                  className="text-white/70 hover:text-white transition-colors ml-4 p-1"
                  aria-label="Close"
                >
                  <X size={28} />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8 lg:p-10 space-y-10">
              {/* ── The Hire ── */}
              <div>
                <h3 className="text-2xl font-semibold text-[#0A192F] mb-4 flex items-center">
                  <span className="w-2 h-8 bg-[#4FD1C5] mr-3 rounded-full"></span>
                  The Hire
                </h3>
                <p className="text-lg text-[#4A5568] leading-relaxed">
                  {selectedIndustry.hire}
                </p>
              </div>

              {/* ── A Day in the Life ── */}
              <div>
                <h3 className="text-2xl font-semibold text-[#0A192F] mb-6 flex items-center">
                  <span className="w-2 h-8 bg-[#4FD1C5] mr-3 rounded-full"></span>
                  A Day in the Life: Before &amp; After
                </h3>
                <div className="space-y-6">
                  {selectedIndustry.beforeAfter.map((task, idx) => (
                    <div key={idx} className="border border-gray-200 rounded-lg overflow-hidden">
                      <div className="font-semibold text-[#0A192F] text-lg p-5 pb-3 bg-gray-50">{task.task}</div>
                      <div className="grid md:grid-cols-2">
                        {/* Before Column */}
                        <div className="p-5 bg-red-50/60 border-r border-gray-200">
                          <div className="text-sm font-semibold text-red-700/80 mb-2 uppercase tracking-wide">Before AI</div>
                          <div className="text-[#0A192F] text-sm leading-relaxed">{task.before}</div>
                        </div>
                        {/* After Column */}
                        <div className="p-5 bg-teal-50/60">
                          <div className="text-sm font-semibold text-teal-700/80 mb-2 uppercase tracking-wide">After AI</div>
                          <div className="text-[#0A192F] text-sm leading-relaxed">{task.after}</div>
                        </div>
                      </div>
                      <div className="px-5 py-4 bg-gray-50 border-t border-gray-200">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-[#4A5568]">Time Savings</span>
                          <span className="text-sm font-bold text-[#4FD1C5]">{task.timeSavings}%</span>
                        </div>
                        <AnimatedProgressBar value={task.timeSavings} animate={modalAnimated} />
                        <div className="text-xs text-gray-400 mt-2 italic">{task.source}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* ── The Multiplier Effect ── */}
              <div>
                <h3 className="text-2xl font-semibold text-[#0A192F] mb-4 flex items-center">
                  <span className="w-2 h-8 bg-[#4FD1C5] mr-3 rounded-full"></span>
                  <TrendingUp size={24} className="mr-2 text-[#4FD1C5]" />
                  The Multiplier Effect
                </h3>
                <div className="bg-gradient-to-r from-[#0A192F] to-[#1a2f4a] text-white rounded-lg p-6 sm:p-8">
                  <div className="flex items-start gap-4">
                    <Zap size={24} className="text-[#4FD1C5] flex-shrink-0 mt-1" />
                    <p className="text-gray-200 leading-relaxed text-base">
                      {selectedIndustry.multiplierEffect}
                    </p>
                  </div>
                </div>
              </div>

              {/* ── The Bottom Line ── */}
              <div>
                <h3 className="text-2xl font-semibold text-[#0A192F] mb-6 flex items-center">
                  <span className="w-2 h-8 bg-[#4FD1C5] mr-3 rounded-full"></span>
                  The Bottom Line
                </h3>
                <div className="bg-[#0A192F] text-white rounded-lg p-8">
                  <ul className="space-y-5">
                    {selectedIndustry.bottomLine.map((item, idx) => (
                      <li key={idx}>
                        <div className="flex items-start text-lg">
                          <span className="text-[#4FD1C5] mr-3 text-2xl leading-none">&bull;</span>
                          <span>{item.metric}</span>
                        </div>
                        <div className="text-xs text-gray-400 ml-7 mt-1 italic">{item.source}</div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ═══ Synthesis Section ═══ */}
      <section className="bg-[#0A192F] text-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-20 sm:py-28">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl sm:text-5xl font-light mb-12 tracking-tight">
              The Five-Year Regional Impact
            </h2>

            <div className="prose prose-lg prose-invert max-w-none space-y-6 text-gray-300 leading-relaxed mb-12">
              <p>
                Training 250 AI-proficient young professionals annually and deploying them into Boston&apos;s SME ecosystem
                generates an estimated <strong className="text-[#4FD1C5]">$22&ndash;62 million in cumulative regional economic value
                over five years</strong>&mdash;far exceeding the marginal cost of the intervention. This projection accounts for
                three distinct value streams: corps member productivity during service ($4.7&ndash;7.1M), post-service workforce
                impact as AI change agents in Boston SMEs ($10.5&ndash;38.3M), and downstream economic gains for 3,000+ high school
                students gaining AI literacy each year ($6.5&ndash;17.2M).
              </p>
              <p>
                At scale, 1,250 AI-trained corps members entering the Boston workforce over five years&mdash;along with
                15,000 students gaining AI literacy&mdash;would represent a meaningful injection of human capital into a regional
                economy where 99.5% of firms are small businesses and the majority lack internal AI expertise.
              </p>
              <p>
                The most important finding is not any single productivity statistic. It&apos;s the consistency of the
                &ldquo;great equalizer&rdquo; effect: <strong>across every major study, AI benefits the least experienced workers
                the most</strong>. A 43% performance improvement for lower performers (BCG/Harvard). A 34% productivity gain for
                novice workers (Brynjolfsson, <em>QJE</em>). A 4x compression of the experience curve. This is the mechanism that
                converts a $2,000&ndash;$5,000 AI training investment into a fundamentally different economic trajectory&mdash;for the
                hire, the SME they join, the students they served, and the regional economy they help rebuild from the bottom up.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-6 mb-12">
              <div className="bg-white/5 backdrop-blur-sm border border-[#4FD1C5]/20 rounded-lg p-6">
                <div className="text-[#4FD1C5] text-4xl font-bold mb-2">
                  <AnimatedCounter target="$4-8" />
                </div>
                <div className="text-sm text-gray-300">Return per marginal dollar invested</div>
                <div className="text-xs text-gray-500 mt-2 italic">Source: City Year / ICF cost-benefit analysis</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-[#4FD1C5]/20 rounded-lg p-6">
                <div className="text-[#4FD1C5] text-4xl font-bold mb-2">
                  <AnimatedCounter target="1,250" />
                </div>
                <div className="text-sm text-gray-300">AI-trained hires over 5 years</div>
                <div className="text-xs text-gray-500 mt-2 italic">250 corps members annually x 5 years</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-[#4FD1C5]/20 rounded-lg p-6">
                <div className="text-[#4FD1C5] text-4xl font-bold mb-2">
                  <AnimatedCounter target="15,000" />
                </div>
                <div className="text-sm text-gray-300">Students gaining AI literacy</div>
                <div className="text-xs text-gray-500 mt-2 italic">3,000+ students/year x 5 years</div>
              </div>
            </div>

            <div className="text-center pt-8 border-t border-white/10">
              <p className="text-xl mb-6 text-gray-300">
                Interested in partnering to realize this vision?
              </p>
              <a
                href="mailto:partnership@bostonai.org"
                className="inline-block bg-[#4FD1C5] text-[#0A192F] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#3fb8ad] transition-colors duration-300 shadow-lg hover:shadow-xl"
              >
                Contact Us to Discuss Partnership
              </a>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-8">
            <div className="text-center text-sm text-gray-400">
              <p className="mb-2">
                The Boston AI Workforce Multiplier &bull; A Regional Economic Analysis
              </p>
              <p className="text-xs">
                Data sources: BCG/Harvard Business School, NBER (<em>QJE</em>), MIT (<em>Science</em>), MindStudio, Autodesk Construction Cloud, Civils.ai, AWS Life Sciences, IEEE Access, Adobe/Iconik, Jiffy.ai, Total eBiz Solutions, LiveImpact, City Year Boston, UMass Applied AI Institute
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
