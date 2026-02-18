import { Link } from 'react-router-dom';

const accent = '#C45D3E';

function Nav() {
  return (
    <nav className="w-full px-6 md:px-12 py-5 flex items-center justify-between" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <span className="text-lg font-semibold tracking-tight text-gray-900" style={{ fontFamily: "'Instrument Serif', serif" }}>
        DesignDrop
      </span>
      <Link
        to="/create"
        className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors duration-150"
      >
        Get Started
      </Link>
    </nav>
  );
}

function Hero() {
  return (
    <section className="w-full max-w-6xl mx-auto px-6 pt-20 pb-16 md:pt-32 md:pb-24 text-center" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <h1
        className="text-4xl md:text-6xl lg:text-7xl leading-[1.08] tracking-tight text-gray-900 mb-6"
        style={{ fontFamily: "'Instrument Serif', serif" }}
      >
        AI builds your app.
        <br />
        <span style={{ color: accent }}>You design how it feels.</span>
      </h1>
      <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
        Create a complete design system in minutes. Export it as a single file your AI coding assistant actually understands.
      </p>
      <Link
        to="/create"
        className="inline-block px-10 py-4 rounded-full text-base font-semibold text-white transition-all duration-150 hover:opacity-90 active:scale-[0.98]"
        style={{ backgroundColor: accent }}
      >
        Get Started
      </Link>
    </section>
  );
}

function Problem() {
  return (
    <section className="w-full max-w-4xl mx-auto px-6 py-16 md:py-24 text-center" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <p className="text-base md:text-lg text-gray-500 leading-relaxed">
        Every AI-generated website looks the same. The same rounded cards. The same purple gradients. The same placeholder copy. That's because AI doesn't know your taste. You have to tell it. DesignDrop gives you a fast, visual way to define your aesthetic and hand it off in a format AI can use.
      </p>
    </section>
  );
}

const steps = [
  {
    number: '01',
    title: 'Pick a vibe',
    description: 'Choose a starting aesthetic that feels right. Warm, minimal, bold, editorial.',
  },
  {
    number: '02',
    title: 'Refine the details',
    description: 'Adjust fonts, colors, spacing, and shadows until it looks like yours.',
  },
  {
    number: '03',
    title: 'Export your design system',
    description: 'Get a design.md file. Drop it into Cursor, Windsurf, or any AI assistant.',
  },
];

function HowItWorks() {
  return (
    <section className="w-full max-w-6xl mx-auto px-6 py-16 md:py-24" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <h2
        className="text-3xl md:text-4xl tracking-tight text-gray-900 text-center mb-16"
        style={{ fontFamily: "'Instrument Serif', serif" }}
      >
        How it works
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
        {steps.map((step) => (
          <div key={step.number} className="text-center md:text-left">
            <span
              className="block text-5xl font-light mb-3"
              style={{ fontFamily: "'Instrument Serif', serif", color: accent }}
            >
              {step.number}
            </span>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
            <p className="text-sm text-gray-500 leading-relaxed">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="w-full max-w-6xl mx-auto px-6 py-20 md:py-28 text-center" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <h2
        className="text-3xl md:text-5xl tracking-tight text-gray-900 mb-8"
        style={{ fontFamily: "'Instrument Serif', serif" }}
      >
        Ready to define your taste?
      </h2>
      <Link
        to="/create"
        className="inline-block px-10 py-4 rounded-full text-base font-semibold text-white transition-all duration-150 hover:opacity-90 active:scale-[0.98]"
        style={{ backgroundColor: accent }}
      >
        Get Started
      </Link>
    </section>
  );
}

function Footer() {
  return (
    <footer className="w-full px-6 md:px-12 py-8 border-t border-gray-100" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
        <span className="text-sm font-semibold text-gray-900" style={{ fontFamily: "'Instrument Serif', serif" }}>
          DesignDrop
        </span>
        <span className="text-xs text-gray-400">
          Built for developers who care how things look.
        </span>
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
        <Problem />
        <HowItWorks />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
