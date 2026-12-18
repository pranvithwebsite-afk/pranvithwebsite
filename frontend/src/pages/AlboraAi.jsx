import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Layers,
  Wand2,
  Printer,
  CheckCircle2,
  ArrowUpRight,
  Sliders,
  Eye,
  Lock,
  Grid,
  Zap,
  ChevronRight,
} from 'lucide-react';

const CAPABILITIES = [
  {
    num: '01',
    icon: Sparkles,
    title: 'Neural Frame Curation',
    desc: 'Scans 5,000+ RAW & JPEG frames in seconds—filtering out blinks, motion blur, and duplicates while ranking peak emotional expressions.',
  },
  {
    num: '02',
    icon: Layers,
    title: 'Story-First Sequencing',
    desc: 'Automatically detects ceremony chapters—Haldi, Sangeet, Muhurtham, Portraits, and Reception—building a cohesive visual narrative.',
  },
  {
    num: '03',
    icon: Grid,
    title: 'Dynamic Grid Engine',
    desc: 'Asymmetric editorial spreads with optical margin balance, face-aware crop protection, and zero generic drag-and-drop templates.',
  },
  {
    num: '04',
    icon: Printer,
    title: 'Print-Lab Precision',
    desc: 'Export 300 DPI layered PSD, CMYK PDF, or lab-ready 12×36 & 12×18 layflat spreads with automatic bleed and safe-zone calibration.',
  },
];

const SPREAD_PRESETS = [
  {
    id: 'editorial',
    label: 'Editorial Minimal',
    ratio: '12 × 36 Layflat',
    harmony: 'Warm Obsidian & Gold',
    score: '99.4%',
    frames: [
      { span: 'col-span-5 row-span-2', label: 'Hero Portrait · 85mm f/1.4', tone: 'from-[#2a2315] via-[#171410] to-[#0c0b09]' },
      { span: 'col-span-4 row-span-1', label: 'Detail · Gold Jewelry', tone: 'from-[#332710] via-[#1a1610] to-[#0d0c0a]' },
      { span: 'col-span-3 row-span-1', label: 'Candid Glance', tone: 'from-[#22201d] via-[#141312] to-[#0a0a0a]' },
      { span: 'col-span-7 row-span-1', label: 'Wide Varmala Sequence · 35mm', tone: 'from-[#2d2312] via-[#16130e] to-[#0b0a09]' },
    ],
  },
  {
    id: 'royal',
    label: 'Royal Heritage',
    ratio: '12 × 30 Flush Mount',
    harmony: 'Deep Charcoal & Saffron Gold',
    score: '98.9%',
    frames: [
      { span: 'col-span-6 row-span-2', label: 'Full-Bleed Mandap Panorama', tone: 'from-[#362911] via-[#1b150c] to-[#0b0a09]' },
      { span: 'col-span-3 row-span-2', label: 'Bridal Entry', tone: 'from-[#262018] via-[#15120f] to-[#0a0a0a]' },
      { span: 'col-span-3 row-span-1', label: 'Ritual Hands', tone: 'from-[#2e2412] via-[#17140f] to-[#0b0a09]' },
      { span: 'col-span-3 row-span-1', label: 'Family Blessing', tone: 'from-[#201e1b] via-[#131211] to-[#0a0a0a]' },
    ],
  },
  {
    id: 'cinema',
    label: 'Cinema Storyboard',
    ratio: '14 × 40 Panoramic',
    harmony: 'Anamorphic Matte & Electric Gold',
    score: '99.7%',
    frames: [
      { span: 'col-span-12 row-span-1', label: 'Anamorphic Establishing Frame · 2.39:1', tone: 'from-[#382b12] via-[#1a150c] to-[#09090b]' },
      { span: 'col-span-4 row-span-1', label: 'Frame 02 · Golden Hour', tone: 'from-[#292114] via-[#15130e] to-[#0a0a0a]' },
      { span: 'col-span-4 row-span-1', label: 'Frame 03 · Silhouette', tone: 'from-[#1f1e1c] via-[#121211] to-[#09090b]' },
      { span: 'col-span-4 row-span-1', label: 'Frame 04 · First Dance', tone: 'from-[#2e2410] via-[#17140e] to-[#0a0a0a]' },
    ],
  },
];

const PIPELINE = [
  {
    step: 'STEP 01',
    title: 'Ingest & Auto-Tag',
    detail: 'Drop a full wedding folder (Sony ARW, Nikon NEF, Canon CR3, or JPEG). Albora indexes faces, lighting, and ceremony moments locally or via R2.',
  },
  {
    step: 'STEP 02',
    title: 'AI Spread Architecture',
    detail: 'Generate 40–60 balanced spreads in under 90 seconds. Tweak any spread with one-click layout swaps, color-tone matching, and margin presets.',
  },
  {
    step: 'STEP 03',
    title: 'Client Proof & Lab Export',
    detail: 'Share a password-protected gold proof link with your couple, collect spread-level comments, and export print-ready 300 DPI files.',
  },
];

const AlboraAi = () => {
  const [activePresetId, setActivePresetId] = useState('editorial');
  const [email, setEmail] = useState('');
  const [studioName, setStudioName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'ALBORA AI – Auto Album Studio';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  const activePreset = SPREAD_PRESETS.find((p) => p.id === activePresetId) || SPREAD_PRESETS[0];

  const handleWaitlistSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="min-h-screen bg-[#050506] text-[#F5F3EE] antialiased selection:bg-[#F5C542] selection:text-[#050506]"
      style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" }}
    >
      {/* Ambient Electric Gold Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div
          className="absolute -top-48 left-1/2 h-[540px] w-[860px] -translate-x-1/2 rounded-full opacity-20 blur-[140px]"
          style={{ background: 'radial-gradient(circle, #F5C542 0%, #9E7416 45%, transparent 75%)' }}
        />
        <div
          className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full opacity-10 blur-[130px]"
          style={{ background: 'radial-gradient(circle, #FFD700 0%, transparent 70%)' }}
        />
      </div>

      {/* Draft Preview Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#F5C542]/20 bg-[#050506]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#F5C542]/40 bg-gradient-to-br from-[#F5C542]/20 to-[#141416] text-[#F5C542] shadow-[0_0_20px_rgba(245,197,66,0.2)]">
              <Wand2 size={17} />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <span className="text-sm font-bold tracking-[0.22em] text-white">ALBORA AI</span>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#F5C542]/45 bg-[#F5C542]/12 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FFD966]">
                  <Lock size={10} /> Draft Preview
                </span>
              </div>
              <p className="text-[11px] tracking-wide text-zinc-400">Auto Album Studio · PranvithDOP Labs</p>
            </div>
          </div>

          <nav className="flex items-center gap-3">
            <a
              href="#studio-demo"
              className="hidden rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-zinc-300 transition hover:border-[#F5C542]/40 hover:text-[#F5C542] sm:inline-flex"
            >
              Studio Preview
            </a>
            <a
              href="#early-access"
              className="rounded-full bg-gradient-to-r from-[#F5C542] via-[#FFD966] to-[#D4AF37] px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#050506] shadow-[0_0_24px_rgba(245,197,66,0.3)] transition hover:brightness-110"
            >
              Join Beta
            </a>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900/80 px-3.5 py-2 text-xs font-medium text-zinc-300 transition hover:border-zinc-700 hover:text-white"
            >
              PranvithDOP <ArrowUpRight size={13} />
            </Link>
          </nav>
        </div>
      </header>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="mx-auto max-w-7xl px-6 pb-16 pt-16 md:pb-24 md:pt-24">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#F5C542]/30 bg-[#12110E] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F5C542]">
              <Zap size={12} className="text-[#FFD700]" />
              Autonomous Album Architecture · Draft v1
            </div>

            <h1
              className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl md:text-7xl"
              style={{ lineHeight: 1.04 }}
            >
              ALBORA AI{' '}
              <span className="block bg-gradient-to-r from-[#F5C542] via-[#FFE58F] to-[#C89B2B] bg-clip-text text-transparent">
                Auto Album Studio
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              Turn thousands of raw wedding &amp; editorial frames into print-ready, gallery-grade album spreads in minutes. Crafted for cinematographers and studios who demand luxury pacing—without manual layout fatigue.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#early-access"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F5C542] via-[#FFD966] to-[#D4AF37] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#050506] shadow-[0_0_32px_rgba(245,197,66,0.35)] transition hover:scale-[1.02] hover:brightness-110"
              >
                Request Early Access <ChevronRight size={15} />
              </a>
              <a
                href="#studio-demo"
                className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900/70 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-200 transition hover:border-[#F5C542]/50 hover:text-[#F5C542]"
              >
                <Eye size={14} /> Explore Live Studio
              </a>
            </div>

            {/* Key Luxury Metrics */}
            <div className="mt-14 grid grid-cols-2 gap-4 rounded-2xl border border-zinc-800/90 bg-[#0B0B0D]/90 p-5 backdrop-blur sm:grid-cols-4">
              {[
                ['90 sec', '50-Spread Generation'],
                ['300 DPI', 'CMYK & Layered PSD'],
                ['0%', 'Template Repetition'],
                ['4K Proof', 'Client Gold Review'],
              ].map(([value, label]) => (
                <div key={label} className="text-center">
                  <div className="text-xl font-bold tracking-tight text-[#F5C542] sm:text-2xl">{value}</div>
                  <div className="mt-1 text-[11px] uppercase tracking-[0.14em] text-zinc-400">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Studio Spread Preview */}
        <section id="studio-demo" className="mx-auto max-w-7xl px-6 pb-20">
          <div className="overflow-hidden rounded-3xl border border-[#F5C542]/25 bg-gradient-to-b from-[#131316] to-[#0A0A0C] shadow-[0_30px_90px_rgba(0,0,0,0.8)]">
            {/* Studio Window Chrome */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800/90 bg-[#0D0D10] px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F5C542]" />
                </div>
                <span className="text-xs font-medium tracking-wider text-zinc-400">
                  ALBORA_STUDIO_V1 · SPREAD_014.ALB
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {SPREAD_PRESETS.map((preset) => {
                  const active = preset.id === activePresetId;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setActivePresetId(preset.id)}
                      className={`rounded-full px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition ${
                        active
                          ? 'bg-[#F5C542] text-[#050506] shadow-[0_0_16px_rgba(245,197,66,0.35)]'
                          : 'border border-zinc-800 bg-zinc-900/70 text-zinc-400 hover:border-[#F5C542]/40 hover:text-zinc-200'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Studio Canvas */}
            <div className="grid gap-6 p-6 lg:grid-cols-12 lg:p-8">
              {/* Left Sidebar Controls */}
              <div className="space-y-4 rounded-2xl border border-zinc-800/80 bg-[#08080A] p-5 lg:col-span-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F5C542]">
                    AI Composer Telemetry
                  </span>
                  <Sliders size={14} className="text-[#F5C542]" />
                </div>

                <div className="space-y-3 pt-2 text-xs">
                  <div className="flex items-center justify-between rounded-xl border border-zinc-800/80 bg-zinc-900/50 px-3.5 py-2.5">
                    <span className="text-zinc-400">Album Format</span>
                    <span className="font-semibold text-white">{activePreset.ratio}</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-zinc-800/80 bg-zinc-900/50 px-3.5 py-2.5">
                    <span className="text-zinc-400">Color Harmony</span>
                    <span className="font-semibold text-[#FFD966]">{activePreset.harmony}</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-zinc-800/80 bg-zinc-900/50 px-3.5 py-2.5">
                    <span className="text-zinc-400">AI Curation Score</span>
                    <span className="font-semibold text-emerald-400">{activePreset.score}</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-zinc-800/80 bg-zinc-900/50 px-3.5 py-2.5">
                    <span className="text-zinc-400">Bleed &amp; Safe Margin</span>
                    <span className="font-semibold text-zinc-200">0.25 in · Locked</span>
                  </div>
                </div>

                <div className="rounded-xl border border-[#F5C542]/20 bg-[#F5C542]/[0.05] p-3.5 text-[11px] leading-relaxed text-zinc-300">
                  <strong className="text-[#F5C542]">Face-Safe Guard Active:</strong> Zero spine splits across subjects. Optical white-space calibrated for layflat binding.
                </div>
              </div>

              {/* Right Spread Canvas */}
              <div className="flex flex-col justify-between rounded-2xl border border-zinc-800/80 bg-[#070709] p-5 lg:col-span-8">
                <div className="mb-3 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                  <span>Spread 14 / 45 · {activePreset.label}</span>
                  <span className="text-[#F5C542]">CMYK Print Safe</span>
                </div>

                <div className="relative grid min-h-[280px] grid-cols-12 grid-rows-2 gap-3 rounded-xl border border-dashed border-[#F5C542]/30 bg-[#0B0B0E] p-3.5">
                  {/* Center Gutter / Spine Line */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-2 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#F5C542]/50 to-transparent"
                  />

                  {activePreset.frames.map((frame, i) => (
                    <div
                      key={i}
                      className={`${frame.span} relative flex flex-col justify-end overflow-hidden rounded-lg border border-white/10 bg-gradient-to-br ${frame.tone} p-3 transition duration-300 hover:border-[#F5C542]/60`}
                    >
                      <span className="inline-flex w-fit rounded bg-black/60 px-2 py-0.5 text-[10px] font-medium tracking-wide text-zinc-200 backdrop-blur">
                        {frame.label}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-3 flex items-center justify-between text-[11px] text-zinc-500">
                  <span>Center Gutter Protected · 300 DPI</span>
                  <span className="text-zinc-400">Ready for PSD / PDF Export</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Capabilities Grid */}
        <section className="mx-auto max-w-7xl px-6 py-16">
          <div className="mb-12 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#F5C542]">
              Engineered For Luxury Studios
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Precision curation meets bespoke editorial design.
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <article
                  key={cap.num}
                  className="group rounded-2xl border border-zinc-800/90 bg-gradient-to-b from-[#121215] to-[#0B0B0D] p-7 transition duration-300 hover:border-[#F5C542]/45 hover:shadow-[0_12px_40px_rgba(245,197,66,0.08)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-[0.22em] text-[#F5C542]">{cap.num}</span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F5C542]/25 bg-[#F5C542]/10 text-[#F5C542] transition group-hover:scale-105">
                      <Icon size={18} />
                    </div>
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-white">{cap.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{cap.desc}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* 3-Step Workflow */}
        <section className="mx-auto max-w-7xl px-6 py-16">
          <div className="rounded-3xl border border-zinc-800/90 bg-[#0B0B0D] p-8 md:p-12">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#F5C542]">
                  Studio Pipeline
                </p>
                <h2 className="mt-2 text-3xl font-bold text-white">From RAW dump to print press in 3 steps.</h2>
              </div>
              <span className="rounded-full border border-[#F5C542]/30 bg-[#F5C542]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5C542]">
                Draft Architecture
              </span>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {PIPELINE.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-zinc-800/80 bg-[#111114] p-6"
                >
                  <div className="text-[11px] font-bold tracking-[0.2em] text-[#F5C542]">{item.step}</div>
                  <h3 className="mt-3 text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Early Access / Draft CTA */}
        <section id="early-access" className="mx-auto max-w-4xl px-6 pb-24 pt-12">
          <div className="relative overflow-hidden rounded-3xl border border-[#F5C542]/35 bg-gradient-to-br from-[#16130B] via-[#0D0D10] to-[#080809] p-8 text-center shadow-[0_24px_80px_rgba(245,197,66,0.1)] md:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#F5C542]">
              Private Studio Access
            </p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              Be the first studio to run ALBORA AI.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-400">
              Currently in private development under PranvithDOP Labs. Reserve early access for founding studio pricing and priority onboarding.
            </p>

            {submitted ? (
              <div className="mx-auto mt-8 inline-flex items-center gap-2.5 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 px-6 py-4 text-sm font-medium text-emerald-300">
                <CheckCircle2 size={18} />
                Request noted for <span className="font-bold text-white">{email}</span>. We’ll reach out before public launch.
              </div>
            ) : (
              <form
                onSubmit={handleWaitlistSubmit}
                className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
              >
                <input
                  type="text"
                  value={studioName}
                  onChange={(e) => setStudioName(e.target.value)}
                  placeholder="Studio / Name (optional)"
                  className="w-full rounded-full border border-zinc-800 bg-[#070709] px-5 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#F5C542] focus:outline-none sm:w-48"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your studio email"
                  className="w-full flex-1 rounded-full border border-zinc-800 bg-[#070709] px-5 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#F5C542] focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-full bg-gradient-to-r from-[#F5C542] via-[#FFD966] to-[#D4AF37] px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#050506] shadow-[0_0_24px_rgba(245,197,66,0.3)] transition hover:brightness-110"
                >
                  Reserve Spot
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      {/* Minimal Draft Footer */}
      <footer className="border-t border-zinc-900 bg-[#050506] py-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 text-xs text-zinc-500">
          <span>ALBORA AI – Auto Album Studio · Saved as Draft</span>
          <Link to="/" className="text-[#F5C542] hover:underline">
            Return to PranvithDOP.com
          </Link>
        </div>
      </footer>
    </div>
  );
};

export default AlboraAi;
