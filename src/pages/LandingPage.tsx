import { Link } from 'react-router-dom';

const accent = '#C45D3E';
const serif = "'Instrument Serif', serif";
const sans = "'DM Sans', sans-serif";

function Nav() {
  return (
    <nav className="w-full px-6 md:px-12 py-4 flex items-center justify-between" style={{ fontFamily: sans }}>
      <span className="text-lg font-semibold tracking-tight text-gray-900" style={{ fontFamily: serif }}>
        DesignDrop
      </span>
      <Link
        to="/create"
        className="text-sm font-medium px-4 py-1.5 rounded-full text-white transition-all duration-150 hover:opacity-90"
        style={{ backgroundColor: accent }}
      >
        Get Started →
      </Link>
    </nav>
  );
}

function Hero() {
  return (
    <section className="w-full px-6 md:px-12 pt-12 pb-8 md:pt-20 md:pb-12" style={{ fontFamily: sans }}>
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: accent }}>
          No more AI slop
        </p>
        <h1
          className="text-3xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-gray-900 mb-4"
          style={{ fontFamily: serif }}
        >
          Your brand shouldn't look{' '}
          <span className="italic">like everyone else's</span>
        </h1>
        <p className="text-base text-gray-500 max-w-xl mb-6 leading-relaxed">
          AI builds your app — but it can't pick your taste. Define your design system
          in minutes and export it as a file your AI assistant actually understands.
        </p>
        <Link
          to="/create"
          className="inline-block px-7 py-2.5 rounded-full text-sm font-semibold text-white transition-all duration-150 hover:opacity-90 active:scale-[0.98]"
          style={{ backgroundColor: accent }}
        >
          Define your taste →
        </Link>
      </div>
    </section>
  );
}

function Comparison() {
  return (
    <section className="w-full px-6 md:px-12 py-8 md:py-12" style={{ fontFamily: sans }}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* AI slop */}
        <div className="rounded-lg overflow-hidden border border-gray-200">
          <div className="px-3 py-1.5 bg-gray-50 border-b border-gray-200">
            <span className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">❌ AI default</span>
          </div>
          <div className="p-5 bg-gradient-to-br from-purple-500 to-indigo-600 text-white">
            <div className="w-8 h-8 rounded-lg bg-white/20 mb-3" />
            <h3 className="text-base font-bold mb-1">Welcome to Our Platform</h3>
            <p className="text-xs text-white/60 leading-relaxed mb-3">
              Leverage cutting-edge AI to supercharge your workflow and unlock unprecedented productivity.
            </p>
            <div className="flex gap-2">
              <span className="px-2.5 py-1 bg-white/20 rounded-full text-[11px]">Get Started</span>
              <span className="px-2.5 py-1 bg-white/10 rounded-full text-[11px]">Learn More</span>
            </div>
          </div>
        </div>
        {/* Human design */}
        <div className="rounded-lg overflow-hidden border-2" style={{ borderColor: accent }}>
          <div className="px-3 py-1.5 border-b" style={{ backgroundColor: `${accent}0a`, borderColor: `${accent}30` }}>
            <span className="text-[11px] font-medium uppercase tracking-wider" style={{ color: accent }}>✦ Your taste</span>
          </div>
          <div className="p-5 bg-white">
            <div className="w-8 h-0.5 rounded-full mb-3" style={{ backgroundColor: accent }} />
            <h3 className="text-base text-gray-900 mb-1" style={{ fontFamily: serif }}>Something that speaks to you</h3>
            <p className="text-xs text-gray-500 leading-relaxed mb-3">
              Your fonts. Your colors. Your spacing. A design system that feels human — because it is.
            </p>
            <div className="flex gap-2">
              <span
                className="px-2.5 py-1 rounded-full text-[11px] font-medium text-white"
                style={{ backgroundColor: accent }}
              >
                Get Started
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const steps = [
  { num: '01', title: 'Pick a vibe', desc: 'Choose a starting aesthetic — warm, minimal, bold, editorial.' },
  { num: '02', title: 'Make it yours', desc: 'Tweak fonts, colors, and spacing until it feels right.' },
  { num: '03', title: 'Export & build', desc: 'Get a design.md. Drop it into Cursor, Windsurf, or any AI tool.' },
];

function Steps() {
  return (
    <section className="w-full px-6 md:px-12 py-8 md:py-12" style={{ fontFamily: sans }}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {steps.map((s) => (
          <div key={s.num}>
            <span className="text-2xl font-light" style={{ fontFamily: serif, color: accent }}>{s.num}</span>
            <h3 className="text-sm font-semibold text-gray-900 mt-1 mb-0.5">{s.title}</h3>
            <p className="text-xs text-gray-500 leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Manifesto() {
  return (
    <section className="w-full px-6 md:px-12 py-8 md:py-12 border-t border-gray-100" style={{ fontFamily: sans }}>
      <div className="max-w-2xl">
        <h2 className="text-xl md:text-2xl tracking-tight text-gray-900 mb-2" style={{ fontFamily: serif }}>
          Human taste. Human voice. Human brand.
        </h2>
        <p className="text-sm text-gray-500 leading-relaxed">
          Every AI-generated website looks the same — purple gradients, rounded cards,
          &ldquo;leverage&rdquo; and &ldquo;supercharge.&rdquo; Your users can tell. DesignDrop
          lets you define your aesthetic and hand it to AI in a format it understands.
          The result? Something that actually looks like you.
        </p>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="w-full px-6 md:px-12 py-12 md:py-16 text-center" style={{ fontFamily: sans }}>
      <h2 className="text-xl md:text-3xl tracking-tight text-gray-900 mb-3" style={{ fontFamily: serif }}>
        Stop looking like everyone else
      </h2>
      <Link
        to="/create"
        className="inline-block px-7 py-2.5 rounded-full text-sm font-semibold text-white transition-all duration-150 hover:opacity-90 active:scale-[0.98]"
        style={{ backgroundColor: accent }}
      >
        Define your taste →
      </Link>
    </section>
  );
}

function Footer() {
  return (
    <footer className="w-full px-6 md:px-12 py-5 border-t border-gray-100" style={{ fontFamily: sans }}>
      <div className="flex flex-col md:flex-row items-center justify-between gap-1">
        <span className="text-sm font-semibold text-gray-900" style={{ fontFamily: serif }}>DesignDrop</span>
        <span className="text-xs text-gray-400">Built for developers who care how things look.</span>
      </div>
    </footer>
  );
}

export function LandingPage() {
  return (
    <div className="min-h-screen w-full flex flex-col bg-white">
      <Nav />
      <main className="flex-1">
        <Hero />
        <Comparison />
        <Steps />
        <Manifesto />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
