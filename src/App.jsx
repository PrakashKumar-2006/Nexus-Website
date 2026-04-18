import { useCallback, useState } from 'react'
import {
  AlertTriangle,
  Brain,
  ChevronRight,
  Download,
  Code2,
  Mail,
  MapPin,
  Menu,
  Mic,
  Navigation,
  Phone,
  Shield,
  Users,
  Video,
  X,
} from 'lucide-react'
import { AppGalleryStrip, ImageLightbox, PhoneCarousel } from './components/AppShowcase.jsx'
import { ScrollReveal } from './components/ScrollReveal.jsx'

const APK_PATH = 'https://drive.google.com/uc?export=download&id=1h8lL1In-9XhSuNjiBW5V69_l4ZUDYMhq'
const APK_FILENAME = 'SHEildAI.apk'

const SCREENSHOTS = [
  {
    src: '/screenshots/dashboard-safe.png',
    title: 'Home & safety zone',
    caption: 'Safe-zone banner, live map heatmap, Safe Route search, and voice activation.',
  },
  {
    src: '/screenshots/dashboard-risk.png',
    title: 'Risk level gauge',
    caption: 'Real-time risk assessment with color-coded safety levels and predictive alerts.',
  },
  {
    src: '/screenshots/dashboard-dark.png',
    title: 'Dark mode interface',
    caption: 'Comfortable dark theme with high contrast for night-time visibility.',
  },
  {
    src: '/screenshots/route-planner.png',
    title: 'Safe Route planner',
    caption: 'AI-powered route optimization avoiding high-risk areas and crime hotspots.',
  },
  {
    src: '/screenshots/community-alerts.png',
    title: 'Community alerts',
    caption: 'Real-time notifications from nearby users and emergency services.',
  },
  {
    src: '/screenshots/profile.png',
    title: 'Profile & guardians',
    caption: 'Risk snapshot, security model, and SOS guardians in one dashboard.',
  },
]

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#features', label: 'Features' },
  { href: '#gallery', label: 'App tour' },
  { href: '#tutorial', label: 'Tutorial' },
  { href: '#how', label: 'How it works' },
  { href: '#download', label: 'Download' },
  { href: '#team', label: 'Team' },
]

const features = [
  {
    icon: MapPin,
    title: 'Real-time GPS Tracking',
    desc: 'Continuous location updates with offline-capable GPS when connectivity drops.',
    emoji: '📍',
  },
  {
    icon: Mic,
    title: 'Voice-triggered SOS',
    desc: 'Hands-free emergency triggers so help starts even when you cannot reach your phone.',
    emoji: '🎤',
  },
  {
    icon: AlertTriangle,
    title: 'Instant SOS Alerts',
    desc: 'Manual and automatic alerts with your live position shared in seconds.',
    emoji: '🚨',
  },
  {
    icon: Brain,
    title: 'AI-based Risk Prediction',
    desc: 'Models context and patterns to surface risk early—not only after an incident.',
    emoji: '🧠',
  },
  {
    icon: Navigation,
    title: 'Smart Safe Route Suggestions',
    desc: 'Route guidance that favors well-lit, populated paths when you need to move.',
    emoji: '🗺️',
  },
  {
    icon: Video,
    title: 'Auto Audio/Video Recording',
    desc: 'Evidence capture that can support you and trusted contacts after an alert.',
    emoji: '🎥',
  },
  {
    icon: Users,
    title: 'Community Help Network',
    desc: 'Nearby users and contacts can be notified to coordinate faster support.',
    emoji: '👥',
  },
]

const steps = [
  'User enables Safety Mode',
  'App tracks location continuously',
  'Detects danger or voice trigger',
  'Sends SOS with live location',
  'Alerts trusted contacts and nearby users',
]

const team = [
  { name: 'Shubham Pawar', role: 'AIML Engineer' },
  { name: 'Prakash Kumar Biswal', role: 'App Developer' },
  { name: 'Shivam Kumar Maurya', role: 'Frontend Developer' },
  { name: 'Tushar Das', role: 'Backend Developer' },
]

function NavLink({ href, label, onClick }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="text-sm font-medium text-slate-300 transition hover:text-white"
    >
      {label}
    </a>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const closeMenu = useCallback(() => setMenuOpen(false), [])
  const closeLightbox = useCallback(() => setLightboxIndex(null), [])
  const navigateLightbox = useCallback((dir) => {
    setLightboxIndex((i) => {
      if (i === null) return null
      return (i + dir + SCREENSHOTS.length) % SCREENSHOTS.length
    })
  }, [])

  return (
    <div className="min-h-svh bg-[#07060f] text-slate-200">
      {/* ambient */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[#2D5BFF]/20 blur-[120px]" />
        <div className="absolute top-1/3 -right-32 h-[400px] w-[500px] rounded-full bg-cyan-500/12 blur-[100px]" />
        <div className="absolute bottom-0 left-0 h-[320px] w-[420px] rounded-full bg-[#E63946]/10 blur-[90px]" />
      </div>

      <header className="sticky top-0 z-50 border-b border-white/5 bg-[#07060f]/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a
            href="#hero"
            className="group flex min-w-0 flex-1 items-center gap-2.5 sm:min-w-0 sm:flex-initial sm:gap-3"
            aria-label="Team NEXUS — home"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2D5BFF] to-cyan-400 shadow-lg shadow-[#2D5BFF]/30 transition group-hover:shadow-[#2D5BFF]/45 sm:h-10 sm:w-10">
              <Users className="h-5 w-5 text-white" aria-hidden />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="flex flex-wrap items-baseline gap-x-2 gap-y-0">
                <span className="font-display text-lg font-extrabold tracking-wide text-white sm:text-xl">
                  NEXUS
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#5B8CFF] sm:text-[11px]">
                  Team
                </span>
              </span>
              <span className="mt-0.5 block text-[11px] text-slate-400 sm:text-xs">
                Product:{' '}
                <span className="font-semibold text-slate-200">
                  SHEild{' '}
                  <span className="bg-gradient-to-r from-[#5B8CFF] to-cyan-300 bg-clip-text text-transparent">
                    AI
                  </span>
                </span>
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
            {navLinks.map((l) => (
              <NavLink key={l.href} href={l.href} label={l.label} />
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={APK_PATH}
              download={APK_FILENAME}
              className="hidden rounded-full bg-gradient-to-r from-[#2D5BFF] to-[#6366f1] px-4 py-2 text-sm font-semibold text-white shadow-md shadow-[#2D5BFF]/35 transition hover:scale-[1.02] hover:shadow-lg hover:shadow-[#2D5BFF]/45 sm:inline-flex sm:items-center sm:gap-2"
            >
              <Download className="h-4 w-4" aria-hidden />
              SHEild AI APK
            </a>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white md:hidden"
              aria-expanded={menuOpen}
              aria-label="Toggle menu"
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-white/5 bg-[#0c0b14] px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="py-2 text-sm font-medium text-slate-200"
                  onClick={closeMenu}
                >
                  {l.label}
                </a>
              ))}
              <a
                href={APK_PATH}
                download={APK_FILENAME}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2D5BFF] to-[#6366f1] py-3 text-sm font-semibold text-white"
                onClick={closeMenu}
              >
                <Download className="h-4 w-4" />
                SHEild AI APK
              </a>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Hero */}
        <section
          id="hero"
          className="relative mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6 sm:pt-20"
        >
          <div className="bg-grid pointer-events-none absolute inset-0 rounded-3xl opacity-40" />
          <div className="relative grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-8">
            <div>
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#2D5BFF]/40 bg-gradient-to-r from-[#2D5BFF]/20 to-cyan-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-300" />
                Team NEXUS
              </p>
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
                <span className="bg-gradient-to-r from-white via-slate-100 to-cyan-200 bg-clip-text text-transparent">
                  NEXUS
                </span>
              </h1>
              <p className="mt-3 text-sm font-medium uppercase tracking-widest text-slate-500">
                Engineering · AI · Mobile
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-400">
                  Our product
                </span>
                <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                  <Shield className="mr-2 inline-block h-7 w-7 -translate-y-0.5 text-[#5B8CFF] sm:h-8 sm:w-8" aria-hidden />
                  SHEild{' '}
                  <span className="bg-gradient-to-r from-[#5B8CFF] via-[#a78bfa] to-cyan-300 bg-clip-text text-transparent">
                    AI
                  </span>
                </p>
              </div>
              <p className="mt-3 font-display text-lg font-semibold text-[#93c5fd] sm:text-xl">
                Predict. Prevent. Protect.
              </p>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
                <span className="font-semibold text-slate-300">Team NEXUS</span> builds{' '}
                <span className="font-semibold text-slate-200">SHEild AI</span>
                —an intelligent women&apos;s safety application with AI, real-time tracking,
                voice-triggered emergency alerts, and smart route prediction.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={APK_PATH}
                  download={APK_FILENAME}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2D5BFF] to-[#6366f1] px-7 py-3.5 text-base font-semibold text-white shadow-xl shadow-[#2D5BFF]/30 transition hover:scale-[1.02] hover:shadow-[#2D5BFF]/45 active:scale-[0.98]"
                >
                  <Download className="h-5 w-5" aria-hidden />
                  Download SHEild AI
                </a>
                <a
                  href="#gallery"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-base font-medium text-white transition hover:border-[#2D5BFF]/50 hover:bg-[#2D5BFF]/10"
                >
                  App tour
                  <ChevronRight className="h-4 w-4 opacity-70" />
                </a>
              </div>
            </div>

            <div className="relative lg:pl-4">
              <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-[#2D5BFF]/25 via-fuchsia-600/10 to-[#E63946]/10 blur-2xl" />
              <div className="animate-shimmer-border relative rounded-[2.25rem] p-[1px]">
                <div className="rounded-[2.2rem] bg-[#07060f]/90 p-5 pb-10 shadow-2xl backdrop-blur-sm sm:p-6 sm:pb-12">
                  <PhoneCarousel slides={SCREENSHOTS} />
                </div>
              </div>
              <p className="mt-4 text-center text-xs text-slate-500">
                <span className="text-slate-400">SHEild AI</span> by Team NEXUS — swipe the dots or
                pause on hover.
              </p>
            </div>
          </div>
        </section>

        {/* About */}
        <ScrollReveal as="section" id="about" className="scroll-mt-20 border-t border-white/5 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="text-sm font-bold uppercase tracking-wider text-[#2D5BFF]">Team NEXUS</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Who we are &amp; what we ship
            </h2>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-400">
              <span className="font-semibold text-slate-200">Team NEXUS</span> is a student-led crew
              focused on safety tech—AI, mobile, and full-stack engineering working as one unit.
              Our flagship product is{' '}
              <span className="font-semibold text-slate-200">SHEild AI</span>, designed to enhance
              women&apos;s safety through real-time location tracking, AI-based risk prediction, and
              automatic emergency response. It keeps working in low or no connectivity using
              GPS-based tracking.
            </p>
          </div>
        </ScrollReveal>

        {/* App gallery */}
        <section
          id="gallery"
          className="scroll-mt-20 border-t border-white/5 bg-[#08070f] py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <ScrollReveal className="text-center">
              <p className="text-sm font-medium uppercase tracking-wider text-[#2D5BFF]">
                SHEild AI · Product tour
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                See the app Team NEXUS built
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-slate-400">
                Real screenshots from <span className="text-slate-300">SHEild AI</span>. Scroll
                sideways and tap any card for a full-screen view—risk gauge, routes, community
                alerts, and profile.
              </p>
            </ScrollReveal>
            <ScrollReveal className="mt-12" delay={120}>
              <AppGalleryStrip slides={SCREENSHOTS} onOpen={setLightboxIndex} />
            </ScrollReveal>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="scroll-mt-20 border-t border-white/5 bg-[#0a0912]/80 py-20">
          <div className="mx-auto flex max-w-6xl flex-col items-center px-4 sm:px-6">
            <ScrollReveal className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-medium uppercase tracking-wider text-[#2D5BFF]">SHEild AI</p>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                Product features
              </h2>
              <p className="mt-3 text-slate-400">
                What <span className="text-slate-300">SHEild AI</span> delivers—offline-aware,
                voice-smart, and community-connected.
              </p>
            </ScrollReveal>
            <ul className="mt-12 flex w-full max-w-6xl flex-wrap justify-center gap-5">
              {features.map((feature, fi) => {
                const FeatureIcon = feature.icon
                return (
                  <ScrollReveal
                    key={feature.title}
                    as="li"
                    delay={fi * 60}
                    className="group w-full max-w-sm shrink-0 sm:w-[calc(50%-0.625rem)] sm:max-w-none lg:w-[calc(33.333%-0.675rem)]"
                  >
                  <div
                    className="h-full rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-transparent p-6 text-center transition duration-300 hover:-translate-y-1 hover:border-[#2D5BFF]/40 hover:shadow-lg hover:shadow-[#2D5BFF]/10"
                  >
                    <div className="flex items-center justify-center gap-3">
                      <span
                        className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#2D5BFF]/15 text-2xl transition group-hover:bg-[#2D5BFF]/25"
                        aria-hidden
                      >
                        {feature.emoji}
                      </span>
                      <FeatureIcon className="h-5 w-5 text-cyan-400/90" aria-hidden />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-white">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-balance text-sm leading-relaxed text-slate-400">
                      {feature.desc}
                    </p>
                  </div>
                  </ScrollReveal>
                )
              })}
            </ul>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="scroll-mt-20 border-t border-white/5 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <ScrollReveal>
              <p className="text-sm font-medium uppercase tracking-wider text-[#2D5BFF]">SHEild AI</p>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                How the product works
              </h2>
              <p className="mt-3 max-w-xl text-slate-400">
                From safety mode to alerts—clear, fast, and dependable in{' '}
                <span className="text-slate-300">SHEild AI</span>.
              </p>
            </ScrollReveal>
            <ol className="mt-12 space-y-4">
              {steps.map((text, i) => (
                <ScrollReveal
                  key={text}
                  as="li"
                  delay={i * 70}
                  className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-[#2D5BFF]/30"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#2D5BFF] to-[#6366f1] font-display text-sm font-bold text-white shadow-md shadow-[#2D5BFF]/25">
                    {i + 1}
                  </span>
                  <span className="pt-1.5 text-base text-slate-300">{text}</span>
                </ScrollReveal>
              ))}
            </ol>
          </div>
        </section>

        {/* Video Tutorial */}
        <section id="tutorial" className="scroll-mt-20 bg-[#0a0912]/60 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <ScrollReveal>
              <div className="text-center">
                <p className="text-sm font-bold uppercase tracking-wider text-[#2D5BFF]">Tutorial</p>
                <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                  How to use SHEild AI
                </h2>
                <p className="mt-3 max-w-xl text-slate-400 mx-auto">
                  Watch this complete tutorial to learn how to use all features of SHEild AI for maximum safety and protection.
                </p>
              </div>
              
              <div className="mt-10 aspect-video w-full max-w-4xl mx-auto rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-[#2D5BFF]/20">
                <iframe
                  src="https://www.youtube.com/embed/tMvRZDwgHRc?autoplay=1&mute=1&loop=1&playlist=tMvRZDwgHRc&controls=1&modestbranding=1&rel=0"
                  title="SHEild AI Tutorial"
                  className="h-full w-full"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              
              <div className="mt-6 text-center">
                <p className="text-sm text-slate-500">
                  Video tutorial hosted on YouTube. Best viewed in HD for optimal experience.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Download */}
        <section id="download" className="scroll-mt-20 border-t border-white/5 bg-[#0a0912]/80 py-20">
          <div className="mx-auto flex max-w-6xl flex-col items-center px-4 text-center sm:px-6">
            <p className="text-sm font-bold uppercase tracking-wider text-[#2D5BFF]">Team NEXUS</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Download our product
            </h2>
            <p className="mt-3 max-w-xl text-slate-400">
              Get the <span className="text-slate-300">SHEild AI</span> Android app. File name:{' '}
              <code className="rounded-md bg-white/10 px-2 py-0.5 text-sm text-cyan-200">
                {APK_FILENAME}
              </code>
            </p>

            <div className="mt-10 w-full max-w-lg rounded-3xl border border-white/10 bg-gradient-to-br from-[#2D5BFF]/15 to-transparent p-8 text-center">
              <h3 className="font-display text-xl font-semibold text-white">Install SHEild AI</h3>
              <p className="mt-1 text-xs text-slate-500">A Team NEXUS release</p>
              <p className="mt-2 text-sm text-slate-400">
                Hosted at <span className="text-slate-300">{APK_PATH}</span>
              </p>
              <a
                href={APK_PATH}
                download={APK_FILENAME}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2D5BFF] to-[#6366f1] py-4 text-base font-semibold text-white shadow-lg shadow-[#2D5BFF]/25 transition hover:scale-[1.01] sm:px-10"
              >
                <Download className="h-5 w-5" />
                Download SHEild AI
              </a>
              <ol className="mx-auto mt-8 max-w-sm list-decimal space-y-2 pl-5 text-left text-sm text-slate-400">
                <li>Download the SHEild AI APK.</li>
                <li>Enable &quot;Install unknown apps&quot; for your browser or file manager.</li>
                <li>Install and open the app.</li>
              </ol>
            </div>

            <details className="mt-10 w-full max-w-lg rounded-2xl border border-white/10 bg-white/[0.02] p-5 text-center">
              <summary className="cursor-pointer list-none font-display text-sm font-semibold text-[#93c5fd] [&::-webkit-details-marker]:hidden">
                Team NEXUS: ship a new APK to the website
              </summary>
              <ol className="mx-auto mt-4 max-w-md list-decimal space-y-2 pl-5 text-left text-sm text-slate-400">
                <li>
                  Copy your signed release APK into <code className="text-cyan-200">public/apk/</code>
                </li>
                <li>
                  Name it exactly <code className="text-cyan-200">{APK_FILENAME}</code> (or update{' '}
                  <code className="text-cyan-200">APK_PATH</code> in <code className="text-cyan-200">src/App.jsx</code>
                  ).
                </li>
                <li>
                  Run <code className="text-cyan-200">npm run build</code> and deploy the <code className="text-cyan-200">dist</code> folder.
                </li>
              </ol>
            </details>
          </div>
        </section>

        {/* Team */}
        <section id="team" className="scroll-mt-20 border-t border-white/5 py-20">
          <div className="mx-auto flex max-w-6xl flex-col items-center px-4 sm:px-6">
            <p className="text-center text-sm font-bold uppercase tracking-wider text-[#2D5BFF]">
              Team NEXUS
            </p>
            <h2 className="mt-2 text-center font-display text-3xl font-bold text-white sm:text-4xl">
              The people behind SHEild AI
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-center text-slate-400">
              We design, build, and ship <span className="text-slate-300">SHEild AI</span>—one crew
              across AI/ML, app, frontend, and backend.
            </p>
            <ul className="mt-12 flex w-full max-w-6xl flex-wrap justify-center gap-4">
              {team.map(({ name, role }) => (
                <li
                  key={name}
                  className="w-full max-w-sm shrink-0 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-5 text-center transition hover:border-[#2D5BFF]/35 sm:w-[calc(50%-0.5rem)] sm:max-w-none lg:w-[calc(33.333%-0.675rem)]"
                >
                  <p className="font-display text-lg font-semibold text-white">{name}</p>
                  <p className="mt-1 text-sm text-cyan-300/90">{role}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <ImageLightbox
        slides={SCREENSHOTS}
        index={lightboxIndex}
        onClose={closeLightbox}
        onNavigate={navigateLightbox}
      />

      <footer className="border-t border-white/10 bg-[#05040a] py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 text-center sm:flex-row sm:justify-between sm:text-left sm:px-6">
          <div>
            <p className="font-display text-base font-extrabold tracking-wide text-white">Team NEXUS</p>
            <p className="mt-1 text-sm text-slate-400">
              Product: <span className="font-semibold text-slate-200">SHEild AI</span>
            </p>
            <p className="mt-2 text-sm text-slate-500">© 2026 Team NEXUS. All rights reserved. | SHEild AI - Women's Safety App</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
            <a
              href="tel:+916263944626"
              className="inline-flex items-center gap-2 text-slate-400 transition hover:text-white"
            >
              <Phone className="h-4 w-4" aria-hidden />
              +91 6263944626
            </a>
            <a
              href="mailto:shubhampawar1263@gmail.com"
              className="inline-flex items-center gap-2 text-slate-400 transition hover:text-white"
            >
              <Mail className="h-4 w-4" aria-hidden />
              shubhampawar1263@gmail.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
