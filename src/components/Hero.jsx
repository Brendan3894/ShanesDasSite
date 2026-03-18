import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-blue-950">
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, #ffffff 0, #ffffff 1px, transparent 0, transparent 50%)',
          backgroundSize: '20px 20px',
        }}
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-24">
        {/* Badge */}
        {/* <span className="inline-block bg-blue-700/60 text-blue-200 text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-widest mb-6 border border-blue-600">
          🇬🇧 Northern Ireland's Trusted Storage
        </span> */}

        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
          Secure Storage for<br />
          <span className="text-blue-300">Cars, Motorhomes</span><br />
          & More
        </h1>

        <p className="text-lg sm:text-xl text-blue-200 max-w-2xl mx-auto mb-10 leading-relaxed">
          Shane's Da's Storage offers safe, affordable, and flexible storage solutions
          across Northern Ireland. CCTV monitored, gated access, and no long-term contracts.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/contact" className="btn-accent text-base px-8 py-4">
            Get a Free Quote <ArrowRight className="w-5 h-5" />
          </Link>
          <Link to="/storage-options" className="btn-secondary text-base px-8 py-4 border-blue-300 text-blue-200 hover:bg-blue-800">
            View Storage Options
          </Link>
        </div>

        {/* Trust bar */}
        <div className="mt-16 flex flex-wrap justify-center gap-8 text-blue-300 text-sm">
          {[
            { icon: '🔒', text: '24/7 CCTV & Gated Access' },
            { icon: '📍', text: 'Based in Northern Ireland' },
            { icon: '💳', text: 'Flexible Monthly Pricing' },
            { icon: '🚗', text: 'Cars, Motorhomes & More' },
          ].map(({ icon, text }) => (
            <div key={text} className="flex items-center gap-2 font-medium">
              <span className="text-xl">{icon}</span>
              <span>{text}</span>
            </div>
          ))}
        </div>

        {/* Phone CTA */}
        <div className="mt-8">
          <a
            href="tel:+442812345678"
            className="inline-flex items-center gap-2 text-blue-300 hover:text-white transition-colors font-medium text-sm"
          >
            <Phone className="w-4 h-4" />
            Call us now: +44 (028) 1234 5678
          </a>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 60L1440 60L1440 30C1200 60 960 0 720 30C480 60 240 0 0 30L0 60Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
