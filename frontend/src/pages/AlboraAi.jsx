import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Layers,
  Wand2,
  Printer,
  CheckCircle2,
  ArrowUpRight,
  Eye,
  Grid,
  Zap,
  ChevronRight,
  Mail,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { subscribeNewsletter } from '../lib/api';

const FEATURES = [
  {
    num: '01',
    icon: Sparkles,
    title: 'Three Ways to Build',
    desc: 'Place photos by hand, let the tool fill each spread for you to approve, or run Full Automatic from imported photos to PSD spreads.',
    benefit: 'Manual · Semi · Full Automatic',
  },
  {
    num: '02',
    icon: Layers,
    title: 'Your Own PSD Templates',
    desc: 'Open your template files and fill their frames. Portrait and landscape photos are matched to the frames that suit them.',
    benefit: 'Template files stay unchanged',
  },
  {
    num: '03',
    icon: Grid,
    title: 'Editable Layered Spreads',
    desc: 'Each photo is placed as a Smart Object clipped to its frame, so you can move, resize or replace it in Photoshop.',
    benefit: 'Layered PSD output',
  },
  {
    num: '04',
    icon: Printer,
    title: 'Lab Export',
    desc: 'Export JPGs as whole spreads or left and right pages, plus a PDF. Each JPG is checked for its expected size.',
    benefit: 'JPG + PDF',
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    tag: 'SET UP',
    title: 'Create the Project',
    detail: 'Enter the couple and date in the desktop app, which opens the project in the Photoshop panel.',
  },
  {
    step: '02',
    tag: 'IMPORT',
    title: 'Bring In Photos',
    detail: 'Import JPEG, PNG or TIFF photos into the panel.',
  },
  {
    step: '03',
    tag: 'COMPOSE',
    title: 'Build the Spreads',
    detail: 'Fill templates or built-in layouts yourself or automatically, then adjust anything in Photoshop.',
  },
  {
    step: '04',
    tag: 'EXPORT',
    title: 'Send to the Lab',
    detail: 'Save layered PSD spreads and export the JPGs and PDF for printing.',
  },
];

const SPREAD_PRESETS = [
  {
    id: 'hero',
    label: 'Hero + Details',
    frames: [
      { span: 'col-span-5 row-span-2', label: 'Hero portrait', tone: 'from-[#2a2315] via-[#171410] to-[#0c0b09]' },
      { span: 'col-span-4 row-span-1', label: 'Detail', tone: 'from-[#332710] via-[#1a1610] to-[#0d0c0a]' },
      { span: 'col-span-3 row-span-1', label: 'Candid', tone: 'from-[#22201d] via-[#141312] to-[#0a0a0a]' },
      { span: 'col-span-7 row-span-1', label: 'Wide moment', tone: 'from-[#2d2312] via-[#16130e] to-[#0b0a09]' },
    ],
  },
  {
    id: 'panorama',
    label: 'Panorama',
    frames: [
      { span: 'col-span-6 row-span-2', label: 'Panorama', tone: 'from-[#362911] via-[#1b150c] to-[#0b0a09]' },
      { span: 'col-span-3 row-span-2', label: 'Portrait', tone: 'from-[#262018] via-[#15120f] to-[#0a0a0a]' },
      { span: 'col-span-3 row-span-1', label: 'Ritual', tone: 'from-[#2e2412] via-[#17140f] to-[#0b0a09]' },
      { span: 'col-span-3 row-span-1', label: 'Family', tone: 'from-[#201e1b] via-[#131211] to-[#0a0a0a]' },
    ],
  },
  {
    id: 'story',
    label: 'Storyboard',
    frames: [
      { span: 'col-span-12 row-span-1', label: 'Opening frame', tone: 'from-[#382b12] via-[#1a150c] to-[#09090b]' },
      { span: 'col-span-4 row-span-1', label: 'Frame 02', tone: 'from-[#292114] via-[#15130e] to-[#0a0a0a]' },
      { span: 'col-span-4 row-span-1', label: 'Frame 03', tone: 'from-[#1f1e1c] via-[#121211] to-[#09090b]' },
      { span: 'col-span-4 row-span-1', label: 'Frame 04', tone: 'from-[#2e2410] via-[#17140e] to-[#0a0a0a]' },
    ],
  },
];

const AlboraAi = () => {
  const [activePresetId, setActivePresetId] = useState('hero');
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
              <p className="text-[11px] tracking-wide text-zinc-400">By PranvithDOP</p>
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
              Wedding Album Design · Early Access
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
              A desktop app and Photoshop panel for designing wedding albums: import your photos, fill your templates by hand or automatically, and export for the print lab.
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

          </div>
        </section>

        {/* 2. Product Features & Benefits */}
        <section id="features" className="mx-auto max-w-7xl px-6 py-16">
          <div className="mb-12 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#F5C542]">
              Features &amp; Benefits
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Album design that stays in Photoshop.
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
                  Studio Workflow
                </p>
                <h2 className="mt-2 text-3xl font-bold text-white">From photos to the print lab in 4 steps.</h2>
              </div>
              <span className="rounded-full border border-[#F5C542]/30 bg-[#F5C542]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5C542]">
                Desktop + Photoshop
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
              <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">AI Album Creation Preview</h2>
            </div>
            <p className="max-w-md text-sm text-zinc-400">
              Switch between sample arrangements. This is an illustration, not a screenshot of the product.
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
                  Spread illustration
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

            <div className="grid gap-6 p-3 sm:p-6 lg:grid-cols-12 lg:p-8">
              <div className="flex flex-col justify-between rounded-2xl border border-zinc-800/80 bg-[#070709] p-3 sm:p-5 lg:col-span-12">
                <div className="mb-3 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                  <span>Sample spread · {activePreset.label}</span>
                </div>

                <div className="relative grid min-h-[280px] grid-cols-12 grid-rows-2 gap-1.5 sm:gap-3 rounded-xl border border-dashed border-[#F5C542]/30 bg-[#0B0B0E] p-2 sm:p-3.5">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-2 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#F5C542]/50 to-transparent"
                  />

                  {activePreset.frames.map((frame, i) => (
                    <div
                      key={i}
                      className={`${frame.span} relative flex flex-col justify-end overflow-hidden rounded-lg border border-white/10 bg-gradient-to-br ${frame.tone} p-1 sm:p-3 transition duration-300 hover:border-[#F5C542]/60`}
                    >
                      <span className="inline-flex w-fit rounded bg-black/60 px-1 py-0.5 sm:px-2 text-[10px] font-medium tracking-wide text-zinc-200 backdrop-blur">
                        {frame.label}
                      </span>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* 6. Join Beta Section */}
        <section id="join-beta" className="mx-auto max-w-4xl px-6 py-12">
          <div className="relative overflow-hidden rounded-3xl border border-[#F5C542]/35 bg-gradient-to-br from-[#16130B] via-[#0D0D10] to-[#080809] p-8 text-center shadow-[0_24px_80px_rgba(245,197,66,0.1)] md:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#F5C542]">
              Early Access
            </p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              Join the ALBORA AI Beta
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-400">
              Leave your email to hear about early access.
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
                Reach out directly to PranvithDOP with your questions.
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
              Wedding album design by PranvithDOP.
            </p>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5C542]">ALBORA</p>
            <ul className="mt-3 space-y-2 text-xs text-zinc-400">
              <li><a href="#features" className="hover:text-white">Features &amp; Benefits</a></li>
              <li><a href="#workflow" className="hover:text-white">Wedding Album Workflow</a></li>
              <li><a href="#album-preview" className="hover:text-white">Album Design Preview</a></li>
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
