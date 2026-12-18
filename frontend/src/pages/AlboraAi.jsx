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
  Grid,
  Zap,
  ChevronRight,
  Check,
  Mail,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { subscribeNewsletter } from '../lib/api';

const FEATURES = [
  {
    num: '01',
    icon: Sparkles,
    title: 'Neural Frame Curation',
    desc: 'Scans 5,000+ RAW & JPEG frames in seconds—filtering out blinks, motion blur, and duplicates while ranking peak emotional expressions.',
    benefit: 'Saves 6+ hours per wedding',
  },
  {
    num: '02',
    icon: Layers,
    title: 'Story-First Sequencing',
    desc: 'Automatically detects ceremony chapters—Haldi, Sangeet, Muhurtham, Portraits, and Reception—building a cohesive visual narrative.',
    benefit: 'Chronological & emotional flow',
  },
  {
    num: '03',
    icon: Grid,
    title: 'Dynamic Grid Engine',
    desc: 'Asymmetric editorial spreads with optical margin balance, face-aware crop protection, and zero generic drag-and-drop templates.',
    benefit: 'Zero awkward subject crops',
  },
  {
    num: '04',
    icon: Printer,
    title: 'Print-Lab Precision',
    desc: 'Export 300 DPI layered PSD, CMYK PDF, or lab-ready 12×36 & 12×18 layflat spreads with automatic bleed and safe-zone calibration.',
    benefit: 'Ready for any global print lab',
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    tag: 'INGEST',
    title: 'Drop Full Wedding Folders',
    detail: 'Upload Sony ARW, Nikon NEF, Canon CR3, or JPEG sets. ALBORA indexes faces, lighting warmth, and ceremony chapters automatically.',
  },
  {
    step: '02',
    tag: 'AI COMPOSE',
    title: 'Autonomous Spread Architecture',
    detail: 'Generate 40–60 balanced layflat spreads in under 90 seconds. Swap layouts, match color tones, and lock hero portraits in one click.',
  },
  {
    step: '03',
    tag: 'PROOF',
    title: 'Gold Client Proofing',
    detail: 'Send couples a sleek dark-gold proof link to review spreads, leave pinned notes, and approve final layouts without endless WhatsApp screenshots.',
  },
  {
    step: '04',
    tag: 'EXPORT',
    title: '300 DPI Print-Ready Output',
    detail: 'Download layered PSDs or calibrated CMYK PDFs with exact spine protection, bleed margins, and lab-verified color profiles.',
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

const PRICING_TIERS = [
  {
    name: 'Creator',
    badge: 'SOLO PHOTOGRAPHERS',
    price: '₹1,499',
    period: '/ month',
    earlyNote: 'Free during Beta Early Access',
    highlighted: false,
    features: [
      'Up to 8 full wedding albums / month',
      'AI Neural Curation & Ceremony Tagging',
      '300 DPI CMYK PDF & JPEG Export',
      'Client Gold Proofing Links',
    ],
  },
  {
    name: 'Founding Studio',
    badge: 'MOST POPULAR · EARLY ACCESS',
    price: '₹2,999',
    period: '/ month',
    earlyNote: 'Locked 50% lifetime discount for Beta members',
    highlighted: true,
    features: [
      'Unlimited wedding & editorial albums',
      'Layered PSD + Smart Object Export',
      'Custom Studio Branding on Client Proofs',
      'Color-Tone & Skin Harmony Engine',
      'Priority Onboarding & Feature Requests',
    ],
  },
  {
    name: 'Production House',
    badge: 'MULTI-EDITOR TEAMS',
    price: '₹5,999',
    period: '/ month',
    earlyNote: 'Includes 5 editor seats + API access',
    highlighted: false,
    features: [
      '5 Team Seats & Shared Brand Presets',
      'Direct Print-Lab Spec Profiles (12×36, 14×40)',
      'Dedicated Cloud Queue Processing',
      'White-Label Client Portal',
    ],
  },
];

const AlboraAi = () => {
  const [activePresetId, setActivePresetId] = useState('editorial');
  const [selectedPlan, setSelectedPlan] = useState('Founding Studio');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | saved | error

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'ALBORA AI – Auto Album Studio';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  const activePreset = SPREAD_PRESETS.find((p) => p.id === activePresetId) || SPREAD_PRESETS[0];

  // Saves through the site's existing subscriber endpoint, which stores the email only.
  const handleWaitlistSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || status === 'sending') return;
    setStatus('sending');
    try {
      const data = await subscribeNewsletter(email.trim());
      setStatus(data?.success ? 'saved' : 'error');
    } catch {
      setStatus('error');
    }
  };

  const handleSelectPlan = (planName) => {
    setSelectedPlan(planName);
    const el = document.getElementById('join-beta');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className="min-h-screen bg-[#050506] text-[#F5F3EE] antialiased selection:bg-[#F5C542] selection:text-[#050506]"
      style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" }}
    >
      {/* Ambient Electric Gold Glow */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className="absolute -top-48 left-1/2 h-[540px] w-[860px] -translate-x-1/2 rounded-full opacity-20 blur-[140px]"
          style={{ background: 'radial-gradient(circle, #F5C542 0%, #9E7416 45%, transparent 75%)' }}
        />
        <div
          className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full opacity-10 blur-[130px]"
          style={{ background: 'radial-gradient(circle, #FFD700 0%, transparent 70%)' }}
        />
      </div>

      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#F5C542]/20 bg-[#050506]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-6">
          <a href="#top" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#F5C542]/40 bg-gradient-to-br from-[#F5C542]/20 to-[#141416] text-[#F5C542] shadow-[0_0_20px_rgba(245,197,66,0.2)]">
              <Wand2 size={17} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold tracking-[0.22em] text-white">ALBORA AI</span>
                <span className="rounded-full border border-[#F5C542]/40 bg-[#F5C542]/12 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#FFD966]">
                  Auto Album Studio
                </span>
              </div>
              <p className="text-[11px] tracking-wide text-zinc-400">By PranvithDOP Labs</p>
            </div>
          </a>

          <nav aria-label="ALBORA AI Navigation" className="flex flex-wrap items-center gap-2 sm:gap-3">
            <a href="#features" className="hidden rounded-full px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:text-[#F5C542] md:inline-flex">
              Features
            </a>
            <a href="#workflow" className="hidden rounded-full px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:text-[#F5C542] md:inline-flex">
              Workflow
            </a>
            <a href="#album-preview" className="hidden rounded-full px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:text-[#F5C542] sm:inline-flex">
              Preview
            </a>
            <a href="#pricing" className="hidden rounded-full px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:text-[#F5C542] sm:inline-flex">
              Pricing
            </a>
            <a href="#contact" className="hidden rounded-full px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:text-[#F5C542] lg:inline-flex">
              Contact
            </a>
            <a
              href="#join-beta"
              className="rounded-full bg-gradient-to-r from-[#F5C542] via-[#FFD966] to-[#D4AF37] px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#050506] shadow-[0_0_24px_rgba(245,197,66,0.3)] transition hover:brightness-110"
            >
              Join Beta
            </a>
            <Link
              to="/"
              className="inline-flex items-center gap-1 rounded-full border border-zinc-800 bg-zinc-900/80 px-3.5 py-2 text-xs font-medium text-zinc-300 transition hover:border-zinc-700 hover:text-white"
            >
              PranvithDOP <ArrowUpRight size={13} />
            </Link>
          </nav>
        </div>
      </header>

      <main id="top" className="relative z-10">
        {/* 1. Hero Section */}
        <section className="mx-auto max-w-7xl px-6 pb-16 pt-16 md:pb-24 md:pt-24">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#F5C542]/30 bg-[#12110E] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F5C542]">
              <Zap size={12} className="text-[#FFD700]" />
              Autonomous Album Architecture · Early Access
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
              Turn thousands of raw wedding &amp; editorial frames into print-ready, gallery-grade album spreads in minutes. Engineered for photographers and filmmakers who demand luxury pacing without manual layout fatigue.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#join-beta"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F5C542] via-[#FFD966] to-[#D4AF37] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#050506] shadow-[0_0_32px_rgba(245,197,66,0.35)] transition hover:scale-[1.02] hover:brightness-110"
              >
                Join Beta <ChevronRight size={15} />
              </a>
              <a
                href="#album-preview"
                className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900/70 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-200 transition hover:border-[#F5C542]/50 hover:text-[#F5C542]"
              >
                <Eye size={14} /> Explore Album Preview
              </a>
            </div>

            {/* Key Studio Metrics */}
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

        {/* 2. Product Features & Benefits */}
        <section id="features" className="mx-auto max-w-7xl px-6 py-16">
          <div className="mb-12 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#F5C542]">
              Features &amp; Benefits
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Precision curation meets bespoke editorial design.
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {FEATURES.map((cap) => {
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
                  <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#F5C542]/20 bg-[#F5C542]/[0.06] px-3 py-1 text-[11px] font-medium text-[#FFD966]">
                    <ShieldCheck size={12} /> {cap.benefit}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 3. AI-Powered Wedding Album Creation Workflow */}
        <section id="workflow" className="mx-auto max-w-7xl px-6 py-16">
          <div className="rounded-3xl border border-zinc-800/90 bg-[#0B0B0D] p-8 md:p-12">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#F5C542]">
                  AI-Powered Workflow
                </p>
                <h2 className="mt-2 text-3xl font-bold text-white">From RAW folder to print press in 4 steps.</h2>
              </div>
              <span className="rounded-full border border-[#F5C542]/30 bg-[#F5C542]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5C542]">
                Autonomous Pipeline
              </span>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {WORKFLOW_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-zinc-800/80 bg-[#111114] p-6 transition hover:border-[#F5C542]/35"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-[0.2em] text-[#F5C542]">{item.step}</span>
                    <span className="rounded-full border border-zinc-700 bg-zinc-900 px-2.5 py-0.5 text-[10px] font-semibold tracking-widest text-zinc-300">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Album Design Preview Section */}
        <section id="album-preview" className="mx-auto max-w-7xl px-6 py-16">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#F5C542]">
                Album Design Preview
              </p>
              <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">Interactive AI Spread Composer</h2>
            </div>
            <p className="max-w-md text-sm text-zinc-400">
              Switch layout aesthetics below to preview how ALBORA balances hero frames, details, and spine protection.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-[#F5C542]/25 bg-gradient-to-b from-[#131316] to-[#0A0A0C] shadow-[0_30px_90px_rgba(0,0,0,0.8)]">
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

            <div className="grid gap-6 p-6 lg:grid-cols-12 lg:p-8">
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

              <div className="flex flex-col justify-between rounded-2xl border border-zinc-800/80 bg-[#070709] p-5 lg:col-span-8">
                <div className="mb-3 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                  <span>Spread 14 / 45 · {activePreset.label}</span>
                  <span className="text-[#F5C542]">CMYK Print Safe</span>
                </div>

                <div className="relative grid min-h-[280px] grid-cols-12 grid-rows-2 gap-3 rounded-xl border border-dashed border-[#F5C542]/30 bg-[#0B0B0E] p-3.5">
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

        {/* 5. Studio Pricing / Early Access Section */}
        <section id="pricing" className="mx-auto max-w-7xl px-6 py-16">
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#F5C542]">
              Studio Pricing · Early Access
            </p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              Founding Studio Plans
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-400">
              Lock in lifetime early-access studio rates by joining the private beta before public release.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.name}
                className={`flex flex-col justify-between rounded-3xl border p-8 transition ${
                  tier.highlighted
                    ? 'border-[#F5C542]/60 bg-gradient-to-b from-[#17140C] to-[#0B0B0D] shadow-[0_20px_60px_rgba(245,197,66,0.14)]'
                    : 'border-zinc-800/90 bg-[#0B0B0D] hover:border-[#F5C542]/35'
                }`}
              >
                <div>
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] ${
                      tier.highlighted
                        ? 'bg-[#F5C542] text-[#050506]'
                        : 'border border-zinc-800 bg-zinc-900 text-[#F5C542]'
                    }`}
                  >
                    {tier.badge}
                  </span>
                  <h3 className="mt-5 text-2xl font-bold text-white">{tier.name}</h3>
                  <div className="mt-4 flex items-baseline gap-1.5">
                    <span className="text-4xl font-extrabold text-[#F5C542]">{tier.price}</span>
                    <span className="text-sm text-zinc-400">{tier.period}</span>
                  </div>
                  <p className="mt-2 text-xs text-zinc-400">{tier.earlyNote}</p>

                  <ul className="mt-6 space-y-3 border-t border-zinc-800/80 pt-6 text-sm text-zinc-300">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check size={16} className="mt-0.5 shrink-0 text-[#F5C542]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectPlan(tier.name)}
                  className={`mt-8 w-full rounded-full py-3.5 text-xs font-bold uppercase tracking-[0.16em] transition ${
                    tier.highlighted
                      ? 'bg-gradient-to-r from-[#F5C542] via-[#FFD966] to-[#D4AF37] text-[#050506] shadow-[0_0_24px_rgba(245,197,66,0.3)] hover:brightness-110'
                      : 'border border-zinc-700 bg-zinc-900 text-white hover:border-[#F5C542] hover:text-[#F5C542]'
                  }`}
                >
                  Join Beta · {tier.name}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Join Beta Section */}
        <section id="join-beta" className="mx-auto max-w-4xl px-6 py-12">
          <div className="relative overflow-hidden rounded-3xl border border-[#F5C542]/35 bg-gradient-to-br from-[#16130B] via-[#0D0D10] to-[#080809] p-8 text-center shadow-[0_24px_80px_rgba(245,197,66,0.1)] md:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#F5C542]">
              Private Studio Access · {selectedPlan}
            </p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              Join the ALBORA AI Beta
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-400">
              Reserve early access for founding studio pricing, priority onboarding, and direct input on wedding album presets.
            </p>

            {status === 'saved' ? (
              <div role="status" className="mx-auto mt-8 inline-flex items-center gap-2.5 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 px-6 py-4 text-sm font-medium text-emerald-300">
                <CheckCircle2 size={18} />
                Saved <span className="font-bold text-white">{email}</span> to the early access list.
              </div>
            ) : (
              <form
                onSubmit={handleWaitlistSubmit}
                className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your studio email"
                  aria-label="Studio email"
                  className="w-full flex-1 rounded-full border border-zinc-800 bg-[#070709] px-5 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#F5C542] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="shrink-0 rounded-full bg-gradient-to-r from-[#F5C542] via-[#FFD966] to-[#D4AF37] px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#050506] shadow-[0_0_24px_rgba(245,197,66,0.3)] transition hover:brightness-110"
                >
                  {status === 'sending' ? 'Saving…' : 'Join Beta'}
                </button>
              </form>
            )}
            {status === 'error' && (
              <p role="alert" className="mt-4 text-sm text-red-300">
                We couldn’t save your email. Please try again, or write to info@pranvithdop.com.
              </p>
            )}
          </div>
        </section>

        {/* 7. Contact Section */}
        <section id="contact" className="mx-auto max-w-7xl px-6 pb-20 pt-10">
          <div className="flex flex-wrap items-center justify-between gap-6 rounded-3xl border border-zinc-800/90 bg-[#0B0B0D] p-8 md:p-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F5C542]">
                Studio &amp; Partnership Inquiries
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                Questions about ALBORA AI for your team?
              </h2>
              <p className="mt-2 text-sm text-zinc-400">
                Reach out directly to PranvithDOP Labs for custom print-lab profiles or studio onboarding.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://wa.me/919059867883"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F5C542] to-[#D4AF37] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#050506] transition hover:brightness-110"
              >
                <MessageCircle size={15} /> WhatsApp Studio
              </a>
              <a
                href="mailto:info@pranvithdop.com"
                className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-200 transition hover:border-[#F5C542] hover:text-[#F5C542]"
              >
                <Mail size={15} /> info@pranvithdop.com
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Section */}
      <footer className="border-t border-zinc-900 bg-[#050506] py-12">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 sm:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold tracking-[0.22em] text-white">ALBORA AI</span>
              <span className="text-xs font-semibold text-[#F5C542]">Auto Album Studio</span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-zinc-500">
              Autonomous album curation and print-ready spread architecture built by PranvithDOP Labs.
            </p>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5C542]">ALBORA</p>
            <ul className="mt-3 space-y-2 text-xs text-zinc-400">
              <li><a href="#features" className="hover:text-white">Features &amp; Benefits</a></li>
              <li><a href="#workflow" className="hover:text-white">Wedding Album Workflow</a></li>
              <li><a href="#album-preview" className="hover:text-white">Album Design Preview</a></li>
              <li><a href="#pricing" className="hover:text-white">Studio Pricing</a></li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5C542]">PranvithDOP</p>
            <ul className="mt-3 space-y-2 text-xs text-zinc-400">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              <li><Link to="/works" className="hover:text-white">Portfolio Works</Link></li>
              <li><Link to="/assets" className="hover:text-white">Creative Assets</Link></li>
              <li><Link to="/privacy" className="hover:text-white">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-10 flex max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-zinc-900 px-6 pt-6 text-[11px] text-zinc-500">
          <span>© 2026 ALBORA AI – Auto Album Studio · PranvithDOP</span>
          <Link to="/" className="font-semibold text-[#F5C542] hover:text-white">Return to PranvithDOP.com</Link>
          <span>Hyderabad, India</span>
        </div>
      </footer>
    </div>
  );
};

export default AlboraAi;
